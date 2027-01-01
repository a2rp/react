// index.jsx - validates a demo delivery form with React 19 form actions.
import { useActionState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormStatus } from "react-dom";
import { FiArrowRight } from "react-icons/fi";
import styles from "./styles.module.css";

const storageKey = "still-and-form-shipping-v1";

const readSavedDetails = () => {
    try {
        return JSON.parse(sessionStorage.getItem(storageKey) || "{}");
    } catch {
        return {};
    }
};

const SubmitButton = () => {
    const { pending } = useFormStatus();

    return (
        <button
            className={styles.submitButton}
            type="submit"
            disabled={pending}
        >
            {pending ? (
                "Saving details…"
            ) : (
                <>
                    Continue to review <FiArrowRight aria-hidden="true" />
                </>
            )}
        </button>
    );
};

const Shipping = () => {
    const navigate = useNavigate();
    const [state, formAction] = useActionState(
        async (_previous, formData) => {
            const fields = ["name", "email", "address", "city", "postalCode"];
            const details = Object.fromEntries(
                fields.map((key) => [
                    key,
                    String(formData.get(key) || "").trim(),
                ]),
            );
            const errors = {};

            if (!details.name) errors.name = "Add the name for this delivery.";
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)) {
                errors.email = "Enter a valid email address.";
            }
            if (!details.address) errors.address = "Add a street address.";
            if (!details.city) errors.city = "Add your city or town.";
            if (!/^[A-Za-z0-9 -]{4,10}$/.test(details.postalCode)) {
                errors.postalCode =
                    "Enter a postal code between 4 and 10 characters.";
            }
            if (Object.keys(errors).length) return { errors, values: details };

            sessionStorage.setItem(storageKey, JSON.stringify(details));
            navigate("/checkout/review");
            return { errors: {}, values: details };
        },
        { errors: {}, values: readSavedDetails() },
    );

    const value = (key) => state.values?.[key] || "";
    const field = (key, label, type = "text", full = false) => (
        <label
            className={`${styles.field} ${full ? styles.full : ""}`}
            key={key}
        >
            <span>{label}</span>
            <input
                name={key}
                type={type}
                defaultValue={value(key)}
                autoComplete={key === "postalCode" ? "postal-code" : key}
                aria-invalid={Boolean(state.errors?.[key])}
                aria-describedby={
                    state.errors?.[key] ? `${key}-error` : undefined
                }
                required
            />
            {state.errors?.[key] && (
                <small id={`${key}-error`} role="alert">
                    {state.errors[key]}
                </small>
            )}
        </label>
    );

    return (
        <div className={styles.shippingPage}>
            <div className={styles.formHeading}>
                <p className={styles.eyebrow}>STEP 01 / DELIVERY</p>
                <h1>Where should it go?</h1>
                <p>
                    Just enough detail to get your objects to the right place.
                </p>
            </div>
            <form action={formAction} className={styles.form}>
                <div className={styles.formGrid}>
                    {field("name", "Full name", "text", true)}
                    {field("email", "Email address", "email", true)}
                    {field("address", "Street address", "text", true)}
                    {field("city", "City or town")}
                    {field("postalCode", "Postal code")}
                </div>
                <div className={styles.formActions}>
                    <p>
                        Your details are only kept in this browser for the demo.
                    </p>
                    <SubmitButton />
                </div>
            </form>
        </div>
    );
};

export default Shipping;
