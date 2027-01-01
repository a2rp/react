// Header - Provides branded navigation and the workspace theme control.
import { FiMoon, FiSun } from "react-icons/fi";
import styles from "./styles.module.css";

const Header = ({ theme, onToggleTheme }) => (
    <header className={styles.header}>
        <a className={styles.brand} href="#top" aria-label="Workbench home">
            <img src="/logo.png" alt="" width="44" height="44" />
            <span>Workbench</span>
        </a>
        <nav aria-label="Main navigation" className={styles.nav}>
            <a href="#playground">Playground</a>
            <a href="#components">Components</a>
            <a href="#guide">Project guide</a>
        </nav>
        <button
            className={styles.themeButton}
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
            {theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
            <span>{theme === "dark" ? "Light" : "Dark"}</span>
        </button>
    </header>
);

export default Header;
