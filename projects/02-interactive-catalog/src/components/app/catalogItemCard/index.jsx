/* index.jsx - Shows one catalog item and its detail and save actions. */
import { FiArrowUpRight, FiStar } from "react-icons/fi";
import { NavLink } from "react-router-dom";

import ProductArt from "../productArt/index.jsx";
import SaveItemButton from "../saveItemButton/index.jsx";
import { formatPrice } from "../../../data/items.js";
import sharedStyles from "../../../styles/shared.module.css";
import styles from "./styles.module.css";

const CatalogItemCard = ({ isSaved, item, onToggleSaved }) => (
    <article className={styles.root}>
        <div className={styles.artWrap}>
            <ProductArt art={item.art} color={item.color} index={item.id.slice(0, 2).toUpperCase()} />
            <span className={styles.label}>{item.label}</span>
            <div className={styles.savePlacement}>
                <SaveItemButton isSaved={isSaved} itemId={item.id} onToggleSaved={onToggleSaved} />
            </div>
        </div>
        <div className={styles.body}>
            <div className={styles.meta}>
                <span>{item.category}</span>
                <span className={sharedStyles.rating}>
                    <FiStar aria-hidden="true" /> {item.rating.toFixed(1)}
                </span>
            </div>
            <NavLink
                aria-label={`View ${item.name} details`}
                className={styles.title}
                data-title={`View ${item.name}`}
                to={`/items/${item.id}`}
            >
                <span>{item.name}</span>
                <FiArrowUpRight aria-hidden="true" />
            </NavLink>
            <p className={styles.description}>{item.shortDescription}</p>
            <div className={styles.bottom}>
                <strong>{formatPrice(item.price)}</strong>
                <span>{item.reviewCount} field notes</span>
            </div>
        </div>
    </article>
);

export default CatalogItemCard;
