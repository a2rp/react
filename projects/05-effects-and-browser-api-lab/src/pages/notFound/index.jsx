// index.jsx explains that a requested path is unavailable and links back to the home page.
import styles from "./styles.module.css";

const NotFound = () => (
    <main className={styles.page}>
        <a className={styles.brand} href="/" aria-label="Harborlight home">
            <img src="/logo.png" alt="" />
            <span>
                <strong>Harborlight</strong>
                <small>Effects lab</small>
            </span>
        </a>

        <section className={styles.message} aria-labelledby="not-found-title">
            <p className={styles.code}>404</p>
            <h1 id="not-found-title">This page is not in the lab.</h1>
            <p className={styles.description}>
                The address may be incorrect, or this page may have moved. Return to the browser
                effects workspace to continue exploring.
            </p>
            <a className={styles.homeLink} href="/">
                Return to Harborlight
                <span aria-hidden="true">→</span>
            </a>
        </section>

        <p className={styles.note}>A small detour from your browser experiments.</p>
    </main>
);

export default NotFound;
