/**
 * File: index.jsx
 * Purpose: Give each route a consistent eyebrow, heading, and explanatory introduction.
 */
import styles from "./styles.module.css";

const PageIntro = ({ eyebrow, title, description, action }) => (
    <div className={styles.intro}>
        <div>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h1>{title}</h1>
            <p className={styles.description}>{description}</p>
        </div>
        {action && <div className={styles.action}>{action}</div>}
    </div>
);

export default PageIntro;
