/* index.jsx - Shows a small out-of-flow indicator while a route loads. */
import styles from "./styles.module.css";

const RouteLoading = () => (
    <div aria-label="Loading" className={styles.root} role="status">
        <span aria-hidden="true" className={styles.spinner} />
    </div>
);

export default RouteLoading;
