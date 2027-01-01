// ComponentGallery - Collects accessible controls and focused React API examples.
import { useId, useRef, useState } from "react";
import { FiArrowRight, FiCheck, FiInfo, FiX } from "react-icons/fi";
import DemoPlayer from "../demoPlayer/index.jsx";
import styles from "./styles.module.css";

const ComponentGallery = () => {
    const [checked, setChecked] = useState(true);
    const [choice, setChoice] = useState("Balanced");
    const [dialogMessage, setDialogMessage] = useState("This native dialog keeps focus inside until it closes.");
    const dialogRef = useRef(null);
    const playerRef = useRef(null);
    const nameId = useId();
    const helpId = useId();
    const rangeId = useId();
    const [level, setLevel] = useState(64);

    const openDialog = () => {
        setDialogMessage("This native dialog keeps focus inside until it closes.");
        dialogRef.current?.showModal();
    };

    const closeDialog = () => dialogRef.current?.close();

    return (
        <section id="components" className={styles.section} aria-labelledby="components-title">
            <div className={styles.heading}>
                <p className={styles.eyebrow}>SMALL COMPONENT LIBRARY</p>
                <h2 id="components-title">A few useful pieces, with their behavior in view.</h2>
                <p>Examples use native semantics, shared tokens, clear focus, and calm interaction feedback.</p>
            </div>

            <div className={styles.gallery}>
                <article className={styles.card}>
                    <div className={styles.cardHeading}>
                        <span className={styles.icon}><FiArrowRight aria-hidden="true" /></span>
                        <div><h3>Actions</h3><p>Buttons with clear priority</p></div>
                    </div>
                    <div className={styles.actions}>
                        <button type="button" className={styles.primary} onClick={() => setDialogMessage("Primary action selected.")}>Save changes</button>
                        <button type="button" className={styles.secondary} onClick={openDialog}>Open dialog</button>
                    </div>
                    <p className={styles.caption}>Use a real button for actions. Give icon-only controls an accessible name.</p>
                </article>

                <article className={styles.card}>
                    <div className={styles.cardHeading}>
                        <span className={styles.icon}><FiCheck aria-hidden="true" /></span>
                        <div><h3>Form controls</h3><p>Labels and help text stay connected</p></div>
                    </div>
                    <label className={styles.fieldLabel} htmlFor={nameId}>Workspace name</label>
                    <input className={styles.textInput} id={nameId} aria-describedby={helpId} defaultValue="Studio notes" />
                    <p className={styles.helpText} id={helpId}>This name is only shown in this local preview.</p>
                    <div className={styles.formRow}>
                        <label className={styles.check}>
                            <input type="checkbox" checked={checked} onChange={(event) => setChecked(event.target.checked)} />
                            Show helper labels
                        </label>
                        <label className={styles.selectLabel}>
                            Density
                            <select value={choice} onChange={(event) => setChoice(event.target.value)}>
                                <option>Compact</option><option>Balanced</option><option>Comfortable</option>
                            </select>
                        </label>
                    </div>
                    <label className={styles.fieldLabel} htmlFor={rangeId}>Preview intensity: {level}%</label>
                    <input id={rangeId} className={styles.range} type="range" min="20" max="100" value={level} onChange={(event) => setLevel(Number(event.target.value))} />
                    <span className={styles.srOnly} aria-live="polite">Helper labels {checked ? "shown" : "hidden"}; density {choice}.</span>
                </article>

                <article className={styles.card}>
                    <div className={styles.cardHeading}>
                        <span className={styles.icon}><FiInfo aria-hidden="true" /></span>
                        <div><h3>Status and player</h3><p>Live state and a narrow imperative API</p></div>
                    </div>
                    <DemoPlayer ref={playerRef} />
                    <div className={styles.actions}>
                        <button type="button" className={styles.secondary} onClick={() => playerRef.current?.play()}>Play by ref</button>
                        <button type="button" className={styles.secondary} onClick={() => playerRef.current?.reset()}>Reset by ref</button>
                    </div>
                    <p className={styles.caption}>The component owns its state. The parent can call only play, pause, and reset.</p>
                </article>
            </div>

            <dialog className={styles.dialog} ref={dialogRef} aria-labelledby="dialog-title" onClick={(event) => {
                if (event.target === dialogRef.current) closeDialog();
            }}>
                <div className={styles.dialogHeader}>
                    <div><p className={styles.eyebrow}>NATIVE DIALOG</p><h3 id="dialog-title">Review this change</h3></div>
                    <button type="button" className={styles.closeButton} aria-label="Close dialog" onClick={closeDialog}><FiX aria-hidden="true" /></button>
                </div>
                <p>{dialogMessage}</p>
                <div className={styles.dialogActions}>
                    <button type="button" className={styles.secondary} onClick={closeDialog}>Cancel</button>
                    <button type="button" className={styles.primary} onClick={closeDialog}>Confirm</button>
                </div>
            </dialog>
        </section>
    );
};

export default ComponentGallery;
