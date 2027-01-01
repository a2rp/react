// ProductCard.jsx - reusable catalog card with detail and add-to-bag actions.
import { NavLink } from "react-router-dom";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";

const ProductCard = ({ product, onAdd, styles }) => (
    <article className={styles.productCard}>
        <NavLink
            className={styles.productImageLink}
            to={`/products/${product.id}`}
            aria-label={`View ${product.name}`}
        >
            <img
                className={styles.productImage}
                src={product.image}
                alt={product.name}
            />
            <span className={styles.productCategory}>{product.category}</span>
            <FiArrowUpRight
                className={styles.productArrow}
                aria-hidden="true"
            />
        </NavLink>
        <div className={styles.productInfo}>
            <div>
                <NavLink
                    className={styles.productName}
                    to={`/products/${product.id}`}
                >
                    {product.name}
                </NavLink>
                <p className={styles.productRating}>
                    ★ {product.rating} <span>· Small-batch made</span>
                </p>
            </div>
            <div className={styles.productBuy}>
                <strong>${product.price}</strong>
                <button
                    type="button"
                    className={styles.addButton}
                    aria-label={`Add ${product.name} to bag`}
                    onClick={() => onAdd(product)}
                >
                    <FiPlus aria-hidden="true" />
                </button>
            </div>
        </div>
    </article>
);

export default ProductCard;
