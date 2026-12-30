// index.jsx — renders the shared route links in the desktop rail or mobile menu.
import { TbBook2, TbFolders, TbLayoutDashboard } from "react-icons/tb";
import { NavLink } from "react-router-dom";

import { config } from "../../config.js";
import styles from "./styles.module.css";

const icons = {
    overview: TbLayoutDashboard,
    workspaces: TbFolders,
    guide: TbBook2,
};

const HeaderMenu = ({ placement, onNavigate }) => {
    const handleNavigate = () => {
        onNavigate?.();

        if (onNavigate) {
            // Keep keyboard focus on the menu control after its links disappear.
            window.requestAnimationFrame(() => {
                document.getElementById("menu-toggle")?.focus();
            });
        }
    };

    const handleKeyDown = (event) => {
        if (event.key === "Escape" && onNavigate) {
            handleNavigate();
        }
    };

    return (
        <nav
            id={placement === "mobile" ? "mobile-navigation" : undefined}
            className={`${styles.wrapper} ${styles[placement]}`}
            aria-label={placement === "mobile" ? "Mobile navigation" : "Primary navigation"}
            onKeyDown={handleKeyDown}
        >
            <p className={styles.label}>Workspace</p>
            {config.navigation.map(({ path, label, icon }) => {
                const Icon = icons[icon];

                return (
                    <NavLink
                        key={path}
                        to={path}
                        end={path === "/"}
                        className={({ isActive }) =>
                            `${styles.link} ${isActive ? styles.active : ""}`
                        }
                        data-title={label}
                        onClick={handleNavigate}
                    >
                        <Icon aria-hidden="true" />
                        <span>{label}</span>
                    </NavLink>
                );
            })}
        </nav>
    );
};

export default HeaderMenu;
