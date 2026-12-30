/**
 * File: index.jsx
 * Purpose: Show a labeled, controlled text field and a preview derived from its state.
 */
import { useId, useState } from "react";
import useLibrary from "../../hooks/useLibrary.js";
import styles from "./styles.module.css";

const ControlledFieldExample = () => {
    const [name, setName] = useState("Sam Rivera");
    const inputId = useId();
    const hintId = `${inputId}-hint`;
    const { recordInteraction } = useLibrary();

    const updateName = (event) => {
        setName(event.target.value);
        recordInteraction();
    };

    return (
        <div className={styles.example}>
            <div className={styles.field}>
                <label htmlFor={inputId}>Display name</label>
                <input
                    id={inputId}
                    type="text"
                    value={name}
                    aria-describedby={hintId}
                    onChange={updateName}
                />
                <span id={hintId}>This name appears in the sample workspace.</span>
            </div>
            <div className={styles.preview}>
                <span>Live preview</span>
                <strong>{name.trim() || "Your name"}</strong>
            </div>
        </div>
    );
};

export default ControlledFieldExample;
