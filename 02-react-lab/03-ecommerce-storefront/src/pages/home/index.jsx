// index.jsx - lets shoppers search, filter, sort, and add products to their bag.
import { useMemo } from "react";
import { NavLink, useSearchParams } from "react-router-dom";
import {
    FiArrowDown,
    FiArrowUpRight,
    FiSearch,
    FiShield,
    FiTruck,
} from "react-icons/fi";
import ProductCard from "../../components/ProductCard";
import useCart from "../../hooks/useCart";
import { categories, products } from "../../data/products";
import styles from "./styles.module.css";

const Home = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const { addItem } = useCart();
    const query = searchParams.get("q") || "";
    const category = searchParams.get("category") || "All";
    const sort = searchParams.get("sort") || "featured";

    const visibleProducts = useMemo(() => {
        const matchingProducts = products.filter((product) => {
            const matchesName = product.name
                .toLowerCase()
                .includes(query.toLowerCase());
            const matchesCategory =
                category === "All" || product.category === category;
            return matchesName && matchesCategory;
        });

        if (sort === "price-low")
            matchingProducts.sort((a, b) => a.price - b.price);
        if (sort === "price-high")
            matchingProducts.sort((a, b) => b.price - a.price);
        return matchingProducts;
    }, [category, query, sort]);

    const updateFilter = (key, value) => {
        const nextParams = new URLSearchParams(searchParams);
        const shouldRemove = !value || value === "All" || value === "featured";

        if (shouldRemove) nextParams.delete(key);
        else nextParams.set(key, value);
        setSearchParams(nextParams);
    };

    return (
        <>
            <section className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>A MORE CONSIDERED EVERYDAY</p>
                    <h1>
                        Good things,
                        <br />
                        <em>chosen slowly.</em>
                    </h1>
                    <p className={styles.heroText}>
                        Useful objects, made with care and meant to stay in your
                        life. Find a new favorite for the small rituals that
                        make a day.
                    </p>
                    <a className={styles.heroLink} href="#collection">
                        Explore the collection{" "}
                        <FiArrowDown aria-hidden="true" />
                    </a>
                    <div className={styles.heroProof}>
                        <span>
                            <FiTruck aria-hidden="true" /> Free delivery over
                            $100
                        </span>
                        <span>
                            <FiShield aria-hidden="true" /> Easy 30-day returns
                        </span>
                    </div>
                </div>
                <div
                    className={styles.heroArt}
                    role="img"
                    aria-label="A calm home scene with a lamp, ceramic cup, and folded linen"
                >
                    <img src="/products/hero-still-life.svg" alt="" />
                    <div className={styles.artNote}>
                        <span>Made for the everyday</span>
                        <strong>Objects with a little more thought.</strong>
                    </div>
                </div>
            </section>

            <section
                className={styles.collection}
                id="collection"
                aria-labelledby="collection-title"
            >
                <div className={styles.collectionHeading}>
                    <div>
                        <p className={styles.eyebrow}>THE STILL & FORM EDIT</p>
                        <h2 id="collection-title">Objects for living well</h2>
                    </div>
                    <p>Small details. Better days.</p>
                </div>
                <div className={styles.filters}>
                    <label className={styles.search}>
                        <FiSearch aria-hidden="true" />
                        <span className="srOnly">Search products</span>
                        <input
                            type="search"
                            value={query}
                            onChange={(event) =>
                                updateFilter("q", event.target.value)
                            }
                            placeholder="Search the collection"
                        />
                    </label>
                    <div className={styles.filterControls}>
                        <label>
                            <span className="srOnly">Filter by category</span>
                            <select
                                value={category}
                                onChange={(event) =>
                                    updateFilter("category", event.target.value)
                                }
                            >
                                {categories.map((item) => (
                                    <option key={item}>{item}</option>
                                ))}
                            </select>
                        </label>
                        <label>
                            <span className="srOnly">Sort products</span>
                            <select
                                value={sort}
                                onChange={(event) =>
                                    updateFilter("sort", event.target.value)
                                }
                            >
                                <option value="featured">Featured</option>
                                <option value="price-low">
                                    Price: low to high
                                </option>
                                <option value="price-high">
                                    Price: high to low
                                </option>
                            </select>
                        </label>
                    </div>
                </div>
                <p className={styles.resultCount} aria-live="polite">
                    {visibleProducts.length} thoughtful finds
                </p>
                {visibleProducts.length ? (
                    <div className={styles.productGrid}>
                        {visibleProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAdd={addItem}
                                styles={styles}
                            />
                        ))}
                    </div>
                ) : (
                    <div className={styles.emptyResults}>
                        <h3>No objects found just yet.</h3>
                        <p>Try another word or clear one of your filters.</p>
                        <button
                            className={styles.textButton}
                            type="button"
                            onClick={() => setSearchParams({})}
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </section>

            <section className={styles.promise}>
                <div>
                    <span>01 / MADE TO LAST</span>
                    <h2>
                        Fewer things.
                        <br />
                        Better chosen.
                    </h2>
                </div>
                <p>
                    We look for honest materials, thoughtful details, and pieces
                    that earn their place. This small collection is a practice
                    in choosing well, one everyday object at a time.
                </p>
                <NavLink to="/guide">
                    A little more about us <FiArrowUpRight aria-hidden="true" />
                </NavLink>
            </section>
        </>
    );
};

export default Home;
