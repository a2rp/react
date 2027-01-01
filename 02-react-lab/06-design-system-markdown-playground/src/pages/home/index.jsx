// Home page - Composes the editor, accessible component gallery, and project guide.
import { useEffect, useEffectEvent, useState } from "react";
import { FiArrowUpRight, FiLayers, FiMousePointer, FiType } from "react-icons/fi";
import ComponentGallery from "../../components/componentGallery/index.jsx";
import Footer from "../../components/footer/index.jsx";
import Header from "../../components/header/index.jsx";
import MarkdownLab from "../../components/markdownLab/index.jsx";
import ProjectGuide from "../../components/projectGuide/index.jsx";
import StatusRow from "../../components/statusRow/index.jsx";
import useReducedMotion from "../../hooks/useReducedMotion.js";
import styles from "./styles.module.css";

const Home = () => {
    const [theme, setTheme] = useState(() =>
        window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
    );
    const [visibility, setVisibility] = useState(() => document.visibilityState);
    const [showTop, setShowTop] = useState(false);
    const systemReducedMotion = useReducedMotion();
    const [motionOverride, setMotionOverride] = useState(null);
    const reducedMotion = motionOverride ?? systemReducedMotion;

    // The event callback sees current visibility state without rebuilding its subscription.
    const reportVisibility = useEffectEvent(() => setVisibility(document.visibilityState));

    useEffect(() => {
        const handleVisibilityChange = () => reportVisibility();
        document.addEventListener("visibilitychange", handleVisibilityChange);
        return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
    }, []);

    useEffect(() => {
        const handleScroll = () => setShowTop(window.scrollY > 520);
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleTheme = () => setTheme((current) => current === "dark" ? "light" : "dark");

    return (
        <div className={styles.app} data-theme={theme} data-reduced-motion={reducedMotion} id="top">
            <Header theme={theme} onToggleTheme={toggleTheme} />
            <main className={styles.main}>
                <section className={styles.hero} aria-labelledby="hero-title">
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>06 / DESIGN SYSTEM + MARKDOWN</p>
                        <h1 id="hero-title">A thoughtful system for words and interfaces.</h1>
                        <p className={styles.lead}>
                            Tune accessible components, edit a Markdown document, and see how React keeps a busy preview responsive.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryLink} href="#playground">Open playground <FiArrowUpRight aria-hidden="true" /></a>
                            <a className={styles.textLink} href="#components">Explore components</a>
                        </div>
                    </div>
                    <div className={styles.heroVisual} aria-label="Workbench overview">
                        <div className={styles.visualTop}>
                            <span><FiLayers aria-hidden="true" /> Studio notes</span>
                            <span className={styles.live}>● Ready</span>
                        </div>
                        <div className={styles.visualEditor}>
                            <div className={styles.visualLines} aria-hidden="true"><i /><i /><i /><i /><i /></div>
                            <div className={styles.visualPreview}>
                                <FiType aria-hidden="true" />
                                <strong>Clear content</strong>
                                <span>Accessible by design</span>
                                <div className={styles.visualButton}><FiMousePointer aria-hidden="true" /> Small details matter</div>
                            </div>
                        </div>
                        <span className={styles.visualCaption}>A small system with its behavior in view.</span>
                    </div>
                    <div className={styles.heroStatus}>
                        <StatusRow />
                        <div className={styles.statusControls}>
                            <span className={styles.visibility}>Tab {visibility}</span>
                            <button
                                className={styles.motionButton}
                                type="button"
                                aria-pressed={reducedMotion}
                                onClick={() => setMotionOverride(!reducedMotion)}
                            >
                                Reduced motion {reducedMotion ? "on" : "off"}
                            </button>
                        </div>
                    </div>
                </section>

                <div className={styles.content}>
                    <MarkdownLab />
                    <ComponentGallery />
                    <ProjectGuide />
                </div>
            </main>
            <Footer />
            {showTop && (
                <button
                    className={styles.backToTop}
                    type="button"
                    aria-label="Back to top"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                    <FiArrowUpRight aria-hidden="true" />
                </button>
            )}
        </div>
    );
};

export default Home;
