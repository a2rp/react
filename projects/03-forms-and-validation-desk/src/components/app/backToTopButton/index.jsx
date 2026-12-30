// BackToTopButton appears after a short scroll and returns visitors to the header.
import { useEffect, useState } from "react";
import { TbArrowUp } from "react-icons/tb";

import styles from "./styles.module.css";

const BackToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => setIsVisible(window.scrollY > 280);

        updateVisibility();
        window.addEventListener("scroll", updateVisibility, { passive: true });
        return () => window.removeEventListener("scroll", updateVisibility);
    }, []);

    if (!isVisible) return null;

    return (
        <button
            aria-label="Back to top"
            className={styles.button}
            data-title="Back to top"
            onClick={() =>
                window.scrollTo({
                    top: 0,
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                        .matches
                        ? "instant"
                        : "smooth",
                })
            }
            type="button"
        >
            <TbArrowUp aria-hidden="true" />
        </button>
    );
};

export default BackToTopButton;
