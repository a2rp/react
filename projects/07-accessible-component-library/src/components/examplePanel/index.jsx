/**
 * File: index.jsx
 * Purpose: Frame a live example and label the practical interaction area.
 */
import { TbPlayerPlay } from "react-icons/tb";
import styles from "./styles.module.css";

const ExamplePanel = ({ title = "Try the example", children }) => (
    <section className={styles.panel} aria-label={title}>
        <div className={styles.heading}>
            <span className={styles.icon} aria-hidden="true"><TbPlayerPlay /></span>
            <h2>{title}</h2>
        </div>
        <div className={styles.content}>{children}</div>
    </section>
);

export default ExamplePanel;
