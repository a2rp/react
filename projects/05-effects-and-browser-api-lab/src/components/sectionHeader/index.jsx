// index.jsx renders the shared eyebrow, title, and optional section hint.
import styles from "./styles.module.css";

const SectionHeader = ({ eyebrow, title, hint }) => (
    <div className={styles.sectionHeading}>
        <div>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h2>{title}</h2>
        </div>
        {hint && <span className={styles.sectionHint}>{hint}</span>}
    </div>
);

export default SectionHeader;
