/**
 * File: src/components/sectionHeading/index.jsx
 * Purpose: Keep section titles, supporting copy, and concept icons aligned consistently.
 */
import styles from "./styles.module.css";

const SectionHeading = ({ description, icon, id, label, title }) => {
    return (
        <div className={styles.heading}>
            <span className={styles.icon} aria-hidden="true">
                {icon}
            </span>
            <div className={styles.copy}>
                <p className={styles.label}>{label}</p>
                <h2 id={id}>{title}</h2>
                <p className={styles.description}>{description}</p>
            </div>
        </div>
    );
};

export default SectionHeading;
