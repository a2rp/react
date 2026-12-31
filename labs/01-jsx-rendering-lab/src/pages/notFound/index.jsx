// src/pages/notFound/index.jsx - Gives unknown paths a clear way back to the one-page lab.
import styles from "./styles.module.css";

const NotFound = () => {
    return (
        <main className={styles.page}>
            <p className={styles.eyebrow}>React concept lab</p>
            <h1>This page is not part of the lab.</h1>
            <p>JSX Rendering Lab is a single-page example. Return to the demo to continue.</p>
            <a href="/">Return to the lab</a>
        </main>
    );
};

export default NotFound;
