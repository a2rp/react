/**
 * File: index.jsx
 * Purpose: Present a reusable pattern summary and link to its working example.
 */
import { NavLink } from "react-router-dom";
import { TbArrowUpRight } from "react-icons/tb";
import styles from "./styles.module.css";

const PatternCard = ({ pattern }) => (
    <article className={styles.card}>
        <div className={styles.topLine}>
            <span>{pattern.kind}</span>
            <span className={styles.badge}>Example</span>
        </div>
        <h2>{pattern.name}</h2>
        <p>{pattern.summary}</p>
        <div className={styles.bottomLine}>
            <span>{pattern.concepts.length} concepts</span>
            <NavLink to={`/patterns/${pattern.slug}`}>
                Open example <TbArrowUpRight aria-hidden="true" />
            </NavLink>
        </div>
    </article>
);

export default PatternCard;
