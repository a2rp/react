// index.jsx - shows a product, its details, quantity control, and add action.
import { useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import {
    FiArrowLeft,
    FiCheck,
    FiMinus,
    FiPlus,
    FiShoppingBag,
} from "react-icons/fi";
import { findProduct } from "../../data/products";
import useCart from "../../hooks/useCart";
import styles from "./styles.module.css";

const ProductDetail = () => {
    const { productId } = useParams();
    const product = findProduct(productId);
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);
    const { addItem } = useCart();
    const navigate = useNavigate();

    if (!product) {
        return (
            <section className={styles.notFound}>
                <h1>That object is no longer here.</h1>
                <NavLink to="/">Return to the collection</NavLink>
            </section>
        );
    }

    const addToBag = () => {
        addItem(product, quantity);
        setAdded(true);
    };

    return (
        <section className={styles.detailPage}>
            <NavLink className={styles.backLink} to="/">
                <FiArrowLeft aria-hidden="true" /> Back to the collection
            </NavLink>
            <div className={styles.detailGrid}>
                <div className={styles.detailImage}>
                    <img src={product.image} alt={product.name} />
                    <span>{product.category} / SMALL BATCH</span>
                </div>
                <div className={styles.detailCopy}>
                    <p className={styles.eyebrow}>A STILL & FORM FAVORITE</p>
                    <h1>{product.name}</h1>
                    <p className={styles.rating}>
                        ★ {product.rating} <span>Thoughtfully reviewed</span>
                    </p>
                    <p className={styles.price}>${product.price}</p>
                    <p className={styles.description}>{product.description}</p>
                    <ul className={styles.details}>
                        {product.details.map((detail) => (
                            <li key={detail}>
                                <FiCheck aria-hidden="true" />
                                {detail}
                            </li>
                        ))}
                    </ul>
                    <label className={styles.quantityLabel} htmlFor="quantity">
                        Quantity
                    </label>
                    <div className={styles.purchaseRow}>
                        <div className={styles.quantity}>
                            <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() =>
                                    setQuantity((current) =>
                                        Math.max(1, current - 1),
                                    )
                                }
                            >
                                <FiMinus aria-hidden="true" />
                            </button>
                            <span id="quantity" aria-live="polite">
                                {quantity}
                            </span>
                            <button
                                type="button"
                                aria-label="Increase quantity"
                                onClick={() =>
                                    setQuantity((current) => current + 1)
                                }
                            >
                                <FiPlus aria-hidden="true" />
                            </button>
                        </div>
                        <button
                            className={styles.addButton}
                            type="button"
                            onClick={addToBag}
                        >
                            {added ? (
                                <>
                                    <FiCheck aria-hidden="true" /> Added to bag
                                </>
                            ) : (
                                <>
                                    <FiShoppingBag aria-hidden="true" /> Add to
                                    bag · ${product.price * quantity}
                                </>
                            )}
                        </button>
                    </div>
                    {added && (
                        <div className={styles.addedMessage} role="status">
                            {quantity} {quantity === 1 ? "piece" : "pieces"}{" "}
                            added.{" "}
                            <button
                                type="button"
                                onClick={() => navigate("/cart")}
                            >
                                View your bag
                            </button>
                        </div>
                    )}
                    <div className={styles.deliveryNote}>
                        <strong>Thoughtful delivery</strong>
                        <span>
                            Free shipping over $100 · Easy returns within 30
                            days
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductDetail;
