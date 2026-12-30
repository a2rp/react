// index.jsx — displays a friendly React Router error and a link back into Waypoint.
import { TbAlertTriangle, TbArrowLeft } from "react-icons/tb";
import { isRouteErrorResponse, NavLink, useRouteError } from "react-router-dom";

import styles from "./styles.module.css";

const RouteError = () => {
    const error = useRouteError();
    const message = isRouteErrorResponse(error)
        ? error.status === 404
            ? "That workspace is not available."
            : error.statusText
        : "This view could not be opened.";

    return (
        <section className={styles.page} role="alert">
            <span className={styles.icon}>
                <TbAlertTriangle aria-hidden="true" />
            </span>
            <span className={styles.eyebrow}>Route error</span>
            <h1>{message}</h1>
            <p>Return to the community overview and choose another route.</p>
            <NavLink to="/" data-title="Return to overview">
                <TbArrowLeft aria-hidden="true" />
                Back to overview
            </NavLink>
        </section>
    );
};

export default RouteError;
