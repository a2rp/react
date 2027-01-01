// notFound/index.jsx - gives an unknown path a clear way back to the dashboard.
import { FiArrowLeft } from "react-icons/fi";
import styles from "./styles.module.css";

export const NotFound = () => (
    <main className={styles.notFound}>
        <span>404</span>
        <h1>This page is not in the forecast.</h1>
        <p>Current has one dashboard page. Return to the weather and currency overview.</p>
        <a href="/" aria-label="Return to the Current dashboard"><FiArrowLeft aria-hidden="true" /> Back to dashboard</a>
    </main>
);

export default NotFound;
