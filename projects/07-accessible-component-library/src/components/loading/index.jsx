/**
 * File: index.jsx
 * Purpose: Show a small fixed spinner while a lazy route loads without changing page height.
 */
import styles from "./styles.module.css";

const Loading = () => (
    <div className={styles.overlay} role="status" aria-label="Loading page">
        <span className={styles.spinner} aria-hidden="true" />
    </div>
);

export default Loading;
