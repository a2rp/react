// index.jsx - provides compact route navigation for the analytics workspace.
import { NavLink } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { config } from "../../config";
import styles from "./styles.module.css";

const Header = () => <header className={styles.header}>
    <div className={styles.inner}>
        <NavLink className={styles.brand} to="/" aria-label="Signal Analytics home"><img src={config.assets.logo} alt="" /><span>{config.name}</span></NavLink>
        <nav className={styles.navigation} aria-label="Main navigation">
            {config.navigation.map(({ path, label }) => <NavLink key={path} end={path === "/"} to={path} className={({ isActive }) => isActive ? styles.active : ""}>{label}</NavLink>)}
        </nav>
        <a className={styles.reference} href="https://react.dev/" target="_blank" rel="noopener noreferrer">React docs <FiArrowUpRight aria-hidden="true" /></a>
    </div>
</header>;

export default Header;
