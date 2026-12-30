// index.jsx — gives routes a consistent eyebrow, heading, description, and optional action.
import styles from "./styles.module.css";

const PageIntro = ({ eyebrow, title, description, action }) => {
    return (
        <div className={styles.wrapper}>
            <div>
                {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
                <h1>{title}</h1>
                {description && <p>{description}</p>}
            </div>
            {action && <div className={styles.action}>{action}</div>}
        </div>
    );
};

export default PageIntro;
