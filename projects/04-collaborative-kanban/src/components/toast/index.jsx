// index.jsx - announces short task and remote-update feedback in a portal.
import { createPortal } from "react-dom";
import styles from "./styles.module.css";

const Toast = ({ message }) => {
    if (!message) return null;

    return createPortal(
        <div className={styles.toast} role="status" aria-live="polite">
            {message}
        </div>,
        document.body,
    );
};

export default Toast;