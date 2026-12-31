// src/components/renderPreview/index.jsx - Renders the live result built from JSX.
import styles from "./styles.module.css";

const strengths = ["Planning", "Listening", "Teamwork"];

const RenderPreview = ({ memberName, isAvailable, showSchedule }) => {
    // This value is derived during render so an empty input has a readable preview.
    const visibleName = memberName || "New member";

    return (
        <section className={styles.panel} aria-labelledby="preview-heading">
            <div className={styles.panelHeading}>
                <span className={styles.step}>02</span>
                <div>
                    <p className={styles.eyebrow}>React renders the result</p>
                    <h3 id="preview-heading">Live preview</h3>
                </div>
                <span className={styles.liveMark}>
                    <span aria-hidden="true" /> Updating
                </span>
            </div>

            <article className={styles.memberCard} aria-label="Rendered member card">
                <div className={styles.cardTopline}>
                    <span className={styles.avatar} aria-hidden="true">
                        {visibleName.trim().charAt(0).toUpperCase() || "N"}
                    </span>
                    <span
                        className={`${styles.status} ${isAvailable ? styles.statusAvailable : styles.statusAway}`}
                    >
                        <span aria-hidden="true" />
                        {isAvailable ? "Available this week" : "Taking a break"}
                    </span>
                </div>

                <div className={styles.memberCopy}>
                    <p className={styles.cardEyebrow}>Community garden crew</p>
                    <h4>{visibleName}</h4>
                    <p className={styles.role}>Volunteer coordinator</p>
                </div>

                {showSchedule && (
                    <div className={styles.schedule}>
                        <span className={styles.scheduleLabel}>Next shift</span>
                        <strong>Saturday, 9:00 AM</strong>
                    </div>
                )}

                <div className={styles.strengths}>
                    <span className={styles.strengthsLabel}>Strengths</span>
                    <ul>
                        {strengths.map((strength) => (
                            <li key={strength}>{strength}</li>
                        ))}
                    </ul>
                </div>
            </article>

            <p className={styles.previewNote}>
                The controls change JavaScript values. JSX reads those values while React builds this card.
            </p>
        </section>
    );
};

export default RenderPreview;
