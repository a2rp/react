/**
 * File: index.jsx
 * Purpose: Introduce Openform and help visitors open a component category or live pattern.
 */
import { NavLink } from "react-router-dom";
import { TbArrowRight, TbSparkles } from "react-icons/tb";
import CategoryCard from "../../components/categoryCard/index.jsx";
import PageIntro from "../../components/pageIntro/index.jsx";
import PatternCard from "../../components/patternCard/index.jsx";
import { categories, patterns } from "../../data/patterns.js";
import styles from "./styles.module.css";

const Home = () => (
    <div className={styles.page}>
        <section className={styles.hero}>
            <div className={styles.heroCopy}>
                <p className={styles.eyebrow}><TbSparkles aria-hidden="true" /> REUSABLE INTERFACE PATTERNS</p>
                <h1>Good components make room for everyone.</h1>
                <p className={styles.heroDescription}>
                    Explore practical React patterns that pair reusable APIs with clear labels, useful focus, and working keyboard behavior.
                </p>
                <div className={styles.heroActions}>
                    <NavLink className={styles.primaryLink} to="/library/navigation">
                        Browse patterns <TbArrowRight aria-hidden="true" />
                    </NavLink>
                    <NavLink className={styles.secondaryLink} to="/guide">Read the project guide</NavLink>
                </div>
            </div>
            <div className={styles.heroAside}>
                <span className={styles.noteLabel}>A practical collection</span>
                <strong>7</strong>
                <span>small examples you can use, inspect, and adapt</span>
                <div className={styles.heroRule} />
                <span>Keyboard-first · Semantic HTML · React</span>
            </div>
        </section>

        <section className={styles.section} aria-labelledby="categories-heading">
            <PageIntro
                eyebrow="THE LIBRARY"
                title="Browse by purpose"
                description="Start from the kind of interface task you need to solve. Each group opens examples you can use right in the browser."
            />
            <h2 id="categories-heading" className={styles.srOnly}>Component categories</h2>
            <div className={styles.categoryGrid}>
                {categories.map((category) => <CategoryCard key={category.slug} category={category} />)}
            </div>
        </section>

        <section className={styles.section} aria-labelledby="featured-heading">
            <div className={styles.sectionHead}>
                <div>
                    <p className={styles.eyebrow}>TRY ONE NOW</p>
                    <h2 id="featured-heading">Featured examples</h2>
                </div>
                <NavLink to="/library/forms" className={styles.textLink}>
                    See all patterns <TbArrowRight aria-hidden="true" />
                </NavLink>
            </div>
            <div className={styles.patternGrid}>
                {patterns.slice(0, 3).map((pattern) => <PatternCard key={pattern.slug} pattern={pattern} />)}
            </div>
        </section>

        <section className={styles.note}>
            <span className={styles.noteMark} aria-hidden="true">A11y</span>
            <div>
                <h2>Accessibility is part of the component API.</h2>
                <p>Labels, focus rules, and state announcements belong beside the behavior they describe.</p>
            </div>
            <NavLink to="/guide">How this library works <TbArrowRight aria-hidden="true" /></NavLink>
        </section>
    </div>
);

export default Home;
