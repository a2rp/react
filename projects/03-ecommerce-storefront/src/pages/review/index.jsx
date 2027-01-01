// index.jsx - checks the simulated order before creating a local confirmation.
import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { NavLink, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiCheck, FiLock } from "react-icons/fi";
import useCart from "../../hooks/useCart";
import styles from "../shipping/styles.module.css";
import pageStyles from "./styles.module.css";

const shippingKey = "still-and-form-shipping-v1";

const readShipping = () => {
    try {
        return JSON.parse(sessionStorage.getItem(shippingKey) || "null");
    } catch {
        return null;
    }
};

const ConfirmButton = () => {
    const { pending } = useFormStatus();

    return (
        <button
            className={styles.submitButton}
            disabled={pending}
            type="submit"
        >
            {pending ? (
                "Preparing your note…"
            ) : (
                <>
                    Place demo order <FiCheck aria-hidden="true" />
                </>
            )}
        </button>
    );
};

const Review = () => {
    const navigate = useNavigate();
    const { items, subtotal } = useCart();
    const shipping = readShipping();

    useEffect(() => {
        if (!items.length) navigate("/cart", { replace: true });
        else if (!shipping) navigate("/checkout/shipping", { replace: true });
    }, [items.length, navigate, shipping]);

    const [state, formAction] = useActionState(
        async () => {
            if (!items.length || !shipping) {
                return {
                    error: "Your details or bag changed. Please review them again.",
                };
            }

            const order = {
                createdAt: new Date().toISOString(),
                count: items.reduce((sum, item) => sum + item.quantity, 0),
                subtotal,
            };
            sessionStorage.setItem(
                "still-and-form-order-v1",
                JSON.stringify(order),
            );
            navigate("/checkout/complete");
            return { error: "" };
        },
        { error: "" },
    );

    if (!shipping || !items.length) return null;

    return (
        <div className={pageStyles.reviewPage}>
            <div className={pageStyles.heading}>
                <p className={styles.eyebrow}>STEP 02 / REVIEW</p>
                <h1>One last look.</h1>
                <p>Check the little details before the demo order is placed.</p>
            </div>
            <div className={pageStyles.reviewGrid}>
                <section
                    className={pageStyles.items}
                    aria-label="Items in your order"
                >
                    {items.map((item) => (
                        <article className={pageStyles.item} key={item.id}>
                            <img src={item.image} alt="" />
                            <div>
                                <strong>{item.name}</strong>
                                <span>Quantity {item.quantity}</span>
                            </div>
                            <b>${(item.price * item.quantity).toFixed(2)}</b>
                        </article>
                    ))}
                </section>
                <aside className={pageStyles.address}>
                    <p className={pageStyles.label}>DELIVER TO</p>
                    <strong>{shipping.name}</strong>
                    <span>{shipping.address}</span>
                    <span>
                        {shipping.city}, {shipping.postalCode}
                    </span>
                    <span>{shipping.email}</span>
                    <NavLink to="/checkout/shipping">
                        Edit delivery details
                    </NavLink>
                </aside>
            </div>
            <div className={pageStyles.totals}>
                <p>
                    <span>Subtotal</span>
                    <strong>${subtotal.toFixed(2)}</strong>
                </p>
                <p>
                    <span>Shipping</span>
                    <span>Free demo delivery</span>
                </p>
                <p className={pageStyles.total}>
                    <span>Demo total</span>
                    <strong>${subtotal.toFixed(2)}</strong>
                </p>
            </div>
            {state.error && (
                <p role="alert" className={pageStyles.error}>
                    {state.error}
                </p>
            )}
            <form className={pageStyles.actions} action={formAction}>
                <NavLink to="/checkout/shipping">
                    <FiArrowLeft aria-hidden="true" /> Back to delivery
                </NavLink>
                <ConfirmButton />
            </form>
            <p className={pageStyles.noPayment}>
                <FiLock aria-hidden="true" /> Demo only. No payment is requested
                or processed.
            </p>
        </div>
    );
};

export default Review;
