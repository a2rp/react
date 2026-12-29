/* FoundationsPage.jsx - Shows React concepts and a small interactive storefront. */
import { useState } from "react";
import {
    FiArrowRight,
    FiCheck,
    FiCode,
    FiHeart,
    FiLayers,
    FiMousePointer,
    FiPackage,
} from "react-icons/fi";
import ProductCard from "../components/app/ProductCard.jsx";

const products = [
    {
        id: "field-notes",
        name: "Field Notes",
        category: "Paper goods",
        collection: "The everyday set",
        price: 18,
        description: "A calm place to collect small plans and bright ideas.",
        details: "Lay-flat binding, recycled paper, and 160 lined pages for notes that travel with you.",
        coverTone: "sage",
        inStock: true,
    },
    {
        id: "daily-journal",
        name: "Daily Journal",
        category: "Guided writing",
        collection: "The slow morning set",
        price: 24,
        description: "A simple daily prompt to make room for a thoughtful start.",
        details: "A 90-day guided journal with undated pages, a ribbon marker, and a soft-touch cover.",
        coverTone: "clay",
        inStock: false,
    },
];

const conceptCards = [
    {
        number: "01",
        icon: FiCode,
        title: "Describe the UI",
        text: "JSX lets a component describe the markup it should return. JavaScript values can be placed into that UI with braces.",
        example: "const title = 'Field Notes';\n<h3>{title}</h3>",
    },
    {
        number: "02",
        icon: FiPackage,
        title: "Build with components",
        text: "A component is a function that returns a piece of UI. Small components can be composed into a complete screen.",
        example: "<ProductCard product={item} />",
    },
    {
        number: "03",
        icon: FiLayers,
        title: "Pass props and children",
        text: "Props pass data and callbacks into a component. Children let a parent place custom content inside a reusable component.",
        example: "<ProductCard product={item}>\n  <Note />\n</ProductCard>",
    },
    {
        number: "04",
        icon: FiMousePointer,
        title: "Respond to interaction",
        text: "State remembers information between renders. Events update state, and React renders the new result.",
        example: "{isSaved ? 'Saved' : 'Save item'}",
    },
];

const FoundationsPage = () => {
    const [savedProductIds, setSavedProductIds] = useState([]);

    const handleToggleSave = (productId) => {
        setSavedProductIds((currentIds) => {
            if (currentIds.includes(productId)) {
                return currentIds.filter((currentId) => currentId !== productId);
            }

            return [...currentIds, productId];
        });
    };

    return (
        <>
            <section className="hero page-section" id="top" aria-labelledby="hero-title">
                <div className="hero__content">
                    <p className="eyebrow">
                        <span className="eyebrow__dot" aria-hidden="true" />
                        React foundations / 01
                    </p>
                    <h1 id="hero-title">A clear start with React.</h1>
                    <p className="hero__lead">
                        See how a few small components turn product data into a useful, interactive
                        storefront preview.
                    </p>
                    <div className="hero__actions">
                        <a className="button button--primary" href="#building-blocks">
                            Explore the foundations <FiArrowRight aria-hidden="true" />
                        </a>
                        <a className="text-link" href="#live-preview">
                            Try the live preview
                        </a>
                    </div>
                    <div className="hero__note">
                        <FiCheck aria-hidden="true" />
                        <span>One page, a few components, and data you can change.</span>
                    </div>
                </div>

                <div className="hero-visual" aria-label="React component flow illustration">
                    <div className="hero-visual__topline">
                        <span className="window-dots" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                        </span>
                        <span>from data to interface</span>
                    </div>
                    <div className="flow-card flow-card--data">
                        <span className="flow-card__label">Product data</span>
                        <strong>Field Notes</strong>
                        <span>category · price · availability</span>
                    </div>
                    <div className="flow-connector" aria-hidden="true">
                        <span />
                        <FiArrowRight />
                    </div>
                    <div className="flow-card flow-card--component">
                        <span className="flow-card__component-icon" aria-hidden="true">
                            <FiPackage />
                        </span>
                        <div>
                            <span className="flow-card__label">Reusable component</span>
                            <strong>ProductCard</strong>
                        </div>
                        <span className="flow-card__status">Rendered</span>
                    </div>
                    <div className="hero-visual__caption">
                        <span className="caption-rule" />
                        <span>props in, interface out</span>
                    </div>
                </div>
            </section>

            <section
                className="foundations-section page-section"
                id="building-blocks"
                aria-labelledby="foundations-title"
            >
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">The building blocks</p>
                        <h2 id="foundations-title">Four ideas behind the page</h2>
                    </div>
                    <p className="section-heading__summary">
                        Each idea appears in the storefront below, so the concepts connect to
                        something you can actually use.
                    </p>
                </div>

                <div className="concept-grid">
                    {conceptCards.map(({ number, icon: Icon, title, text, example }) => (
                        <article className="concept-card" key={number}>
                            <div className="concept-card__topline">
                                <span className="concept-card__icon" aria-hidden="true">
                                    <Icon />
                                </span>
                                <span className="concept-card__number">{number}</span>
                            </div>
                            <h3>{title}</h3>
                            <p>{text}</p>
                            <pre className="code-example"><code>{example}</code></pre>
                        </article>
                    ))}
                </div>

                <div className="fragment-note">
                    <span className="fragment-note__icon" aria-hidden="true">&lt;&gt;</span>
                    <p>
                        <strong>Fragments keep markup tidy.</strong> The page groups related
                        components with <code>&lt;&gt;...&lt;/&gt;</code> without adding an extra
                        element to the rendered HTML.
                    </p>
                </div>
            </section>

            <section
                className="preview-section page-section"
                id="live-preview"
                aria-labelledby="preview-title"
            >
                <div className="section-heading section-heading--preview">
                    <div>
                        <p className="eyebrow">A working example</p>
                        <h2 id="preview-title">Try the storefront preview</h2>
                    </div>
                    <p className="section-heading__summary">
                        Save an item or open its details. Watch the state change the UI.
                    </p>
                </div>

                <div className="preview-toolbar">
                    <div className="preview-toolbar__label">
                        <span className="preview-toolbar__icon" aria-hidden="true">
                            <FiPackage />
                        </span>
                        <div>
                            <strong>Small things, thoughtfully made</strong>
                            <span>Featured stationery</span>
                        </div>
                    </div>
                    <p className="saved-count" aria-live="polite">
                        <FiHeart aria-hidden="true" />
                        {savedProductIds.length === 0
                            ? "Nothing saved yet"
                            : `${savedProductIds.length} ${savedProductIds.length === 1 ? "item" : "items"} saved`}
                    </p>
                </div>

                <div className="product-grid">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            isSaved={savedProductIds.includes(product.id)}
                            onToggleSave={handleToggleSave}
                        >
                            {product.id === "field-notes" ? (
                                <span className="product-note">
                                    <FiCheck aria-hidden="true" /> Small-batch paper goods
                                </span>
                            ) : null}
                        </ProductCard>
                    ))}
                </div>

                <div className="data-flow-note">
                    <div className="data-flow-note__icon" aria-hidden="true">
                        <FiCode />
                    </div>
                    <p>
                        <strong>Follow the data:</strong> the page maps over a product array, passes
                        each item as a prop, and gives the card a save handler. The card renders the
                        result from those values.
                    </p>
                    <a href="#project-guide">
                        Find the source files <FiArrowRight aria-hidden="true" />
                    </a>
                </div>
            </section>
        </>
    );
};

export default FoundationsPage;
