/**
 * File: src/components/statusWidget/index.jsx
 * Purpose: Expose a small, intentional imperative API while rendering its status from React state.
 */
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { FiActivity } from "react-icons/fi";
import styles from "./styles.module.css";

const StatusWidget = forwardRef((_, ref) => {
    const [active, setActive] = useState(false);
    const widgetRootRef = useRef(null);

    // Expose only the actions the parent needs. The widget still owns and renders its state.
    useImperativeHandle(
        ref,
        () => ({
            activate: () => setActive(true),
            focus: () => widgetRootRef.current?.focus(),
            reset: () => setActive(false),
        }),
        [],
    );

    return (
        <div className={styles.widget} ref={widgetRootRef} tabIndex={-1}>
            <span className={`${styles.signal} ${active ? styles.signalActive : ""}`}>
                <FiActivity aria-hidden="true" />
            </span>
            <span className={styles.widgetCopy}>
                <strong>Preview signal</strong>
                <small>{active ? "Ready for the next step" : "Waiting for a command"}</small>
            </span>
            <span className={`${styles.statePill} ${active ? styles.statePillActive : ""}`}>
                {active ? "Active" : "Idle"}
            </span>
            <button
                aria-pressed={active}
                className={styles.widgetToggle}
                onClick={() => setActive((isActive) => !isActive)}
                type="button"
            >
                {active ? "Pause" : "Activate"}
            </button>
        </div>
    );
});

StatusWidget.displayName = "StatusWidget";

export default StatusWidget;
