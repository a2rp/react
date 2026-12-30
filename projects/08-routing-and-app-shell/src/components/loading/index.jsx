// index.jsx — shows a spinner-only, out-of-flow fallback while a lazy route loads.
import styles from "./styles.module.css";

const Loading = () => {
    return (
        <div className={styles.overlay} role="status" aria-label="Loading view">
            <span className={styles.spinner} aria-hidden="true" />
        </div>
    );
};

export default Loading;
