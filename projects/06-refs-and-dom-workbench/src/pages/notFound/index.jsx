/**
 * File: src/pages/notFound/index.jsx
 * Purpose: Show a lightweight fallback when the single-page app is opened at an unknown path.
 */
import { FiArrowLeft, FiCompass } from "react-icons/fi";
import styles from "./styles.module.css";

const NotFound = () => {
    return (
        <main className={styles.page}>
            <div className={styles.card}>
                <a className={styles.brand} href="/" aria-label="Return to Ref Works home">
                    <img src="/logo.png" alt="" width="42" height="42" />
                    <span>Ref Works</span>
                </a>
                <span className={styles.icon}>
                    <FiCompass aria-hidden="true" />
                </span>
                <p className={styles.eyebrow}>404 · Path not found</p>
                <h1>This workbench has one route.</h1>
                <p className={styles.description}>
                    The interactive examples live on the home page. Return there to continue.
                </p>
                <a className={styles.homeLink} href="/">
                    <FiArrowLeft aria-hidden="true" />
                    Back to the workbench
                </a>
            </div>
        </main>
    );
};

export default NotFound;
