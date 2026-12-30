// index.jsx — shows the current section and controls the compact mobile navigation.
import { TbMenu2, TbX } from "react-icons/tb";
import { NavLink, useLocation } from "react-router-dom";

import { config } from "../../config.js";
import styles from "./styles.module.css";

const getSectionLabel = (pathname) => {
    if (pathname.startsWith("/workspaces/")) return "Workspace";

    return (
        config.navigation.find((item) => item.path === pathname)?.label ??
        "Overview"
    );
};

const Header = ({ menuOpen, onToggleMenu, onCloseMenu }) => {
    const { pathname } = useLocation();

    return (
        <header className={styles.wrapper}>
            <div className={styles.heading}>
                <span>{getSectionLabel(pathname)}</span>
                <p>Waypoint / Community operations</p>
            </div>

            <NavLink
                className={styles.mobileBrand}
                to="/"
                data-title="Waypoint overview"
                onClick={onCloseMenu}
            >
                <img src={config.assets.logo} alt="" />
                <strong>{config.website.name}</strong>
            </NavLink>

            <div className={styles.status}>
                <span aria-hidden="true" />
                Demo workspace
            </div>

            <button
                className={styles.menuButton}
                id="menu-toggle"
                type="button"
                aria-label={
                    menuOpen ? "Close navigation menu" : "Open navigation menu"
                }
                aria-expanded={menuOpen}
                onClick={onToggleMenu}
            >
                {menuOpen ? (
                    <TbX aria-hidden="true" />
                ) : (
                    <TbMenu2 aria-hidden="true" />
                )}
            </button>
        </header>
    );
};

export default Header;
