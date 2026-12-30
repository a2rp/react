/**
 * File: src/components/projectGuideSection/index.jsx
 * Purpose: Explain the app's purpose, demo limits, workflows, and React APIs in beginner-friendly terms.
 */
import { FiBookOpen } from "react-icons/fi";
import SectionHeading from "../sectionHeading/index.jsx";
import styles from "./styles.module.css";

const conceptItems = [
    {
        name: "useRef and DOM refs",
        detail:
            "The focus lab stores its input node in titleInputRef. The file picker uses fileInputRef to call the browser's click method.",
        file: "src/components/focusLabSection/index.jsx",
    },
    {
        name: "Callback refs and measurement",
        detail:
            "The panel callback ref stores the measured element. ResizeObserver reads its size, and React state displays the latest dimensions.",
        file: "src/components/panelMeasurementCard/index.jsx",
    },
    {
        name: "Refs versus state",
        detail:
            "The draft title and selected-file summary use state because they change visible UI. Refs keep DOM nodes and do not trigger a render by themselves.",
        file: "src/components/focusLabSection/index.jsx",
    },
    {
        name: "Passing refs and useImperativeHandle",
        detail:
            "The widget accepts a ref and exposes only activate, reset, and focus. The widget still owns its active state and renders from that state.",
        file: "src/components/statusWidget/index.jsx",
    },
    {
        name: "createPortal and focus return",
        detail:
            "The dialog renders into #portal-root, handles Escape and backdrop closing, keeps keyboard focus within its two actions, and returns focus to its opener.",
        file: "src/components/portalLabSection/index.jsx",
    },
];

const ProjectGuideSection = () => {
    return (
        <section
            aria-labelledby="project-guide-title"
            className={styles.section}
            id="project-guide"
        >
            <SectionHeading
                description="Understand what this workbench is for, how each example behaves, and where the important code lives."
                icon={<FiBookOpen />}
                id="project-guide-title"
                label="Project guide"
                title="A small bridge between React and the browser"
            />

            <div className={styles.guideLayout}>
                <article className={styles.overviewCard}>
                    <span className={styles.guideEyebrow}>Why this app exists</span>
                    <h3>Use imperative access only when the interaction calls for it.</h3>
                    <p>
                        This workbench is for React learners who want to understand how a
                        component can reach a real DOM element without moving ordinary interface
                        state out of React. It solves a common learning gap: knowing when to use a
                        ref, what a ref can safely do, and how it differs from state.
                    </p>
                    <p>
                        Each small lab shows one browser-facing task: move focus, measure an
                        element, open a native file picker, call a narrow child-widget API, or
                        render a dialog through a portal. The examples keep their visible output
                        declarative and their imperative code close to the interaction that needs it.
                    </p>
                    <div className={styles.demoLimit}>
                        <span className={styles.limitMark} aria-hidden="true">i</span>
                        <p>
                            <strong>Demo limits:</strong> this is a frontend learning example.
                            Selected files are not uploaded, and all sample state resets when the
                            page refreshes.
                        </p>
                    </div>
                </article>

                <article className={styles.workflowCard}>
                    <span className={styles.guideEyebrow}>How to explore</span>
                    <h3>Follow the browser interaction</h3>
                    <ol className={styles.workflowList}>
                        <li>
                            <span>01</span>
                            <p>Start with the focused input and compare the ref with the state value.</p>
                        </li>
                        <li>
                            <span>02</span>
                            <p>Change the measured panel spacing and inspect its updated dimensions.</p>
                        </li>
                        <li>
                            <span>03</span>
                            <p>Choose a local file to see its metadata without sending it anywhere.</p>
                        </li>
                        <li>
                            <span>04</span>
                            <p>Use the parent controls to call the widget's small imperative API.</p>
                        </li>
                        <li>
                            <span>05</span>
                            <p>Open the portal dialog and try its keyboard and backdrop controls.</p>
                        </li>
                    </ol>
                </article>
            </div>

            <div className={styles.conceptsCard}>
                <div className={styles.conceptsIntro}>
                    <div>
                        <span className={styles.guideEyebrow}>Technology map</span>
                        <h3>React pieces used in the workbench</h3>
                    </div>
                    <span className={styles.reactVersion}>React 19</span>
                </div>
                <div className={styles.conceptList}>
                    {conceptItems.map((item) => (
                        <article className={styles.conceptItem} key={item.name}>
                            <span className={styles.conceptDot} aria-hidden="true" />
                            <div>
                                <h4>{item.name}</h4>
                                <p>{item.detail}</p>
                                <code>{item.file}</code>
                            </div>
                        </article>
                    ))}
                </div>
                <p className={styles.guideFootnote}>
                    The app uses one page with same-page section links. It does not use React Router,
                    a backend, or persistent storage.
                </p>
            </div>
        </section>
    );
};

export default ProjectGuideSection;
