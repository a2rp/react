// useBackToTop.js listens for scrolling and toggles a return-to-top control.
import { useEffect, useState } from "react";

const useBackToTop = (threshold = 420) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        function updateVisibility() {
            setVisible(window.scrollY > threshold);
        }

        updateVisibility();
        window.addEventListener("scroll", updateVisibility, { passive: true });
        return () => window.removeEventListener("scroll", updateVisibility);
    }, [threshold]);

    return visible;
};

export default useBackToTop;
