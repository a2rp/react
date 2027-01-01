// loading.js - Shows an out-of-flow spinner while a route's server content loads.
import styles from "./loading.module.css";

export default function Loading() {
    return <div className={styles.overlay} role="status" aria-label="Loading page"><span className={styles.spinner} /></div>;
}
