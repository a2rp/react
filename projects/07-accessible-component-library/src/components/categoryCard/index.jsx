/**
 * File: index.jsx
 * Purpose: Link a category summary to its pattern list route.
 */
import { NavLink } from "react-router-dom";
import { TbArrowUpRight } from "react-icons/tb";
import styles from "./styles.module.css";

const CategoryCard = ({ category }) => {
    const Icon = category.icon;

    return (
        <NavLink className={styles.card} to={`/library/${category.slug}`}>
            <span className={styles.icon} aria-hidden="true"><Icon /></span>
            <span className={styles.content}>
                <strong>{category.label}</strong>
                <span>{category.description}</span>
            </span>
            <span className={styles.count}>{category.patternCount} patterns</span>
            <TbArrowUpRight className={styles.arrow} aria-hidden="true" />
        </NavLink>
    );
};

export default CategoryCard;
