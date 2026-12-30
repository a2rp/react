/**
 * File: index.jsx
 * Purpose: Provide desktop and mobile navigation for the component library.
 */
import { useCallback, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { TbChevronDown, TbMenu2, TbX } from "react-icons/tb";
import { categories } from "../../data/patterns.js";
import useLibrary from "../../hooks/useLibrary.js";
import useEscapeKey from "../../hooks/useEscapeKey.js";
import styles from "./styles.module.css";

const SiteHeader = () => {
    const { pathname } = useLocation();
    const [menuPath, setMenuPath] = useState("");
    const menuIsOpen = menuPath === pathname;
    const { interactionCount } = useLibrary();

    const closeMenu = useCallback(() => setMenuPath(""), []);

    useEscapeKey(menuIsOpen, closeMenu);

    const navigationLinks = [
        { to: "/", label: "Overview", end: true },
        { to: "/library/navigation", label: "Library" },
        { to: "/guide", label: "Project guide" },
    ];

    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <NavLink to="/" className={styles.brand} aria-label="Openform overview">
                    <img src="/logo.png" alt="" />
                    <span className={styles.brandCopy}>
                        <strong>Openform</strong>
                        <small>Accessible patterns</small>
                    </span>
                </NavLink>

                <nav className={styles.desktopNav} aria-label="Main navigation">
                    {navigationLinks.map(({ to, label, end }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={end}
                            className={({ isActive }) =>
                                `${styles.navLink} ${isActive ? styles.activeLink : ""}`
                            }
                            data-title={label}
                        >
                            {label}
                        </NavLink>
                    ))}
                </nav>

                <div className={styles.headerMeta}>
                    <span className={styles.activity}>
                        <span aria-hidden="true" />
                        {interactionCount} interactions
                    </span>
                    <button
                        type="button"
                        className={styles.menuButton}
                        aria-expanded={menuIsOpen}
                        aria-controls="mobile-library-menu"
                        aria-label={menuIsOpen ? "Close navigation menu" : "Open navigation menu"}
                        onClick={() => setMenuPath(menuIsOpen ? "" : pathname)}
                    >
                        {menuIsOpen ? <TbX /> : <TbMenu2 />}
                        <TbChevronDown className={menuIsOpen ? styles.chevronOpen : ""} />
                    </button>
                </div>
            </div>

            {menuIsOpen && (
                <nav id="mobile-library-menu" className={styles.mobileMenu} aria-label="Mobile navigation">
                    {navigationLinks.map(({ to, label, end }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={end}
                            className={({ isActive }) =>
                                `${styles.mobileLink} ${isActive ? styles.activeLink : ""}`
                            }
                            onClick={closeMenu}
                        >
                            {label}
                        </NavLink>
                    ))}
                    <div className={styles.mobileCategories}>
                        <span>Browse a category</span>
                        {categories.map((category) => (
                            <NavLink
                                key={category.slug}
                                to={`/library/${category.slug}`}
                                onClick={closeMenu}
                            >
                                {category.label}
                            </NavLink>
                        ))}
                    </div>
                </nav>
            )}
        </header>
    );
};

export default SiteHeader;
