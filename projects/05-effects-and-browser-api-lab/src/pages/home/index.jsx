// index.jsx is the home page and coordinates the browser desk sections and shared state.
import { useState } from "react";
import SiteHeader from "../../components/siteHeader/index.jsx";
import LiveMonitorSection from "../../components/liveMonitorSection/index.jsx";
import BrowserSignalsSection from "../../components/browserSignalsSection/index.jsx";
import RequestLabSection from "../../components/requestLabSection/index.jsx";
import EffectPrinciplesSection from "../../components/effectPrinciplesSection/index.jsx";
import ProjectGuideSection from "../../components/projectGuideSection/index.jsx";
import BackToTopButton from "../../components/backToTopButton/index.jsx";
import Footer from "../../components/footer/index.jsx";
import useBackToTop from "../../hooks/useBackToTop.js";
import useStatusFeed from "../../hooks/useStatusFeed.js";
import { useBrowserSignals } from "../../hooks/useBrowserSignals.js";
import { useClock } from "../../hooks/useClock.js";
import { useViewportSize } from "../../hooks/useViewportSize.js";
import styles from "./styles.module.css";

const sections = [
    { id: "monitor", label: "Live monitor" },
    { id: "browser-apis", label: "Browser APIs" },
    { id: "request-lab", label: "Request lab" },
    { id: "project-guide", label: "Project guide" },
];

const Home = () => {
    const now = useClock();
    const viewport = useViewportSize();
    const [showNotices, setShowNotices] = useState(true);
    const [notice, setNotice] = useState("Listening for browser changes");
    const browserSignals = useBrowserSignals(showNotices, setNotice);
    const requestState = useStatusFeed();
    const showTopButton = useBackToTop();

    function scrollToSection(event) {
        event.preventDefault();
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document
            .getElementById("browser-apis")
            ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }

    const clockText = new Intl.DateTimeFormat("en", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    }).format(now);
    const dateText = new Intl.DateTimeFormat("en", {
        weekday: "long",
        month: "long",
        day: "numeric",
    }).format(now);

    return (
        <div className={styles.appShell}>
            <SiteHeader sections={sections} />
            <main>
                <LiveMonitorSection
                    clockText={clockText}
                    dateText={dateText}
                    onExplore={scrollToSection}
                />
                <BrowserSignalsSection
                    signals={{ ...browserSignals, notice }}
                    showNotices={showNotices}
                    onToggleNotices={setShowNotices}
                    viewport={viewport}
                />
                <RequestLabSection
                    request={requestState.request}
                    requestCancelled={requestState.requestCancelled}
                    onCancel={requestState.cancelRequest}
                    onRetry={requestState.retryRequest}
                />
                <EffectPrinciplesSection />
                <ProjectGuideSection />
            </main>
            <Footer />
            <BackToTopButton visible={showTopButton} />
        </div>
    );
};

export default Home;
