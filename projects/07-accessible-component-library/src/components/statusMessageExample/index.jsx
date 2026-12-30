/**
 * File: index.jsx
 * Purpose: Demonstrate a polite status region that reports and clears an action result.
 */
import { useState } from "react";
import { TbCheck } from "react-icons/tb";
import useLibrary from "../../hooks/useLibrary.js";
import styles from "./styles.module.css";

const StatusMessageExample = () => {
    const [message, setMessage] = useState("Your changes are ready to review.");
    const { recordInteraction } = useLibrary();

    const saveChanges = () => {
        setMessage("Changes saved. Your review is up to date.");
        recordInteraction();
    };

    const clearMessage = () => {
        setMessage("");
        recordInteraction();
    };

    return (
        <div className={styles.example}>
            <div className={styles.actions}>
                <button type="button" onClick={saveChanges}><TbCheck aria-hidden="true" /> Save changes</button>
                <button type="button" className={styles.quietButton} onClick={clearMessage}>Clear message</button>
            </div>
            <div className={styles.status} role="status" aria-live="polite" aria-atomic="true">
                {message && <><TbCheck aria-hidden="true" /><span>{message}</span></>}
            </div>
        </div>
    );
};

export default StatusMessageExample;
