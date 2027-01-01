// StatusRow - Displays online and reduced-motion preferences from browser subscriptions.
import { FiCheckCircle, FiWifi, FiWifiOff } from "react-icons/fi";
import useOnlineStatus from "../../hooks/useOnlineStatus.js";
import useReducedMotion from "../../hooks/useReducedMotion.js";
import styles from "./styles.module.css";

const StatusRow = () => {
    const online = useOnlineStatus();
    const reducedMotion = useReducedMotion();

    return (
        <div className={styles.row} aria-label="Browser status">
            <span className={online ? styles.good : styles.warning}>
                {online ? <FiWifi aria-hidden="true" /> : <FiWifiOff aria-hidden="true" />}
                {online ? "Online" : "Offline"}
            </span>
            <span>
                <FiCheckCircle aria-hidden="true" />
                {reducedMotion ? "Reduced motion on" : "Motion preference: system"}
            </span>
        </div>
    );
};

export default StatusRow;
