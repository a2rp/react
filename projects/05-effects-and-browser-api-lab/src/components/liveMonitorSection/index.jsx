// index.jsx presents the clock synchronized by a timer effect.
import { FiArrowUpRight, FiClock } from "react-icons/fi";
import styles from "./styles.module.css";
import sectionStyles from "../sectionHeader/styles.module.css";

const LiveMonitorSection = ({ clockText, dateText, onExplore }) => (
    <section className={styles.hero} id="monitor">
        <div className={styles.heroCopy}>
            <p className={sectionStyles.eyebrow}>REACT SYSTEMS FIELD NOTES / 05</p>
            <h1>
                Effects that stay <em>in sync.</em>
            </h1>
            <p className={styles.heroLead}>
                A small control room for the moments React needs to listen, tick, measure, or fetch
                beyond the render.
            </p>
            <a className={styles.textLink} href="#browser-apis" onClick={onExplore}>
                Explore the live signals <FiArrowUpRight />
            </a>
        </div>
        <div className={styles.heroCard} aria-label="Current local time">
            <div className={styles.heroCardTop}>
                <span>
                    <FiClock /> Local system time
                </span>
                <span className={styles.livePill}>
                    <i /> LIVE
                </span>
            </div>
            <strong className={styles.clock}>{clockText}</strong>
            <span className={styles.date}>{dateText}</span>
            <div className={styles.clockFooter}>
                <span>Updated each second</span>
                <span>Cleanup: interval cleared</span>
            </div>
        </div>
    </section>
);

export default LiveMonitorSection;
