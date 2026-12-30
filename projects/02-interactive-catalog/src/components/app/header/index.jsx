/* index.jsx - Provides branded route navigation and an accessible mobile menu. */
import { useState } from "react";
import { FiBookmark, FiGrid, FiMap, FiMenu, FiX } from "react-icons/fi";
import { NavLink } from "react-router-dom";

import sharedStyles from "../../../styles/shared.module.css";
import styles from "./styles.module.css";

const Header = ({ savedCount }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const closeMenu = () => setIsMenuOpen(false);
    const getLinkClass = ({ isActive }) =>
        `${styles.navLink} ${isActive ? styles.isActive : ""}`;

    return (
        <header className={styles.root}>
            <div className={styles.inner}>
                <NavLink
                    aria-label="Northline Supply, open catalog"
                    className={styles.brand}
                    data-title="Northline Supply"
                    data-tooltip-position="below"
                    end
                    onClick={closeMenu}
                    to="/catalog"
                >
                    <img alt="" className={styles.logo} src="/logo.png" />
                    <span className={styles.brandCopy}>
                        <strong>Northline</strong>
                        <span>Field supply co.</span>
                    </span>
                </NavLink>

                <button
                    aria-controls="primary-navigation"
                    aria-expanded={isMenuOpen}
                    aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                    className={styles.menuToggle}
                    onClick={() => setIsMenuOpen((open) => !open)}
                    type="button"
                >
                    {isMenuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
                </button>

                <nav
                    aria-label="Main navigation"
                    className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ""}`}
                    id="primary-navigation"
                >
                    <NavLink
                        className={getLinkClass}
                        data-title="Browse the collection"
                        data-tooltip-position="below"
                        onClick={closeMenu}
                        to="/catalog"
                    >
                        <FiGrid aria-hidden="true" /> <span>Catalog</span>
                    </NavLink>
                    <NavLink
                        className={getLinkClass}
                        data-title="Open your saved items"
                        data-tooltip-position="below"
                        onClick={closeMenu}
                        to="/saved"
                    >
                        <FiBookmark aria-hidden="true" />
                        <span>Saved</span>
                        <span className={styles.count}>{savedCount}</span>
                    </NavLink>
                    <NavLink
                        className={getLinkClass}
                        data-title="Learn about this app"
                        data-tooltip-position="below"
                        onClick={closeMenu}
                        to="/project-guide"
                    >
                        <FiMap aria-hidden="true" /> <span>Project guide</span>
                    </NavLink>
                </nav>

                <span className={styles.headerNote}>
                    <span aria-hidden="true" className={sharedStyles.statusDot} /> Demo collection
                </span>
            </div>
        </header>
    );
};

export default Header;
