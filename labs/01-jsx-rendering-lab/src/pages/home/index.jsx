// src/pages/home/index.jsx - Coordinates the JSX experiment and the short concept guide.
import { useState } from "react";
import BackToTop from "../../components/backToTop/index.jsx";
import ConceptNotes from "../../components/conceptNotes/index.jsx";
import Footer from "../../components/footer/index.jsx";
import Header from "../../components/header/index.jsx";
import JsxSnippet from "../../components/jsxSnippet/index.jsx";
import RenderPreview from "../../components/renderPreview/index.jsx";
import RenderingControls from "../../components/renderingControls/index.jsx";
import styles from "./styles.module.css";

const Home = () => {
    // These values are the component data that the JSX preview reads on every render.
    const [memberName, setMemberName] = useState("Maya Chen");
    const [isAvailable, setIsAvailable] = useState(true);
    const [showSchedule, setShowSchedule] = useState(true);

    return (
        <div className={styles.page} id="top">
            <Header />

            <main>
                <section className={styles.hero}>
                    <div className={styles.heroContent}>
                        <p className={styles.eyebrow}>React concept lab / 01</p>
                        <h1>
                            From JSX <span>to the screen.</span>
                        </h1>
                        <p className={styles.heroDescription}>
                            JSX describes a tree of interface elements. Change a few values below and follow how expressions, conditions, and lists become a rendered card.
                        </p>
                        <a className={styles.primaryLink} href="#studio">
                            Start with the live example
                            <span aria-hidden="true">↘</span>
                        </a>
                    </div>

                    <div className={styles.heroNote}>
                        <span className={styles.noteIcon} aria-hidden="true">
                            &lt;/&gt;
                        </span>
                        <p className={styles.noteTitle}>JSX is written in JavaScript files</p>
                        <p>
                            Vite transforms JSX during development and build. The browser runs JavaScript, not JSX syntax directly.
                        </p>
                    </div>
                </section>

                <section className={styles.studio} id="studio" aria-labelledby="studio-heading">
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.eyebrow}>One component, three ideas</p>
                            <h2 id="studio-heading">Change a value. Watch React render it.</h2>
                        </div>
                        <p>
                            The preview and code sample below use the same values, so each change has a visible cause and result.
                        </p>
                    </div>

                    <div className={styles.studioGrid}>
                        <RenderingControls
                            memberName={memberName}
                            onMemberNameChange={setMemberName}
                            isAvailable={isAvailable}
                            onAvailabilityChange={() => setIsAvailable((current) => !current)}
                            showSchedule={showSchedule}
                            onScheduleChange={setShowSchedule}
                        />
                        <RenderPreview
                            memberName={memberName}
                            isAvailable={isAvailable}
                            showSchedule={showSchedule}
                        />
                    </div>

                    <JsxSnippet
                        memberName={memberName}
                        isAvailable={isAvailable}
                        showSchedule={showSchedule}
                    />
                </section>

                <ConceptNotes />
            </main>

            <Footer />
            <BackToTop />
        </div>
    );
};

export default Home;
