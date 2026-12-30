// index.jsx provides responsive same-page section navigation.
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import styles from "./styles.module.css";

const SiteHeader = ({ sections }) => {
    const [menuOpen, setMenuOpen] = useState(false);

    function navigateToSection(event, id) {
        event.preventDefault();
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        document
            .getElementById(id)
            ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        window.history.replaceState(null, "", `#${id}`);
        setMenuOpen(false);
    }

    return (
        <header className={styles.header}>
            <a
                className={styles.brand}
                href="#monitor"
                onClick={(event) => navigateToSection(event, "monitor")}
                aria-label="Harborlight home"
            >
                <img src="/logo.png" alt="" />
                <span>
                    <strong>Harborlight</strong>
                    <small>Effects lab</small>
                </span>
            </a>
            <button
                className={styles.menuToggle}
                type="button"
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
            >
                {menuOpen ? <FiX /> : <FiMenu />}
            </button>
            <nav
                className={`${styles.navigation} ${menuOpen ? styles.navigationOpen : ""}`}
                aria-label="Page sections"
            >
                {sections.map((section) => (
                    <a
                        key={section.id}
                        href={`#${section.id}`}
                        onClick={(event) => navigateToSection(event, section.id)}
                    >
                        {section.label}
                    </a>
                ))}
            </nav>
            <span className={styles.headerNote}>
                <span className={styles.statusDot} /> Browser systems
            </span>
        </header>
    );
};

export default SiteHeader;
