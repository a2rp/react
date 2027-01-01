// header/index.jsx - gives the dashboard a responsive section navigation and connection status.
import { useState } from "react";
import { FiCloud, FiMenu, FiX } from "react-icons/fi";
import { useOnlineStatus } from "../../hooks/useOnlineStatus.js";
import styles from "./styles.module.css";

const NAV_ITEMS = [
    { href: "#weather", label: "Weather" },
    { href: "#currency", label: "Currency" },
    { href: "#project-guide", label: "Project guide" },
];

export const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const isOnline = useOnlineStatus();

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className={styles.header}>
            <div className={styles.headerInner}>
                <a className={styles.brand} href="#top" onClick={closeMenu} aria-label="Current dashboard home">
                    <img src="/logo.png" alt="" />
                    <span>
                        <strong>Current</strong>
                        <small>Weather and currency</small>
                    </span>
                </a>

                <div className={`${styles.navigationWrap} ${menuOpen ? styles.navigationOpen : ""}`}>
                    <nav className={styles.navigation} id="current-navigation" aria-label="Main navigation">
                        {NAV_ITEMS.map((item) => (
                            <a key={item.href} href={item.href} onClick={closeMenu}>
                                {item.label}
                            </a>
                        ))}
                    </nav>
                    <span className={`${styles.connection} ${isOnline ? "" : styles.offline}`} role="status">
                        <span className={styles.connectionDot} />
                        {isOnline ? "Online" : "Offline"}
                    </span>
                </div>

                <button
                    className={styles.menuButton}
                    type="button"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    aria-controls="current-navigation"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
                </button>
            </div>
            <div className={styles.headerGlow} aria-hidden="true"><FiCloud /></div>
        </header>
    );
};

export default Header;
