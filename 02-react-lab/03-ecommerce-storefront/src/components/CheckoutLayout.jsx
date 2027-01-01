// CheckoutLayout.jsx - shares checkout progress while nested steps change.
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { FiLock } from "react-icons/fi";
import styles from "../pages/shipping/styles.module.css";

const steps = [
    { to: "/checkout/shipping", label: "Delivery" },
    { to: "/checkout/review", label: "Review" },
];

const CheckoutLayout = () => {
    const { pathname } = useLocation();
    const isComplete = pathname.endsWith("/complete");
    const currentStep = pathname.includes("review") ? 1 : 0;

    return (
        <section className={styles.checkoutShell}>
            {!isComplete && (
                <>
                    <p className={styles.eyebrow}>
                        <FiLock aria-hidden="true" /> DEMO CHECKOUT
                    </p>
                    <div
                        className={styles.progress}
                        aria-label="Checkout progress"
                    >
                        {steps.map((step, index) => (
                            <NavLink
                                className={`${styles.progressStep} ${index <= currentStep ? styles.progressActive : ""}`}
                                key={step.to}
                                to={step.to}
                            >
                                <span>{index + 1}</span>
                                {step.label}
                            </NavLink>
                        ))}
                    </div>
                </>
            )}
            <Outlet />
        </section>
    );
};

export default CheckoutLayout;
