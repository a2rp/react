// index.jsx displays live connection, visibility, and resize events.
import { FiActivity, FiEye, FiGlobe, FiWifi } from "react-icons/fi";
import SectionHeader from "../sectionHeader/index.jsx";
import styles from "./styles.module.css";

const BrowserSignalsSection = ({ signals, showNotices, onToggleNotices, viewport }) => {
    const viewportLabel =
        viewport.width < 640 ? "Compact" : viewport.width < 1024 ? "Tablet" : "Desktop";

    return (
        <section className={styles.signalSection} id="browser-apis">
            <SectionHeader
                eyebrow="01 / EXTERNAL SYSTEMS"
                title="What the browser says"
                hint="Resize the window, switch tabs, or change connection state."
            />
            <div className={styles.signalGrid}>
                <article className={styles.signalCard}>
                    <div className={styles.signalIcon}>
                        <FiWifi />
                    </div>
                    <p className={styles.cardLabel}>Network connection</p>
                    <strong>{signals.online ? "Online" : "Offline"}</strong>
                    <span className={signals.online ? styles.goodState : styles.badState}>
                        <i /> {signals.online ? "navigator.onLine" : "Waiting for reconnect"}
                    </span>
                </article>
                <article className={styles.signalCard}>
                    <div className={styles.signalIcon}>
                        <FiEye />
                    </div>
                    <p className={styles.cardLabel}>Document visibility</p>
                    <strong>{signals.visible ? "In focus" : "Background"}</strong>
                    <span className={styles.cardFoot}>document.visibilityState</span>
                </article>
                <article className={styles.signalCard}>
                    <div className={styles.signalIcon}>
                        <FiActivity />
                    </div>
                    <p className={styles.cardLabel}>Viewport observer</p>
                    <strong>
                        {viewport.width} x {viewport.height}
                    </strong>
                    <span className={styles.cardFoot}>
                        {viewportLabel} / resize listener active
                    </span>
                </article>
                <article className={styles.signalCard}>
                    <div className={styles.signalIcon}>
                        <FiGlobe />
                    </div>
                    <p className={styles.cardLabel}>Latest browser event</p>
                    <strong className={styles.noticeValue}>{signals.notice}</strong>
                    <label className={styles.switchRow}>
                        <input
                            type="checkbox"
                            checked={showNotices}
                            onChange={(event) => onToggleNotices(event.target.checked)}
                        />
                        <span>Show notices</span>
                        <small>Effect Event reads this current value</small>
                    </label>
                </article>
            </div>
        </section>
    );
};

export default BrowserSignalsSection;
