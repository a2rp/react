// index.jsx summarizes when to use effects and how they clean up.
import SectionHeader from "../sectionHeader/index.jsx";
import styles from "./styles.module.css";

const EffectPrinciplesSection = () => (
    <section className={styles.principlesSection}>
        <div>
            <SectionHeader
                eyebrow="03 / EFFECT RULES"
                title="Reach for an effect when the world is involved."
            />
            <p className={styles.principlesLead}>
                If a value can be calculated from props or state during render, keep it there.
                Effects are for synchronization with something outside React.
            </p>
        </div>
        <div className={styles.principleList}>
            <article>
                <span>01</span>
                <div>
                    <strong>Setup and cleanup travel together</strong>
                    <p>
                        Every timer and listener returns its undo step. This also makes StrictMode's
                        development re-check safe.
                    </p>
                </div>
            </article>
            <article>
                <span>02</span>
                <div>
                    <strong>Dependencies describe the subscription</strong>
                    <p>
                        Only values that change the external connection belong in the dependency
                        list.
                    </p>
                </div>
            </article>
            <article>
                <span>03</span>
                <div>
                    <strong>Keep current values without reconnecting</strong>
                    <p>
                        <code>useEffectEvent</code> reads the latest notice preference while the
                        browser listeners stay subscribed once.
                    </p>
                </div>
            </article>
        </div>
    </section>
);

export default EffectPrinciplesSection;
