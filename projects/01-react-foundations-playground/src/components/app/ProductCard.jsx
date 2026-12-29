/* ProductCard.jsx - Renders one product from props and composed child content. */
import { useState } from "react";
import { FiChevronDown, FiHeart, FiPackage } from "react-icons/fi";

const ProductCard = ({ product, isSaved, onToggleSave, children }) => {
    const [areDetailsOpen, setAreDetailsOpen] = useState(false);
    const detailsId = `product-details-${product.id}`;

    return (
        <article className="product-card">
            <div className={`product-card__cover product-card__cover--${product.coverTone}`}>
                <span className="product-card__cover-label">{product.collection}</span>
                <FiPackage className="product-card__cover-icon" aria-hidden="true" />
                <span className="product-card__cover-title">{product.name}</span>
            </div>

            <div className="product-card__body">
                <div className="product-card__heading">
                    <div>
                        <p className="product-card__category">{product.category}</p>
                        <h3>{product.name}</h3>
                    </div>
                    <p className="product-card__price">${product.price}</p>
                </div>

                <p className="product-card__description">{product.description}</p>

                {children ? <div className="product-card__extra">{children}</div> : null}

                <div className="product-card__availability">
                    <span
                        className={
                            product.inStock
                                ? "availability-dot availability-dot--ready"
                                : "availability-dot availability-dot--later"
                        }
                        aria-hidden="true"
                    />
                    {product.inStock ? "Ready to ship" : "Restocking soon"}
                </div>

                <div className="product-card__actions">
                    <button
                        className="button button--save"
                        type="button"
                        aria-pressed={isSaved}
                        onClick={() => onToggleSave(product.id)}
                    >
                        <FiHeart aria-hidden="true" />
                        {isSaved ? "Saved" : "Save item"}
                    </button>
                    <button
                        className="button button--details"
                        type="button"
                        aria-expanded={areDetailsOpen}
                        aria-controls={detailsId}
                        onClick={() => setAreDetailsOpen((open) => !open)}
                    >
                        {areDetailsOpen ? "Hide details" : "View details"}
                        <FiChevronDown
                            className={areDetailsOpen ? "chevron-icon chevron-icon--open" : "chevron-icon"}
                            aria-hidden="true"
                        />
                    </button>
                </div>

                <div className="product-card__details" id={detailsId} hidden={!areDetailsOpen}>
                    <p>{product.details}</p>
                </div>
            </div>
        </article>
    );
};

export default ProductCard;
