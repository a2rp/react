/**
 * File: index.jsx
 * Purpose: Offer a shared floating control after the visitor has scrolled down.
 */
import { useEffect, useState } from "react";
import { TbArrowUp } from "react-icons/tb";
import styles from "./styles.module.css";

const BackToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => setIsVisible(window.scrollY > 360);
        updateVisibility();
        window.addEventListener("scroll", updateVisibility, { passive: true });
        return () => window.removeEventListener("scroll", updateVisibility);
    }, []);

    if (!isVisible) {
        return null;
    }

    return (
        <button
            type="button"
            className={styles.button}
            aria-label="Back to top"
            data-title="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
            <TbArrowUp aria-hidden="true" />
        </button>
    );
};

export default BackToTopButton;
