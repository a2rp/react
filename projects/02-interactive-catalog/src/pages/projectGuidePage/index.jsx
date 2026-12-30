/* index.jsx - Explains the app's audience, workflows, limits, and React source. */
import { FiArrowRight, FiBookmark, FiFilter, FiLayers, FiSearch } from "react-icons/fi";
import { NavLink } from "react-router-dom";

import sharedStyles from "../../styles/shared.module.css";
import styles from "./styles.module.css";

const workflows = [
    { title: "Browse the collection", text: "Eight fictional products share one reusable card layout.", Icon: FiLayers },
    { title: "Narrow the list", text: "Search, category buttons, and sorting update the visible products.", Icon: FiFilter },
    { title: "Open an item", text: "A route parameter selects the item shown on its detail page.", Icon: FiSearch },
    { title: "Save for later", text: "Shared parent state keeps saved IDs in sync across routes.", Icon: FiBookmark },
];

const concepts = [
    ["State and event handlers", "catalogPage/index.jsx", "Controls update search, category, and sort state."],
    ["Controlled inputs", "catalogPage/index.jsx", "Search and sorting controls display values owned by React."],
    [
        "Lists and stable keys",
        "catalogPage/index.jsx, savedItemsPage/index.jsx",
        "Product cards use each item's ID as a stable key.",
    ],
    [
        "Derived values",
        "catalogPage/index.jsx, savedItemsPage/index.jsx",
        "Visible and saved products are calculated from source data.",
    ],
    ["Immutable state updates", "App.jsx", "The save handler adds or filters an ID in a new array."],
    ["State snapshots", "App.jsx", "A functional update receives the latest saved-ID list."],
    ["One-way data flow", "App.jsx, catalogItemCard/index.jsx", "Product data and event handlers move down as props."],
    ["Route parameters", "AppRoutes.jsx, itemDetailPage/index.jsx", "The item URL identifies the record shown in detail."],
];

const ProjectGuidePage = () => (
    <div className={`${sharedStyles.pageShell} ${styles.root}`}>
        <header className={styles.hero}>
            <p className={sharedStyles.eyebrow}>PROJECT GUIDE · REACT PRACTICE 02</p>
            <h1>Northline Supply is a small field-gear catalog.</h1>
            <p className={styles.description}>
                It is for people comparing a few outdoor essentials before a day out. Search,
                category filters, sorting, item pages, and a saved list make the collection
                easier to explore. This is a frontend demo with fictional data: there is no
                account, checkout, API, or backend, and saved choices reset when the page refreshes.
            </p>
            <div className={styles.callout}>
                <span aria-hidden="true" className={sharedStyles.statusDot} />
                <span>The app keeps its data local and uses React state for this visit only.</span>
            </div>
        </header>

        <section aria-labelledby="guide-flow-title" className={sharedStyles.contentSection}>
            <div className={sharedStyles.sectionHeading}>
                <div>
                    <p className={sharedStyles.eyebrow}>HOW IT WORKS</p>
                    <h2 id="guide-flow-title">Four small steps, one clear flow</h2>
                </div>
                <NavLink className={sharedStyles.quietLink} data-title="Open the catalog" to="/catalog">
                    Open catalog <FiArrowRight aria-hidden="true" />
                </NavLink>
            </div>
            <div className={styles.workflowGrid}>
                {workflows.map(({ Icon, title, text }, index) => (
                    <article className={styles.workflowCard} key={title}>
                        <div className={styles.workflowTop}>
                            <span>{String(index + 1).padStart(2, "0")}</span>
                            <Icon aria-hidden="true" />
                        </div>
                        <h3>{title}</h3>
                        <p>{text}</p>
                    </article>
                ))}
            </div>
        </section>

        <section aria-labelledby="guide-concepts-title" className={sharedStyles.contentSection}>
            <div className={sharedStyles.sectionHeading}>
                <div>
                    <p className={sharedStyles.eyebrow}>REACT CONCEPTS</p>
                    <h2 id="guide-concepts-title">Where each idea appears</h2>
                </div>
            </div>
            <div className={styles.tableWrap}>
                <table className={styles.table}>
                    <thead>
                        <tr><th scope="col">Concept</th><th scope="col">Source</th><th scope="col">What it does here</th></tr>
                    </thead>
                    <tbody>
                        {concepts.map(([concept, source, explanation]) => (
                            <tr key={concept}>
                                <th scope="row">{concept}</th>
                                <td><code>{source}</code></td>
                                <td>{explanation}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>

        <section aria-labelledby="guide-files-title" className={`${sharedStyles.contentSection} ${styles.sourceMap}`}>
            <div>
                <p className={sharedStyles.eyebrow}>SOURCE MAP</p>
                <h2 id="guide-files-title">Start with the state owner and route table</h2>
                <p>Each page derives what it needs from one catalog list while the app shell owns saved IDs.</p>
            </div>
            <ul>
                <li><code>src/data/items.js</code><span>Fictional product data and price formatting</span></li>
                <li><code>src/App.jsx</code><span>Shared saved-item state and app layout</span></li>
                <li><code>src/AppRoutes.jsx</code><span>Lazy route components and scroll reset</span></li>
                <li><code>src/pages/catalogPage/index.jsx</code><span>Search, category filters, sorting, and results</span></li>
                <li><code>src/pages/itemDetailPage/index.jsx</code><span>Selected product from the URL parameter</span></li>
                <li>
                    <code>src/components/app/catalogItemCard/index.jsx</code>
                    <span>Reusable product card and save action</span>
                </li>
                <li>
                    <code>src/index.css + styles.module.css</code>
                    <span>Global defaults stay separate from local component styles</span>
                </li>
            </ul>
        </section>
    </div>
);

export default ProjectGuidePage;
