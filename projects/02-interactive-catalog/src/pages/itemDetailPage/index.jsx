/* index.jsx - Shows the selected catalog item and its save action. */
import { FiArrowLeft, FiArrowRight, FiCheck, FiStar } from "react-icons/fi";
import { NavLink, useParams } from "react-router-dom";

import ProductArt from "../../components/app/productArt/index.jsx";
import SaveItemButton from "../../components/app/saveItemButton/index.jsx";
import { catalogItems, formatPrice } from "../../data/items.js";
import sharedStyles from "../../styles/shared.module.css";
import styles from "./styles.module.css";

const ItemDetailPage = ({ onToggleSaved, savedIds }) => {
    const { itemId } = useParams();
    const item = catalogItems.find((catalogItem) => catalogItem.id === itemId);

    if (!item) {
        return (
            <section className={`${sharedStyles.pageShell} ${sharedStyles.emptyState}`} role="status">
                <h1>That item is not in this collection</h1>
                <p>It may have moved, or the address may have been typed incorrectly.</p>
                <NavLink className={`${sharedStyles.button} ${sharedStyles.buttonDark}`} to="/catalog">
                    <FiArrowLeft aria-hidden="true" /> Back to catalog
                </NavLink>
            </section>
        );
    }

    const isSaved = savedIds.includes(item.id);

    return (
        <div className={`${sharedStyles.pageShell} ${styles.root}`}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
                <NavLink data-title="Back to catalog" to="/catalog">Catalog</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{item.name}</span>
            </nav>

            <div className={styles.layout}>
                <ProductArt art={item.art} caption="Made for the days outside" color={item.color} large />
                <section aria-labelledby="item-title" className={styles.copy}>
                    <div className={styles.meta}>
                        <span className={`${sharedStyles.eyebrow} ${styles.eyebrow}`}>
                            {item.category} · {item.label}
                        </span>
                        <span className={sharedStyles.rating}>
                            <FiStar aria-hidden="true" /> {item.rating.toFixed(1)}
                            <span>({item.reviewCount} field notes)</span>
                        </span>
                    </div>
                    <h1 id="item-title">{item.name}</h1>
                    <p className={styles.lead}>{item.shortDescription}</p>
                    <p className={styles.description}>{item.description}</p>
                    <div className={styles.priceRow}>
                        <strong>{formatPrice(item.price)}</strong>
                        <span>Demo price · no checkout</span>
                    </div>
                    <div className={styles.actions}>
                        <SaveItemButton
                            isSaved={isSaved}
                            itemId={item.id}
                            onToggleSaved={onToggleSaved}
                            showLabel
                        />
                        <NavLink className={`${sharedStyles.button} ${sharedStyles.buttonOutline}`} to="/catalog">
                            Keep exploring <FiArrowRight aria-hidden="true" />
                        </NavLink>
                    </div>
                    <section aria-labelledby="item-details-title" className={styles.details}>
                        <h2 id="item-details-title">The useful details</h2>
                        <ul>
                            {item.details.map((detail) => (
                                <li key={detail}><FiCheck aria-hidden="true" /> {detail}</li>
                            ))}
                        </ul>
                    </section>
                    <p className={styles.stateNote}>
                        {isSaved
                            ? "This item is in your saved list for this visit."
                            : "Save this item to keep it in your list while you browse."}
                    </p>
                </section>
            </div>
        </div>
    );
};

export default ItemDetailPage;
