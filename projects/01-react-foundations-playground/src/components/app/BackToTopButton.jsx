/* BackToTopButton.jsx - Offers a small accessible shortcut on long scrolls. */
import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

const BackToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => {
            setIsVisible(window.scrollY > 420);
        };

        updateVisibility();
        window.addEventListener("scroll", updateVisibility, { passive: true });

        return () => {
            window.removeEventListener("scroll", updateVisibility);
        };
    }, []);

    const scrollToTop = () => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth",
        });
    };

    if (!isVisible) {
        return null;
    }

    return (
        <button
            className="back-to-top"
            type="button"
            aria-label="Back to top"
            data-title="Back to top"
            onClick={scrollToTop}
        >
            <FiArrowUp aria-hidden="true" />
        </button>
    );
};

export default BackToTopButton;
