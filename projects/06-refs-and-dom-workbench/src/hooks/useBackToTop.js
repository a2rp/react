/**
 * File: src/hooks/useBackToTop.js
 * Purpose: Track when the shared back-to-top control should appear.
 */
import { useEffect, useState } from "react";

const useBackToTop = (threshold = 420) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => {
            setIsVisible(window.scrollY > threshold);
        };

        updateVisibility();
        window.addEventListener("scroll", updateVisibility, { passive: true });

        return () => window.removeEventListener("scroll", updateVisibility);
    }, [threshold]);

    return isVisible;
};

export default useBackToTop;
