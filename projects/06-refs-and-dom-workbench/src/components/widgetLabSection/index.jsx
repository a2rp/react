/**
 * File: src/components/widgetLabSection/index.jsx
 * Purpose: Let a parent component call a small widget API through a ref.
 */
import { useRef } from "react";
import { FiZap } from "react-icons/fi";
import SectionHeading from "../sectionHeading/index.jsx";
import StatusWidget from "../statusWidget/index.jsx";
import styles from "./styles.module.css";

const WidgetLabSection = () => {
    const widgetRef = useRef(null);

    return (
        <section
            aria-labelledby="widget-lab-title"
            className={styles.section}
            id="widget-lab"
        >
            <SectionHeading
                description="A parent can ask a reusable child to perform a small set of actions without taking ownership of the child's display state."
                icon={<FiZap />}
                id="widget-lab-title"
                label="03 · Expose a small API"
                title="Control a reusable widget"
            />

            <div className={styles.widgetCard}>
                <div className={styles.widgetIntro}>
                    <div>
                        <span className={styles.cardEyebrow}>Parent controls</span>
                        <h3>Call a method through the child ref</h3>
                        <p>
                            The widget exposes <code>activate()</code>, <code>reset()</code>, and
                            <code>focus()</code>. Its own state determines what the user sees.
                        </p>
                    </div>
                    <div className={styles.controls} aria-label="Widget commands">
                        <button
                            className={styles.primaryButton}
                            onClick={() => widgetRef.current?.activate()}
                            type="button"
                        >
                            Activate widget
                        </button>
                        <button
                            className={styles.secondaryButton}
                            onClick={() => widgetRef.current?.reset()}
                            type="button"
                        >
                            Reset
                        </button>
                        <button
                            className={styles.secondaryButton}
                            onClick={() => widgetRef.current?.focus()}
                            type="button"
                        >
                            Focus widget
                        </button>
                    </div>
                </div>

                <StatusWidget ref={widgetRef} />

                <div className={styles.refExplanation}>
                    <span className={styles.refToken}>useImperativeHandle</span>
                    <p>
                        Keep this API narrow. Use regular props and state for ordinary data flow;
                        expose methods only when a parent needs a specific imperative action.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default WidgetLabSection;
