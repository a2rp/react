/**
 * File: index.jsx
 * Purpose: Demonstrate native, uncontrolled form fields read with FormData at submission.
 */
import { useState } from "react";
import useLibrary from "../../hooks/useLibrary.js";
import styles from "./styles.module.css";

const UncontrolledFormExample = () => {
    const [confirmation, setConfirmation] = useState("");
    const { recordInteraction } = useLibrary();

    const handleSubmit = (event) => {
        event.preventDefault();
        const submittedData = new FormData(event.currentTarget);
        const requestTitle = submittedData.get("request-title");
        setConfirmation(`Request received: ${requestTitle}.`);
        recordInteraction();
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <label htmlFor="request-title">Request title</label>
            <input
                id="request-title"
                name="request-title"
                type="text"
                required
                minLength={3}
                placeholder="For example, update the welcome guide"
            />
            <label htmlFor="request-type">Request type</label>
            <select id="request-type" name="request-type" defaultValue="content">
                <option value="content">Content update</option>
                <option value="access">Access help</option>
                <option value="other">Something else</option>
            </select>
            <button type="submit">Send request</button>
            {confirmation && <p className={styles.confirmation} role="status">{confirmation}</p>}
        </form>
    );
};

export default UncontrolledFormExample;
