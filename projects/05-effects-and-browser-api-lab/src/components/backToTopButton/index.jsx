// index.jsx returns the visitor to the top after a long page scroll.
import styles from "./styles.module.css";

const BackToTopButton = ({ visible }) => {
    if (!visible) {
        return null;
    }

    function scrollToTop() {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }

    return (
        <button
            className={styles.topButton}
            type="button"
            aria-label="Back to top"
            onClick={scrollToTop}
        >
            ↑
        </button>
    );
};

export default BackToTopButton;
