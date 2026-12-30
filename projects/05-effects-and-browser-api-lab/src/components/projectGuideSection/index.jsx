// index.jsx explains the app, source files, and local demo limits.
import { FiActivity, FiCode, FiGlobe } from "react-icons/fi";
import SectionHeader from "../sectionHeader/index.jsx";
import styles from "./styles.module.css";

const ProjectGuideSection = () => (
    <section className={styles.guideSection} id="project-guide">
        <div className={styles.guideLead}>
            <SectionHeader eyebrow="PROJECT GUIDE" title="A field guide to React effects" />
            <p>
                This single-page learning workspace shows how a component synchronizes with browser
                APIs and network work, and how it releases those connections when they are no longer
                needed.
            </p>
        </div>
        <div className={styles.guideGrid}>
            <article>
                <FiCode />
                <h3>What it demonstrates</h3>
                <p>
                    Interval setup and cleanup, online/offline and visibility listeners, resize
                    events, current-value callbacks with <code>useEffectEvent</code>, request
                    cancellation with <code>AbortController</code>, and loading/error states.
                </p>
            </article>
            <article>
                <FiActivity />
                <h3>Source map</h3>
                <p>
                    <code>src/App.jsx</code> selects <code>Home</code> or <code>NotFound</code>.
                    The root <code>vercel.json</code> rewrite lets the app render its own 404 page
                    for direct unknown paths, without adding React Router.{" "}
                    <code>src/hooks/useClock.js</code> owns the timer.{" "}
                    <code>src/hooks/useBrowserSignals.js</code> handles browser events.{" "}
                    <code>src/hooks/useViewportSize.js</code> tracks dimensions.{" "}
                    <code>src/hooks/useStatusFeed.js</code> owns fetch and cancellation. Section
                    components live directly in <code>src/components</code>.
                </p>
            </article>
            <article>
                <FiGlobe />
                <h3>Demo limits</h3>
                <p>
                    The service feed is a local JSON file in <code>public/status-feed.json</code>.
                    Connection state comes from the browser, so it does not verify a remote service
                    or internet quality.
                </p>
            </article>
        </div>
    </section>
);

export default ProjectGuideSection;
