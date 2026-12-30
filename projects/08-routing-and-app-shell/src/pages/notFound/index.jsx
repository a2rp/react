// index.jsx — helps visitors recover from an unknown route.
import { TbArrowLeft, TbMapOff } from "react-icons/tb";
import { NavLink } from "react-router-dom";

import styles from "./styles.module.css";

const NotFound = () => {
    return (
        <section className={styles.page}>
            <span className={styles.icon}>
                <TbMapOff aria-hidden="true" />
            </span>
            <span className={styles.eyebrow}>404 · Route not found</span>
            <h1>This route is off the map.</h1>
            <p>The address may be outdated, or the page may have moved.</p>
            <NavLink to="/" data-title="Return to overview">
                <TbArrowLeft aria-hidden="true" />
                Back to overview
            </NavLink>
        </section>
    );
};

export default NotFound;
