// index.jsx - displays one concise business metric.
import styles from "./styles.module.css";

const StatCard = ({ label, value, note, icon: Icon, tone = "blue" }) => (
    <article className={`${styles.card} ${styles[tone]}`}>
        <div className={styles.topline}>
            <span>{label}</span>
            <Icon aria-hidden="true" />
        </div>
        <strong>{value}</strong>
        <small>{note}</small>
    </article>
);

export default StatCard;
