/* index.jsx - Lets visitors search, filter, sort, and save field-gear items. */
import { useState } from "react";
import { FiArrowDown, FiArrowRight, FiSearch, FiX } from "react-icons/fi";
import { NavLink } from "react-router-dom";

import CatalogItemCard from "../../components/app/catalogItemCard/index.jsx";
import { catalogCategories, catalogItems } from "../../data/items.js";
import sharedStyles from "../../styles/shared.module.css";
import styles from "./styles.module.css";

const CatalogPage = ({ onToggleSaved, savedIds }) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("All gear");
    const [sortOrder, setSortOrder] = useState("featured");
    const normalizedQuery = searchQuery.trim().toLowerCase();

    // Derive visible items from the source list and the controlled toolbar values.
    const visibleItems = catalogItems
        .filter((item) => {
            const matchesCategory = activeCategory === "All gear" || item.category === activeCategory;
            const searchableText = `${item.name} ${item.category} ${item.shortDescription}`.toLowerCase();
            return matchesCategory && searchableText.includes(normalizedQuery);
        })
        .sort((firstItem, secondItem) => {
            if (sortOrder === "price-low") return firstItem.price - secondItem.price;
            if (sortOrder === "price-high") return secondItem.price - firstItem.price;
            if (sortOrder === "name") return firstItem.name.localeCompare(secondItem.name);
            return catalogItems.indexOf(firstItem) - catalogItems.indexOf(secondItem);
        });

    const hasActiveFilters = Boolean(normalizedQuery) || activeCategory !== "All gear";
    const clearFilters = () => {
        setSearchQuery("");
        setActiveCategory("All gear");
        setSortOrder("featured");
    };

    return (
        <div className={sharedStyles.pageShell}>
            <section aria-labelledby="catalog-title" className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={`${sharedStyles.eyebrow} ${styles.heroEyebrow}`}>NORTHLINE FIELD NOTES · COLLECTION 02</p>
                    <h1 id="catalog-title">Good gear for the long way around.</h1>
                    <p className={styles.heroDescription}>
                        A considered collection for days outside, from the first mile to the last warm drink.
                    </p>
                    <a className={sharedStyles.textLink} href="#catalog-results">
                        Browse the collection <FiArrowRight aria-hidden="true" />
                    </a>
                </div>
                <div aria-label="Collection details" className={styles.heroNote}>
                    <span className={styles.noteLabel}>A SMALL FIELD KIT</span>
                    <strong>Useful by design.</strong>
                    <span>Eight considered picks. No complicated kit list.</span>
                    <span aria-hidden="true" className={styles.noteMark}>N<span>·</span>L</span>
                </div>
            </section>

            <section aria-labelledby="collection-title" className={sharedStyles.contentSection} id="catalog-results">
                <div className={sharedStyles.sectionHeading}>
                    <div>
                        <p className={sharedStyles.eyebrow}>THE COLLECTION</p>
                        <h2 id="collection-title">Find your next useful thing</h2>
                    </div>
                    <NavLink className={sharedStyles.quietLink} data-title="Open saved items" to="/saved">
                        Saved items <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </div>

                <div className={styles.toolbar}>
                    <label className={styles.searchField}>
                        <FiSearch aria-hidden="true" />
                        <span className={sharedStyles.srOnly}>Search the catalog</span>
                        <input
                            onChange={(event) => setSearchQuery(event.target.value)}
                            placeholder="Search packs, camp gear, and more"
                            type="search"
                            value={searchQuery}
                        />
                        {searchQuery && (
                            <button
                                aria-label="Clear search"
                                className={styles.clearSearch}
                                onClick={() => setSearchQuery("")}
                                type="button"
                            >
                                <FiX aria-hidden="true" />
                            </button>
                        )}
                    </label>
                    <label className={styles.sortField}>
                        <FiArrowDown aria-hidden="true" />
                        <span className={sharedStyles.srOnly}>Sort catalog items</span>
                        <select onChange={(event) => setSortOrder(event.target.value)} value={sortOrder}>
                            <option value="featured">Featured first</option>
                            <option value="name">Name A to Z</option>
                            <option value="price-low">Price: low to high</option>
                            <option value="price-high">Price: high to low</option>
                        </select>
                    </label>
                </div>

                <div aria-label="Filter by category" className={styles.categoryList}>
                    {["All gear", ...catalogCategories].map((category) => (
                        <button
                            aria-pressed={activeCategory === category}
                            className={`${styles.categoryButton} ${activeCategory === category ? styles.categoryActive : ""}`}
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            type="button"
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div aria-live="polite" className={styles.resultsLine}>
                    <p>
                        <strong>{visibleItems.length}</strong> {visibleItems.length === 1 ? "item" : "items"} to explore
                        {activeCategory !== "All gear" ? ` in ${activeCategory}` : ""}
                    </p>
                    {hasActiveFilters && (
                        <button className={styles.clearFilters} onClick={clearFilters} type="button">
                            Clear filters <FiX aria-hidden="true" />
                        </button>
                    )}
                </div>

                {visibleItems.length > 0 ? (
                    <div className={sharedStyles.catalogGrid}>
                        {visibleItems.map((item) => (
                            <CatalogItemCard
                                isSaved={savedIds.includes(item.id)}
                                item={item}
                                key={item.id}
                                onToggleSaved={onToggleSaved}
                            />
                        ))}
                    </div>
                ) : (
                    <div className={sharedStyles.emptyState} role="status">
                        <span aria-hidden="true" className={sharedStyles.emptyStateIcon}><FiSearch /></span>
                        <h2>No gear found yet</h2>
                        <p>Try a shorter search or clear the category filters.</p>
                        <button
                            className={`${sharedStyles.button} ${sharedStyles.buttonDark}`}
                            onClick={clearFilters}
                            type="button"
                        >
                            Clear search and filters <FiX aria-hidden="true" />
                        </button>
                    </div>
                )}
            </section>
        </div>
    );
};

export default CatalogPage;
