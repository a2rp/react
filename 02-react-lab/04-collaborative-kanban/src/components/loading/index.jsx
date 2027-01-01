// index.jsx - shows an out-of-flow spinner while a route module loads.
import styles from "./styles.module.css";

const Loading = () => (
    <div className={styles.loading} role="status" aria-label="Loading page" />
);

export default Loading;