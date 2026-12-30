// index.jsx renders the fixed brand header and accessible section navigation.
import { useState } from "react";
import { FiChevronDown, FiCommand, FiGrid, FiInfo, FiList } from "react-icons/fi";
import styles from "./styles.module.css";

const navigation = [
    { href: "#overview", label: "Overview", icon: FiGrid, tip: "Jump to workspace overview" },
    { href: "#tasks", label: "Tasks", icon: FiList, tip: "Jump to task board" },
    { href: "#guide", label: "Project guide", icon: FiInfo, tip: "Jump to project guide" },
];

const Header = ({ workspaceName }) => {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className={styles.header}>
            <div className={styles.headerInner}>
                <a className={styles.brand} href="#overview" onClick={closeMenu} aria-label="Northstar Planner home">
                    <img src="/logo.png" alt="" />
                    <span>
                        <strong>Northstar</strong>
                        <small>Project planner</small>
                    </span>
                </a>

                <nav className={styles.desktopNav} aria-label="Main navigation">
                    {navigation.map(({ href, label, icon: Icon, tip }) => (
                        <a key={href} href={href} data-title={tip}>
                            <Icon aria-hidden="true" />
                            {label}
                        </a>
                    ))}
                </nav>

                <div className={styles.headerMeta}>
                    <FiCommand aria-hidden="true" />
                    <span>{workspaceName}</span>
                </div>

                <button
                    className={styles.menuButton}
                    type="button"
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    Sections <FiChevronDown aria-hidden="true" />
                </button>
            </div>

            {menuOpen && (
                <nav className={styles.mobileNav} id="mobile-navigation" aria-label="Mobile navigation">
                    {navigation.map(({ href, label, icon: Icon }) => (
                        <a key={href} href={href} onClick={closeMenu}>
                            <Icon aria-hidden="true" />
                            {label}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    );
};

export default Header;
