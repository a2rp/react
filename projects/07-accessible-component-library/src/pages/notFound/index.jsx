/**
 * File: index.jsx
 * Purpose: Explain that a requested library route was not found and offer a safe return.
 */
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const NotFound = () => (
    <section className={styles.page}>
        <p className={styles.code}>404 · ROUTE NOT FOUND</p>
        <h1>That pattern is not in the library.</h1>
        <p>Try a category or return to the overview to browse the available examples.</p>
        <NavLink to="/">Back to the overview</NavLink>
    </section>
);

export default NotFound;
