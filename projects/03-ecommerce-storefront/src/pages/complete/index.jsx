// index.jsx - confirms a demo order and clears the cart once the flow completes.
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import useCart from "../../hooks/useCart";
import styles from "./styles.module.css";
const readOrder = () => {
    try {
        return JSON.parse(
            sessionStorage.getItem("still-and-form-order-v1") || "null",
        );
    } catch {
        return null;
    }
};
const Complete = () => {
    const [order] = useState(readOrder);
    const { clearCart, items } = useCart();
    const navigate = useNavigate();
    useEffect(() => {
        if (!order) {
            navigate("/cart", {
                replace: true,
            });
            return;
        }
        if (items.length) clearCart();
    }, [clearCart, items.length, navigate, order]);
    if (!order) return null;
    const reference = `SF-${new Date(order.createdAt).toISOString().slice(2, 10).replaceAll("-", "")}`;
    return (
        <section className={styles.completePage}>
            <div className={styles.check}>
                <FiCheck aria-hidden="true" />
            </div>
            <p className={styles.eyebrow}>A LITTLE NOTE FROM STILL & FORM</p>
            <h1>
                Your demo order
                <br />
                <em>is all set.</em>
            </h1>
            <p className={styles.message}>
                Thanks for taking this small collection for a spin. In a real
                shop, this is where your confirmation email would be on its way.
            </p>
            <div className={styles.orderCard}>
                <span>DEMO ORDER REFERENCE</span>
                <strong>{reference}</strong>
                <div>
                    <span>{order.count} items</span>
                    <b>${Number(order.subtotal).toFixed(2)}</b>
                </div>
                <small>
                    No payment was taken. This order exists only in this browser
                    session.
                </small>
            </div>
            <NavLink className={styles.homeLink} to="/">
                Back to the collection <FiArrowRight />
            </NavLink>
        </section>
    );
};
export default Complete;
