// index.jsx - responsive header with the shop, guide, and cart destinations.
import { NavLink } from "react-router-dom";
import { FiArrowUpRight, FiShoppingBag } from "react-icons/fi";
import { config } from "../../config";
import useCart from "../../hooks/useCart";
import styles from "./styles.module.css";

const StoreHeader = () => {
    const { count } = useCart();
    const navClass = ({ isActive }) =>
        `${styles.navLink} ${isActive ? styles.active : ""}`;

    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <NavLink
                    className={styles.brand}
                    to="/"
                    aria-label="Still and Form home"
                >
                    <img src={config.assets.logo} alt="" />
                    <span>still & form</span>
                </NavLink>
                <nav className={styles.navigation} aria-label="Main navigation">
                    <NavLink className={navClass} to="/" end>
                        Shop
                    </NavLink>
                    <NavLink className={navClass} to="/guide">
                        Our approach
                    </NavLink>
                    <NavLink
                        className={navClass}
                        to="/cart"
                        aria-label={`Shopping bag, ${count} items`}
                    >
                        <FiShoppingBag aria-hidden="true" />
                        Bag <span className={styles.count}>{count}</span>
                    </NavLink>
                </nav>
                <NavLink className={styles.headerNote} to="/guide">
                    Thoughtfully made <FiArrowUpRight aria-hidden="true" />
                </NavLink>
            </div>
        </header>
    );
};

export default StoreHeader;
