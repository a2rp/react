/* index.jsx - Toggles an item's saved state with a clear accessible label. */
import { FiCheck, FiHeart } from "react-icons/fi";

import sharedStyles from "../../../styles/shared.module.css";
import styles from "./styles.module.css";

const SaveItemButton = ({ isSaved, itemId, onToggleSaved, showLabel = false }) => {
    const label = isSaved ? "Remove from saved list" : "Save for later";

    return (
        <button
            aria-label={label}
            aria-pressed={isSaved}
            className={`${styles.root} ${showLabel ? styles.labeled : ""} ${isSaved ? styles.isSaved : ""}`}
            data-title={label}
            onClick={() => onToggleSaved(itemId)}
            type="button"
        >
            {isSaved ? <FiCheck aria-hidden="true" /> : <FiHeart aria-hidden="true" />}
            {showLabel ? (
                <span>{isSaved ? "Saved to list" : "Save for later"}</span>
            ) : (
                <span className={sharedStyles.srOnly}>{label}</span>
            )}
        </button>
    );
};

export default SaveItemButton;
