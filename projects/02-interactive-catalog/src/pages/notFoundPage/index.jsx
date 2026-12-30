/* index.jsx - Helps visitors return to the catalog from an unknown route. */
import { FiArrowLeft } from "react-icons/fi";
import { NavLink } from "react-router-dom";

import sharedStyles from "../../styles/shared.module.css";
import styles from "./styles.module.css";

const NotFoundPage = () => (
    <section className={`${sharedStyles.pageShell} ${sharedStyles.emptyState} ${styles.root}`}>
        <p className={`${sharedStyles.eyebrow} ${styles.eyebrow}`}>404 · TRAIL NOT FOUND</p>
        <h1>This path does not lead to the collection.</h1>
        <p>Try the catalog to get your bearings again.</p>
        <NavLink className={`${sharedStyles.button} ${sharedStyles.buttonDark}`} to="/catalog">
            <FiArrowLeft aria-hidden="true" /> Back to catalog
        </NavLink>
    </section>
);

export default NotFoundPage;
