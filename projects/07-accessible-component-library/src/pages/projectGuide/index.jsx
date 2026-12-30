/**
 * File: index.jsx
 * Purpose: Explain the Openform product, its workflows, accessibility choices, and source map.
 */
import { NavLink } from "react-router-dom";
import { TbArrowUpRight, TbBook2, TbKeyboard, TbPuzzle } from "react-icons/tb";
import PageIntro from "../../components/pageIntro/index.jsx";
import styles from "./styles.module.css";

const guideSections = [
    {
        title: "Reusable components and composition",
        icon: TbPuzzle,
        description: "CategoryCard, PatternCard, PageIntro, and ExamplePanel receive data or children. A card stays reusable while each page composes the specific content it needs.",
        files: ["src/components/categoryCard/index.jsx", "src/components/patternCard/index.jsx", "src/components/examplePanel/index.jsx"],
    },
    {
        title: "Controlled and uncontrolled APIs",
        icon: TbBook2,
        description: "The controlled field reads its value from React state and updates on each change. The request form lets native inputs own their current values and reads them once with FormData when submitted.",
        files: ["src/components/controlledFieldExample/index.jsx", "src/components/uncontrolledFormExample/index.jsx"],
    },
    {
        title: "Context and a custom hook",
        icon: TbPuzzle,
        description: "LibraryProvider shares a small in-memory interaction count with the header and examples. useLibrary keeps context access in one checked, readable hook. useEscapeKey packages the Escape-key listener and cleanup for open layers.",
        files: ["src/context/LibraryContext.jsx", "src/hooks/useEscapeKey.js"],
    },
    {
        title: "Refs and keyboard interaction",
        icon: TbKeyboard,
        description: "KeyboardTabsExample stores tab elements in refs so arrow keys can move focus. The portal dialog uses refs to place focus, return it to its trigger, and keep Tab navigation inside the open dialog.",
        files: ["src/components/keyboardTabsExample/index.jsx", "src/components/confirmationDialogExample/index.jsx"],
    },
    {
        title: "Portals and route composition",
        icon: TbPuzzle,
        description: "createPortal puts the dialog beside the document body while React still owns its events and state. React Router separates the category, detail, guide, and fallback workflows. A keyed Suspense boundary resets its spinner on route changes.",
        files: ["src/components/confirmationDialogExample/index.jsx", "src/AppRoutes.jsx", "src/config.js", "src/main.jsx"],
    },
];

const ProjectGuide = () => (
    <div className={styles.page}>
        <PageIntro
            eyebrow="PROJECT GUIDE"
            title="How Openform works"
            description="Openform is a small component reference for React developers who want reusable interface patterns with accessible names, focus, and keyboard behavior built into the example."
        />

        <section className={styles.summary}>
            <h2>What this project is for</h2>
            <p>
                Teams often repeat the same menus, fields, status messages, dialogs, and tables. Openform gives a learner or interface builder a working starting point for those common jobs and shows where the React behavior belongs. It is a browser-only learning demo: changes stay in memory, there is no account or server, and refresh resets the interaction count and sample data.
            </p>
        </section>

        <section className={styles.workflow} aria-labelledby="workflow-title">
            <div>
                <p className={styles.eyebrow}>A SHORT WORKFLOW</p>
                <h2 id="workflow-title">Browse, try, understand, adapt.</h2>
            </div>
            <ol>
                <li><strong>Browse a purpose.</strong><span>Choose navigation, forms, feedback, overlays, or data display.</span></li>
                <li><strong>Try a working pattern.</strong><span>Use its controls and keyboard instructions in the example view.</span></li>
                <li><strong>Read the implementation notes.</strong><span>See the concept names and the source files that contain them.</span></li>
            </ol>
        </section>

        <section className={styles.technology} aria-labelledby="technology-title">
            <p className={styles.eyebrow}>TECHNOLOGY MAP</p>
            <h2 id="technology-title">What the app uses and why</h2>
            <div className={styles.guideList}>
                {guideSections.map(({ title, icon: Icon, description, files }) => (
                    <article className={styles.guideItem} key={title}>
                        <span className={styles.guideIcon} aria-hidden="true"><Icon /></span>
                        <div>
                            <h3>{title}</h3>
                            <p>{description}</p>
                            <div className={styles.fileList}>
                                {files.map((file) => <code key={file}>{file}</code>)}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>

        <section className={styles.routes} aria-labelledby="routes-title">
            <p className={styles.eyebrow}>ROUTE MAP</p>
            <h2 id="routes-title">Find a workflow</h2>
            <div className={styles.routeGrid}>
                <NavLink to="/" className={styles.routeCard}><strong>Overview</strong><code>/</code><TbArrowUpRight aria-hidden="true" /></NavLink>
                <NavLink to="/library/navigation" className={styles.routeCard}><strong>Category list</strong><code>/library/:categorySlug</code><TbArrowUpRight aria-hidden="true" /></NavLink>
                <NavLink to="/patterns/confirmation-dialog" className={styles.routeCard}><strong>Pattern example</strong><code>/patterns/:patternSlug</code><TbArrowUpRight aria-hidden="true" /></NavLink>
                <NavLink to="/guide" className={styles.routeCard}><strong>Project guide</strong><code>/guide</code><TbArrowUpRight aria-hidden="true" /></NavLink>
            </div>
        </section>
    </div>
);

export default ProjectGuide;
