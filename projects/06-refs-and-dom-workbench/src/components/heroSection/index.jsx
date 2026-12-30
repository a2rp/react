/**
 * File: src/components/heroSection/index.jsx
 * Purpose: Introduce the workbench and point visitors to the first interactive ref example.
 */
import { FiArrowDownRight, FiArrowUpRight, FiCpu, FiMove } from "react-icons/fi";
import styles from "./styles.module.css";

const HeroSection = () => {
    return (
        <section className={styles.hero} id="top" aria-labelledby="hero-title">
            <div className={styles.heroCopy}>
                <p className={styles.eyebrow}>
                    <FiCpu aria-hidden="true" />
                    <span>React concepts · hands-on practice</span>
                </p>
                <h1 id="hero-title">
                    Reach the DOM
                    <span>with a clear reason.</span>
                </h1>
                <p className={styles.description}>
                    Practice the moments where a ref helps: focus a field, measure a panel,
                    open a file picker, control a small widget, and render a dialog with a portal.
                </p>
                <div className={styles.actions}>
                    <a className={styles.primaryAction} href="#focus-lab">
                        Start with focus
                        <FiArrowDownRight aria-hidden="true" />
                    </a>
                    <a className={styles.secondaryAction} href="#project-guide">
                        Read the project guide
                        <FiArrowUpRight aria-hidden="true" />
                    </a>
                </div>

                <div className={styles.metrics} aria-label="Workbench overview">
                    <div>
                        <strong>04</strong>
                        <span>interactive labs</span>
                    </div>
                    <div>
                        <strong>07</strong>
                        <span>React ideas in practice</span>
                    </div>
                    <div>
                        <strong>0</strong>
                        <span>files uploaded</span>
                    </div>
                </div>
            </div>

            <aside className={styles.refSketch} aria-label="A ref connecting a React component to a DOM node">
                <div className={styles.sketchTopline}>
                    <span>REF MAP</span>
                    <span>01 / 04</span>
                </div>
                <div className={styles.sketchCanvas}>
                    <div className={styles.componentBox}>
                        <span className={styles.boxIcon}>
                            <FiCpu aria-hidden="true" />
                        </span>
                        <span>
                            <strong>React component</strong>
                            <small>state → rendered UI</small>
                        </span>
                    </div>
                    <div className={styles.refConnection}>
                        <span>ref.current</span>
                        <FiMove aria-hidden="true" />
                    </div>
                    <div className={styles.nodeBox}>
                        <span className={styles.nodeDot} aria-hidden="true" />
                        <span>
                            <strong>DOM node</strong>
                            <small>focus · measure · click</small>
                        </span>
                    </div>
                    <span className={styles.sketchNote}>A small bridge for a specific job.</span>
                </div>
                <div className={styles.sketchFooter}>
                    <span>State describes the screen.</span>
                    <span>Refs reach the element.</span>
                </div>
            </aside>
        </section>
    );
};

export default HeroSection;
