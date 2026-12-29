/* ProjectGuide.jsx - Explains the app, its limits, and the React code it uses. */
import { FiBookOpen, FiCode, FiLayers, FiShield } from "react-icons/fi";

const sourceAreas = [
    {
        title: "App composition",
        path: "src/App.jsx and src/pages/FoundationsPage.jsx",
        description:
            "App.jsx assembles the header, one page, guide, footer, and scroll shortcut. FoundationsPage.jsx owns the page content and the saved-item state.",
    },
    {
        title: "Reusable card",
        path: "src/components/app/ProductCard.jsx",
        description:
            "ProductCard receives a product object and event props. Its children slot adds a small note, while local state controls the details panel.",
    },
    {
        title: "Page navigation",
        path: "src/components/app/SiteHeader.jsx",
        description:
            "Header links use section IDs on the same page. The mobile menu is controlled with useState and closes when a section is chosen.",
    },
    {
        title: "Browser mount and styles",
        path: "src/main.jsx and src/index.css",
        description:
            "main.jsx mounts the app with createRoot and StrictMode. index.css supplies the shared layout, readable type, and responsive styles.",
    },
];

const ProjectGuide = () => {
    return (
        <section
            className="project-guide page-section"
            id="project-guide"
            aria-labelledby="project-guide-title"
        >
            <div className="section-heading section-heading--guide">
                <div>
                    <p className="eyebrow">About this app</p>
                    <h2 id="project-guide-title">Project guide</h2>
                </div>
                <p className="section-heading__summary">
                    A practical map of the app, its React building blocks, and what the demo does not do.
                </p>
            </div>

            <div className="guide-intro">
                <div className="guide-intro__icon" aria-hidden="true">
                    <FiBookOpen />
                </div>
                <div>
                    <h3>What this project is for</h3>
                    <p>
                        React Foundations Playground is a small product storefront preview for people
                        learning how React turns JavaScript data into interface elements. It makes
                        components, props, children, and state visible in a real, clickable screen
                        instead of introducing them as disconnected definitions.
                    </p>
                </div>
            </div>

            <div className="guide-grid">
                <section className="guide-panel" aria-labelledby="guide-workflow-title">
                    <div className="guide-panel__heading">
                        <FiLayers aria-hidden="true" />
                        <h3 id="guide-workflow-title">How to use the page</h3>
                    </div>
                    <ol className="guide-steps">
                        <li>Start with the short component overview.</li>
                        <li>Save an item or open its details in the live preview.</li>
                        <li>Use the source map to find the React code behind each behavior.</li>
                    </ol>
                </section>

                <section className="guide-panel" aria-labelledby="guide-tech-title">
                    <div className="guide-panel__heading">
                        <FiCode aria-hidden="true" />
                        <h3 id="guide-tech-title">Technology used</h3>
                    </div>
                    <ul className="guide-tech-list">
                        <li><strong>React 19</strong> for function components and UI state.</li>
                        <li><strong>Vite</strong> for local development and production builds.</li>
                        <li><strong>React Icons</strong> for small, accessible interface icons.</li>
                        <li><strong>CSS</strong> for responsive layout, section anchors, and focus states.</li>
                    </ul>
                </section>
            </div>

            <section className="source-map" aria-labelledby="source-map-title">
                <div className="source-map__heading">
                    <div className="guide-panel__heading">
                        <FiCode aria-hidden="true" />
                        <h3 id="source-map-title">Where the ideas live</h3>
                    </div>
                    <p>Open these files after trying the matching interaction.</p>
                </div>
                <div className="source-map__grid">
                    {sourceAreas.map((area) => (
                        <article className="source-card" key={area.title}>
                            <p className="source-card__path">{area.path}</p>
                            <h4>{area.title}</h4>
                            <p>{area.description}</p>
                        </article>
                    ))}
                </div>
            </section>

            <aside className="demo-limit" aria-label="Demo limitations">
                <FiShield aria-hidden="true" />
                <p>
                    <strong>Demo limits:</strong> Product data is local sample content. Saved items live
                    only in React state and reset when the page refreshes. There is no checkout,
                    account, or backend service.
                </p>
            </aside>
        </section>
    );
};

export default ProjectGuide;
