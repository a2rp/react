// ProjectGuide - Explains the app's audience, real workflows, React concepts, and limits.
import styles from "./styles.module.css";

const coverage = [
    ["Stack and build", "React 19, JavaScript, Vite, CSS Modules, React Icons, ESLint, Vitest, Testing Library", "package.json, vite.config.js, eslint.config.js"],
    ["Markdown workflow", "Edit source, preview GFM, load a generated long document, and copy text", "src/components/markdownLab/index.jsx, src/components/markdownPreview/index.jsx, src/data/largeDocument.js"],
    ["Safe rendering", "Markdown is parsed with react-markdown, remark-gfm, and rehype-sanitize. Raw HTML is not enabled.", "src/components/markdownPreview/index.jsx"],
    ["Scheduling and profiling", "useDeferredValue separates typing from preview work, useTransition marks sample loading as non-urgent, and Profiler records render timings.", "src/components/markdownLab/index.jsx"],
    ["Manual memoization", "A toggle compares an ordinary word tally with a useMemo result. The React Compiler is discussed but is not enabled in this project.", "src/components/markdownLab/index.jsx"],
    ["Accessible relationships", "useId makes label and help IDs unique. Native controls expose their names, states, and values.", "src/components/markdownLab/index.jsx, src/components/componentGallery/index.jsx, src/components/measuredPopover/index.jsx"],
    ["Browser subscriptions", "useSyncExternalStore subscribes to online/offline and reduced-motion changes. Both subscriptions remove listeners on cleanup and include a server snapshot.", "src/hooks/useOnlineStatus.js, src/hooks/useReducedMotion.js"],
    ["Layout and imperative refs", "useLayoutEffect measures a help trigger before paint. useImperativeHandle exposes only play, pause, and reset methods on the demo player.", "src/components/measuredPopover/index.jsx, src/components/demoPlayer/index.jsx"],
    ["Effect event", "useEffectEvent reads current visibility information from a document visibility listener without resubscribing the effect.", "src/pages/home/index.jsx"],
    ["Library author note", "useInsertionEffect is explained as a low-level CSS-in-JS/library hook and is intentionally not used for ordinary UI behavior.", "src/pages/home/index.jsx"],
    ["Responsive and accessible UI", "Keyboard focus, semantic links and controls, a native modal dialog, reduced-motion support, responsive editor columns, and local horizontal table scrolling.", "src/index.css, src/theme.css, src/components and src/pages CSS Modules"],
    ["State and privacy", "Editor, theme, gallery, and player state stay in memory and reset on refresh. No user document is uploaded or persisted.", "src/pages/home/index.jsx, src/components/markdownLab/index.jsx, src/components/componentGallery/index.jsx"],
];

const ProjectGuide = () => (
    <section className={styles.guide} id="guide" aria-labelledby="guide-title">
        <p className={styles.eyebrow}>PROJECT GUIDE</p>
        <h2 id="guide-title">What this workbench teaches, and how it works.</h2>
        <p className={styles.intro}>
            Workbench is a local, browser-only design system and Markdown playground for React learners and interface builders.
            It addresses two related needs: reusable accessible controls and a way to study how a large preview responds while someone types.
            The gallery shows component behavior, and the editor makes rendering choices visible beside real content.
        </p>
        <div className={styles.guideNote}>
            <strong>Demo limits</strong>
            <p>
                This is not a shared document service. It has no account, backend, network storage, or persistence. Markdown remains in memory.
                The large document is generated locally, and Profiler timings vary by browser and device. React Compiler optimization is described,
                not enabled. Experimental Activity and ViewTransition APIs are not part of the shipped workflow.
            </p>
        </div>
        <div className={styles.coverage}>
            <h3>Coverage map</h3>
            <div className={styles.tableScroll}>
                <table>
                    <thead><tr><th scope="col">Area</th><th scope="col">What it covers</th><th scope="col">Source</th></tr></thead>
                    <tbody>
                        {coverage.map(([area, details, source]) => (
                            <tr key={area}><th scope="row">{area}</th><td>{details}</td><td><code>{source}</code></td></tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
        <details className={styles.libraryNote}>
            <summary>Why useInsertionEffect is only documented here</summary>
            <p>
                <code>useInsertionEffect</code> runs very early in React's update lifecycle for library work such as inserting generated styles.
                It is not a general replacement for <code>useEffect</code> or <code>useLayoutEffect</code>, so this app explains it without using it.
            </p>
        </details>
    </section>
);

export default ProjectGuide;
