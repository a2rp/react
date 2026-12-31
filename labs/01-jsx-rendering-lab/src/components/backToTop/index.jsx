// src/components/backToTop/index.jsx - Shows an accessible floating control after a short scroll.
import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";
import styles from "./styles.module.css";

const BackToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // The button stays out of the way until the reader has moved past the opening section.
        const updateVisibility = () => setIsVisible(window.scrollY > 420);

        updateVisibility();
        window.addEventListener("scroll", updateVisibility, { passive: true });

        return () => window.removeEventListener("scroll", updateVisibility);
    }, []);

    const goToTop = () => {
        const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

        window.scrollTo({
            top: 0,
            behavior: motionPreference.matches ? "instant" : "smooth",
        });
    };

    if (!isVisible) {
        return null;
    }

    return (
        <button className={styles.button} type="button" onClick={goToTop}>
            <FiArrowUp aria-hidden="true" />
            <span>Back to top</span>
        </button>
    );
};

export default BackToTop;
