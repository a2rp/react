/* index.jsx - Lists saved items and explains when the list is empty. */
import { FiArrowRight, FiBookmark } from "react-icons/fi";
import { NavLink } from "react-router-dom";

import CatalogItemCard from "../../components/app/catalogItemCard/index.jsx";
import { catalogItems } from "../../data/items.js";
import sharedStyles from "../../styles/shared.module.css";
import styles from "./styles.module.css";

const SavedItemsPage = ({ onToggleSaved, savedIds }) => {
    // Derive the saved item objects from their IDs and the one catalog data list.
    const savedItems = catalogItems.filter((item) => savedIds.includes(item.id));

    return (
        <div className={sharedStyles.pageShell}>
            <header className={styles.intro}>
                <p className={sharedStyles.eyebrow}>YOUR FIELD LIST</p>
                <h1>Saved for later.</h1>
                <p>Keep a short list while you compare. Your choices stay in memory for this visit and reset on refresh.</p>
            </header>

            {savedItems.length ? (
                <section aria-labelledby="saved-list-title" className={sharedStyles.contentSection}>
                    <div className={`${sharedStyles.sectionHeading} ${styles.heading}`}>
                        <div>
                            <h2 id="saved-list-title">Your saved items</h2>
                            <p>{savedItems.length} {savedItems.length === 1 ? "item" : "items"}</p>
                        </div>
                        <NavLink className={sharedStyles.quietLink} data-title="Return to catalog" to="/catalog">
                            Browse more <FiArrowRight aria-hidden="true" />
                        </NavLink>
                    </div>
                    <div className={sharedStyles.catalogGrid}>
                        {savedItems.map((item) => (
                            <CatalogItemCard
                                isSaved
                                item={item}
                                key={item.id}
                                onToggleSaved={onToggleSaved}
                            />
                        ))}
                    </div>
                </section>
            ) : (
                <section aria-labelledby="saved-empty-title" className={`${sharedStyles.emptyState} ${styles.empty}`}>
                    <span aria-hidden="true" className={sharedStyles.emptyStateIcon}><FiBookmark /></span>
                    <p className={sharedStyles.eyebrow}>NOTHING SAVED YET</p>
                    <h2 id="saved-empty-title">Start with something useful.</h2>
                    <p>Save a few items from the catalog and they will show up here.</p>
                    <NavLink className={`${sharedStyles.button} ${sharedStyles.buttonDark}`} to="/catalog">
                        Explore the catalog <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </section>
            )}
        </div>
    );
};

export default SavedItemsPage;
