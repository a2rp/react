/**
 * File: src/components/focusLabSection/index.jsx
 * Purpose: Demonstrate focusing a DOM input with a ref while React state controls its preview.
 */
import { useRef, useState } from "react";
import { FiCheck, FiTarget } from "react-icons/fi";
import SectionHeading from "../sectionHeading/index.jsx";
import styles from "./styles.module.css";

const FocusLabSection = () => {
    const [title, setTitle] = useState("A calmer start to the day");
    const titleInputRef = useRef(null);

    const focusTitleInput = () => {
        titleInputRef.current?.focus();
    };

    return (
        <section
            aria-labelledby="focus-lab-title"
            className={styles.section}
            id="focus-lab"
        >
            <SectionHeading
                description="A ref can reach an existing input when the user asks to move focus. The text itself still belongs in state."
                icon={<FiTarget />}
                id="focus-lab-title"
                label="01 · Focus an element"
                title="Use a ref for focus"
            />

            <div className={styles.labGrid}>
                <div className={styles.editorCard}>
                    <div className={styles.cardTopline}>
                        <span>Draft title</span>
                        <span className={styles.liveBadge}>
                            <FiCheck aria-hidden="true" />
                            state controlled
                        </span>
                    </div>
                    <label className={styles.inputLabel} htmlFor="draft-title">
                        Note title
                    </label>
                    <input
                        autoComplete="off"
                        className={styles.titleInput}
                        id="draft-title"
                        onChange={(event) => setTitle(event.target.value)}
                        placeholder="Write a short title"
                        ref={titleInputRef}
                        value={title}
                    />
                    <div className={styles.editorActions}>
                        <button
                            className={styles.primaryButton}
                            onClick={focusTitleInput}
                            type="button"
                        >
                            <FiTarget aria-hidden="true" />
                            Focus title field
                        </button>
                        <button
                            className={styles.textButton}
                            onClick={() => setTitle("")}
                            type="button"
                        >
                            Clear text
                        </button>
                    </div>
                    <div className={styles.preview}>
                        <span>LIVE PREVIEW</span>
                        <h3>{title.trim() || "Untitled note"}</h3>
                        <p>The preview changes because the input value is React state.</p>
                    </div>
                </div>

                <aside className={styles.explanationCard}>
                    <p className={styles.cardEyebrow}>Keep each job in its place</p>
                    <h3>State renders. A ref reaches.</h3>
                    <p>
                        <code>title</code> is state because editing it should update the preview.
                        <code>titleInputRef</code> points to the actual input so the button can
                        focus it without querying the page.
                    </p>
                    <div className={styles.conceptRows}>
                        <div>
                            <span className={styles.conceptMark}>S</span>
                            <span>
                                <strong>State</strong>
                                <small>Drives text and visible UI</small>
                            </span>
                        </div>
                        <div>
                            <span className={styles.conceptMarkRef}>R</span>
                            <span>
                                <strong>Ref</strong>
                                <small>Stores the input DOM node</small>
                            </span>
                        </div>
                    </div>
                </aside>
            </div>
        </section>
    );
};

export default FocusLabSection;
