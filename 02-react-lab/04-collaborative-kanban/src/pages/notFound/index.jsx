// index.jsx - explains a missing route and gives the user a return path.
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const NotFound = () => (
    <section className={styles.page}>
        <p className={styles.code}>404 / ROUTE NOT FOUND</p>
        <h1>This board view is not here.</h1>
        <p>Check the address or return to the project board.</p>
        <NavLink to="/">Go to the board</NavLink>
    </section>
);

export default NotFound;