/**
 * File: index.jsx
 * Purpose: List the working example patterns for the category selected in the route.
 */
import { NavLink, useParams } from "react-router-dom";
import { TbArrowLeft } from "react-icons/tb";
import NotFound from "../notFound/index.jsx";
import PageIntro from "../../components/pageIntro/index.jsx";
import PatternCard from "../../components/patternCard/index.jsx";
import { categoryBySlug, patternsForCategory } from "../../data/patterns.js";
import styles from "./styles.module.css";

const Category = () => {
    const { categorySlug } = useParams();
    const category = categoryBySlug(categorySlug);

    if (!category) {
        return <NotFound />;
    }

    const Icon = category.icon;
    const categoryPatterns = patternsForCategory(categorySlug);

    return (
        <div className={styles.page}>
            <NavLink className={styles.backLink} to="/">
                <TbArrowLeft aria-hidden="true" /> All categories
            </NavLink>
            <PageIntro
                eyebrow="COMPONENT LIBRARY"
                title={<><Icon aria-hidden="true" /> {category.label}</>}
                description={category.description}
            />
            <div className={styles.summary}>
                <strong>{categoryPatterns.length} working examples</strong>
                <span>Open a pattern to try it and read what makes it accessible.</span>
            </div>
            <div className={styles.grid}>
                {categoryPatterns.map((pattern) => <PatternCard key={pattern.slug} pattern={pattern} />)}
            </div>
        </div>
    );
};

export default Category;
