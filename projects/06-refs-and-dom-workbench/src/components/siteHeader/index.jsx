/**
 * File: src/components/siteHeader/index.jsx
 * Purpose: Render the brand and responsive same-page navigation.
 */
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import styles from "./styles.module.css";

const navigationItems = [
    { id: "focus-lab", label: "Focus" },
    { id: "measure-lab", label: "Measure" },
    { id: "widget-lab", label: "Widget" },
    { id: "portal-lab", label: "Portal" },
    { id: "project-guide", label: "Project guide" },
];

const SiteHeader = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className={styles.header}>
            <div className={styles.headerInner}>
                <a
                    className={styles.brand}
                    href="#top"
                    onClick={closeMenu}
                    aria-label="Ref Works home"
                >
                    <img src="/logo.png" alt="" width="42" height="42" />
                    <span className={styles.brandText}>
                        <strong>Ref Works</strong>
                        <span>React DOM workbench</span>
                    </span>
                </a>

                <nav
                    className={`${styles.navigation} ${menuOpen ? styles.navigationOpen : ""}`}
                    aria-label="Workbench sections"
                    id="workbench-navigation"
                >
                    {navigationItems.map((item) => (
                        <a
                            className={styles.navigationLink}
                            data-title={item.label}
                            href={`#${item.id}`}
                            key={item.id}
                            onClick={closeMenu}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <button
                    aria-controls="workbench-navigation"
                    aria-expanded={menuOpen}
                    aria-label={menuOpen ? "Close section menu" : "Open section menu"}
                    className={styles.menuButton}
                    onClick={() => setMenuOpen((isOpen) => !isOpen)}
                    type="button"
                >
                    {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
                </button>
            </div>
        </header>
    );
};

export default SiteHeader;
