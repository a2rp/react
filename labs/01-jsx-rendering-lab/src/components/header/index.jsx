// src/components/header/index.jsx - Provides the lab identity and responsive section navigation.
import { useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import styles from "./styles.module.css";

const Header = () => {
    const [menuIsOpen, setMenuIsOpen] = useState(false);

    // Closing the mobile menu after a link is chosen keeps the page content clear.
    const closeMenu = () => setMenuIsOpen(false);

    return (
        <header className={styles.header}>
            <a className={styles.brand} href="#top" onClick={closeMenu}>
                <img src="/logo.png" alt="Ashish Ranjan logo" />
                <span className={styles.brandText}>
                    <strong>React practice</strong>
                    <span>JSX rendering lab</span>
                </span>
            </a>

            <nav
                className={`${styles.navigation} ${menuIsOpen ? styles.navigationOpen : ""}`}
                aria-label="Lab sections"
                id="lab-navigation"
            >
                <a href="#studio" onClick={closeMenu}>
                    Try the example <FiArrowUpRight aria-hidden="true" />
                </a>
                <a href="#patterns" onClick={closeMenu}>
                    JSX patterns
                </a>
            </nav>

            <button
                className={styles.menuButton}
                type="button"
                aria-label={menuIsOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-controls="lab-navigation"
                aria-expanded={menuIsOpen}
                onClick={() => setMenuIsOpen((isOpen) => !isOpen)}
            >
                {menuIsOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
            </button>
        </header>
    );
};

export default Header;
