// Header provides the persistent brand and route navigation for each workflow.
import { NavLink } from "react-router-dom";
import { TbClipboardCheck, TbFilePlus, TbListCheck, TbMap } from "react-icons/tb";

import styles from "./styles.module.css";

const navigationItems = [
    { to: "/", label: "New request", icon: <TbFilePlus aria-hidden="true" /> },
    {
        to: "/requests",
        label: "Submissions",
        icon: <TbListCheck aria-hidden="true" />,
    },
    {
        to: "/project-guide",
        label: "Project guide",
        icon: <TbMap aria-hidden="true" />,
    },
];

const Header = () => (
    <header className={styles.header}>
        <div className={styles.inner}>
            <NavLink className={styles.brand} to="/" aria-label="Fieldnote home">
                <img src="/logo.png" alt="" />
                <span className={styles.brandCopy}>
                    <strong>Fieldnote</strong>
                    <small>Volunteer desk</small>
                </span>
            </NavLink>

            <nav className={styles.navigation} aria-label="Main navigation">
                {navigationItems.map(({ to, label, icon }) => (
                    <NavLink
                        className={({ isActive }) =>
                            `${styles.navLink} ${isActive ? styles.active : ""}`
                        }
                        data-title={label}
                        data-tooltip-position="below"
                        aria-label={label}
                        key={to}
                        to={to}
                        end={to === "/"}
                    >
                        {icon}
                        <span>{label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className={styles.workspace}>
                <span className={styles.statusDot} />
                Demo workspace
            </div>
            <TbClipboardCheck className={styles.mobileMark} aria-hidden="true" />
        </div>
    </header>
);

export default Header;
