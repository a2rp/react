// index.jsx — shows one floating, accessible control after the page has been scrolled.
import { useEffect, useState } from "react";
import { TbArrowUp } from "react-icons/tb";

import { config } from "../../config.js";
import styles from "./styles.module.css";

const GoTop = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => {
            setVisible(window.scrollY > config.settings.goTopThreshold);
        };

        updateVisibility();
        window.addEventListener("scroll", updateVisibility, { passive: true });

        return () => window.removeEventListener("scroll", updateVisibility);
    }, []);

    if (!visible) return null;

    const scrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth";

    return (
        <button
            className={styles.button}
            type="button"
            aria-label="Back to top"
            data-title="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: scrollBehavior })}
        >
            <TbArrowUp aria-hidden="true" />
        </button>
    );
};

export default GoTop;
