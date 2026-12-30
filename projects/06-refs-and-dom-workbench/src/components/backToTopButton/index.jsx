/**
 * File: src/components/backToTopButton/index.jsx
 * Purpose: Offer one floating control for returning to the top of the long workbench page.
 */
import { FiArrowUp } from "react-icons/fi";
import useBackToTop from "../../hooks/useBackToTop.js";
import styles from "./styles.module.css";

const BackToTopButton = () => {
    const isVisible = useBackToTop();

    if (!isVisible) {
        return null;
    }

    const returnToTop = () => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        window.scrollTo({
            behavior: reduceMotion ? "auto" : "smooth",
            top: 0,
        });
    };

    return (
        <button
            aria-label="Back to top"
            className={styles.button}
            data-title="Back to top"
            onClick={returnToTop}
            type="button"
        >
            <FiArrowUp aria-hidden="true" />
        </button>
    );
};

export default BackToTopButton;
