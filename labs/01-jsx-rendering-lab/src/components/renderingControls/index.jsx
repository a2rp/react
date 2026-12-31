// src/components/renderingControls/index.jsx - Lets learners change values used by the JSX preview.
import styles from "./styles.module.css";

const RenderingControls = ({
    memberName,
    onMemberNameChange,
    isAvailable,
    onAvailabilityChange,
    showSchedule,
    onScheduleChange,
}) => {
    return (
        <section className={styles.panel} aria-labelledby="controls-heading">
            <div className={styles.panelHeading}>
                <span className={styles.step}>01</span>
                <div>
                    <p className={styles.eyebrow}>Change the values</p>
                    <h3 id="controls-heading">Inputs to the component</h3>
                </div>
            </div>

            <label className={styles.field} htmlFor="member-name">
                <span>Member name</span>
                <input
                    id="member-name"
                    type="text"
                    value={memberName}
                    maxLength={36}
                    onChange={(event) => onMemberNameChange(event.target.value)}
                    aria-describedby="member-name-help"
                />
                <small id="member-name-help">
                    Clear the field to see the fallback expression.
                </small>
            </label>

            <div className={styles.controlGroup}>
                <span className={styles.controlLabel}>Availability</span>
                <button
                    className={`${styles.toggleButton} ${isAvailable ? styles.available : styles.away}`}
                    type="button"
                    aria-pressed={isAvailable}
                    onClick={onAvailabilityChange}
                >
                    <span className={styles.toggleDot} aria-hidden="true" />
                    {isAvailable ? "Available this week" : "Taking a break"}
                </button>
                <small>
                    The ternary expression chooses one status message.
                </small>
            </div>

            <label className={styles.checkboxRow} htmlFor="show-schedule">
                <input
                    id="show-schedule"
                    type="checkbox"
                    checked={showSchedule}
                    onChange={(event) => onScheduleChange(event.target.checked)}
                />
                <span>Show the next shift</span>
            </label>
            <p className={styles.helperText}>
                This checkbox controls a JSX <code>&amp;&amp;</code> expression in the preview.
            </p>
        </section>
    );
};

export default RenderingControls;
