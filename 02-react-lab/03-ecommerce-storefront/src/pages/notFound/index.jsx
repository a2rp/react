// index.jsx - offers a useful return path when a shopper opens an unknown route.
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";
const NotFound = () => (
    <section className={styles.notFound}>
        <p>404 / NOT FOUND</p>
        <h1>
            Looks like this
            <br />
            shelf is empty.
        </h1>
        <NavLink to="/">Return to the shop</NavLink>
    </section>
);
export default NotFound;
