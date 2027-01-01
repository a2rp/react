// index.jsx - reviews cart items and demonstrates optimistic quantity/removal UI.
import { startTransition, useOptimistic } from "react";
import { NavLink } from "react-router-dom";
import {
    FiArrowLeft,
    FiArrowRight,
    FiMinus,
    FiPlus,
    FiTrash2,
} from "react-icons/fi";
import useCart from "../../hooks/useCart";
import styles from "./styles.module.css";

const optimisticReducer = (items, action) => {
    if (action.type === "remove") {
        return items.filter((item) => item.id !== action.id);
    }

    return items.map((item) =>
        item.id === action.id
            ? { ...item, quantity: Math.max(1, item.quantity + action.amount) }
            : item,
    );
};

const Cart = () => {
    const { items, subtotal, setQuantity, removeItem } = useCart();
    const [displayItems, updateOptimistic] = useOptimistic(
        items,
        optimisticReducer,
    );
    const count = displayItems.reduce((sum, item) => sum + item.quantity, 0);

    const updateQuantity = (item, amount) => {
        startTransition(() => {
            updateOptimistic({ type: "quantity", id: item.id, amount });
            setQuantity(item.id, item.quantity + amount);
        });
    };

    const remove = (id) => {
        startTransition(() => {
            updateOptimistic({ type: "remove", id });
            removeItem(id);
        });
    };

    return (
        <section className={styles.cartPage}>
            <NavLink className={styles.back} to="/">
                <FiArrowLeft aria-hidden="true" /> Continue browsing
            </NavLink>
            <div className={styles.heading}>
                <div>
                    <p className={styles.eyebrow}>YOUR LITTLE COLLECTION</p>
                    <h1>Your bag</h1>
                </div>
                <span>{count} items</span>
            </div>

            {displayItems.length === 0 ? (
                <div className={styles.empty}>
                    <div className={styles.emptyMark}>S&F</div>
                    <h2>Your bag is taking a quiet moment.</h2>
                    <p>When something feels right, you can keep it here.</p>
                    <NavLink className={styles.primaryLink} to="/">
                        Explore the collection{" "}
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </div>
            ) : (
                <div className={styles.cartLayout}>
                    <div className={styles.itemList}>
                        {displayItems.map((item) => (
                            <article className={styles.item} key={item.id}>
                                <NavLink
                                    to={`/products/${item.id}`}
                                    className={styles.imageLink}
                                    aria-label={`View ${item.name}`}
                                >
                                    <img src={item.image} alt="" />
                                </NavLink>
                                <div className={styles.itemInfo}>
                                    <p>{item.category}</p>
                                    <NavLink to={`/products/${item.id}`}>
                                        {item.name}
                                    </NavLink>
                                    <span>${item.price} each</span>
                                    <div className={styles.quantity}>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                updateQuantity(item, -1)
                                            }
                                            aria-label={`Remove one ${item.name}`}
                                            disabled={item.quantity <= 1}
                                        >
                                            <FiMinus aria-hidden="true" />
                                        </button>
                                        <span aria-live="polite">
                                            {item.quantity}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                updateQuantity(item, 1)
                                            }
                                            aria-label={`Add one ${item.name}`}
                                        >
                                            <FiPlus aria-hidden="true" />
                                        </button>
                                    </div>
                                </div>
                                <div className={styles.itemEnd}>
                                    <strong>
                                        ${item.price * item.quantity}
                                    </strong>
                                    <button
                                        className={styles.removeButton}
                                        type="button"
                                        onClick={() => remove(item.id)}
                                        aria-label={`Remove ${item.name} from bag`}
                                    >
                                        <FiTrash2 aria-hidden="true" /> Remove
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                    <aside className={styles.summary}>
                        <p className={styles.summaryLabel}>A FEW DETAILS</p>
                        <div>
                            <span>Subtotal</span>
                            <strong>${subtotal.toFixed(2)}</strong>
                        </div>
                        <div>
                            <span>Shipping</span>
                            <span className={styles.shipping}>
                                Calculated next
                            </span>
                        </div>
                        <p className={styles.note}>
                            Shipping and any applicable tax are shown in this
                            demo before confirmation.
                        </p>
                        <NavLink
                            className={styles.checkoutLink}
                            to="/checkout/shipping"
                        >
                            Continue to delivery{" "}
                            <FiArrowRight aria-hidden="true" />
                        </NavLink>
                        <p className={styles.secure}>
                            No real payment details are collected.
                        </p>
                    </aside>
                </div>
            )}
        </section>
    );
};

export default Cart;
