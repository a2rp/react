/* index.jsx - Offers a keyboard-accessible button to return to the page top. */
import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

import styles from "./styles.module.css";

const BackToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => {
            const scrollPosition = document.scrollingElement?.scrollTop ?? window.scrollY;
            setIsVisible(scrollPosition > 100);
        };

        updateVisibility();
        window.addEventListener("scroll", updateVisibility, { passive: true });
        document.addEventListener("scroll", updateVisibility, { passive: true, capture: true });

        return () => {
            window.removeEventListener("scroll", updateVisibility);
            document.removeEventListener("scroll", updateVisibility, true);
        };
    }, []);

    if (!isVisible) return null;

    return (
        <button
            aria-label="Scroll to top"
            className={styles.root}
            data-title="Back to top"
            onClick={() => {
                const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "auto"
                    : "smooth";
                window.scrollTo({ top: 0, behavior });
            }}
            type="button"
        >
            <FiArrowUp aria-hidden="true" />
        </button>
    );
};

export default BackToTopButton;
