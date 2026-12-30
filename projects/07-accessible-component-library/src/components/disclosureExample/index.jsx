/**
 * File: index.jsx
 * Purpose: Demonstrate a disclosure menu with native button semantics and clear expanded state.
 */
import { useCallback, useState } from "react";
import { TbChevronDown } from "react-icons/tb";
import useEscapeKey from "../../hooks/useEscapeKey.js";
import useLibrary from "../../hooks/useLibrary.js";
import styles from "./styles.module.css";

const DisclosureExample = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { recordInteraction } = useLibrary();
    const closeMenu = useCallback(() => setIsOpen(false), []);

    useEscapeKey(isOpen, closeMenu);

    const toggleMenu = () => {
        setIsOpen((wasOpen) => !wasOpen);
        recordInteraction();
    };

    return (
        <div className={styles.example}>
            <button
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls="disclosure-options"
                onClick={toggleMenu}
            >
                Workspace options <TbChevronDown aria-hidden="true" />
            </button>
            {isOpen && (
                <div id="disclosure-options" className={styles.menu}>
                    <strong>Choose a workspace action</strong>
                    <button type="button" onClick={closeMenu}>Manage members</button>
                    <button type="button" onClick={closeMenu}>Review preferences</button>
                </div>
            )}
            <p className={styles.hint}>Press the button again or use Escape to close the menu.</p>
        </div>
    );
};

export default DisclosureExample;
