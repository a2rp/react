// Header.jsx - responsive brand header and same-page section navigation.
import { useEffect, useRef, useState } from "react";
import { FiArrowDownRight, FiCheckSquare, FiMenu, FiX } from "react-icons/fi";

const Header = ({ styles }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const headerRef = useRef(null);

    const closeMenu = () => setMenuOpen(false);

    useEffect(() => {
        if (!menuOpen) return undefined;

        const closeOnEscape = (event) => {
            if (event.key === "Escape") setMenuOpen(false);
        };
        const closeOutsideHeader = (event) => {
            if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
        };

        document.addEventListener("keydown", closeOnEscape);
        document.addEventListener("pointerdown", closeOutsideHeader);
        return () => {
            document.removeEventListener("keydown", closeOnEscape);
            document.removeEventListener("pointerdown", closeOutsideHeader);
        };
    }, [menuOpen, setMenuOpen]);

    return (
        <header className={styles.siteHeader} ref={headerRef}>
            <div className={styles.headerInner}>
                <a className={styles.brand} href="#home" onClick={closeMenu}>
                    <img src="/logo.png" alt="" width="42" height="42" />
                    <span>
                        <strong>Daymark</strong>
                        <small>Tasks & habits</small>
                    </span>
                </a>

                <button
                    className={styles.menuToggle}
                    type="button"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    aria-controls="primary-navigation"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
                </button>

                <nav
                    className={`${styles.navigation} ${menuOpen ? styles.navigationOpen : ""}`}
                    id="primary-navigation"
                    aria-label="Main navigation"
                >
                    <a href="#tasks" onClick={closeMenu}>
                        <FiCheckSquare aria-hidden="true" />
                        Tasks
                    </a>
                    <a href="#habits" onClick={closeMenu}>
                        <FiArrowDownRight aria-hidden="true" />
                        Habits
                    </a>
                    <a href="#project-guide" onClick={closeMenu}>
                        Project guide
                    </a>
                </nav>
            </div>
        </header>
    );
};

export default Header;
