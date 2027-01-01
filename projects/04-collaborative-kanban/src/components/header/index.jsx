// index.jsx - provides the board and project guide navigation.
import { NavLink } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { config } from "../../config";
import styles from "./styles.module.css";

const Header = () => (
    <header className={styles.header}>
        <div className={styles.inner}>
            <NavLink className={styles.brand} to="/" aria-label="Daymark Board home">
                <img src={config.assets.logo} alt="" />
                <span>{config.name}</span>
            </NavLink>
            <nav className={styles.navigation} aria-label="Main navigation">
                <NavLink to="/" end className={({ isActive }) => isActive ? styles.active : ""}>
                    Board
                </NavLink>
                <NavLink to="/guide" className={({ isActive }) => isActive ? styles.active : ""}>
                    Project guide
                </NavLink>
            </nav>
            <a
                className={styles.headerNote}
                href="https://react.dev/"
                target="_blank"
                rel="noopener noreferrer"
            >
                Built with React <FiArrowUpRight aria-hidden="true" />
            </a>
        </div>
    </header>
);

export default Header;