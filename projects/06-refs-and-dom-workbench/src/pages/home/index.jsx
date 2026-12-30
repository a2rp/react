/**
 * File: src/pages/home/index.jsx
 * Purpose: Compose the single-page ref workbench and its five same-page destinations.
 */
import BackToTopButton from "../../components/backToTopButton/index.jsx";
import FocusLabSection from "../../components/focusLabSection/index.jsx";
import Footer from "../../components/footer/index.jsx";
import HeroSection from "../../components/heroSection/index.jsx";
import MeasurementLabSection from "../../components/measurementLabSection/index.jsx";
import PortalLabSection from "../../components/portalLabSection/index.jsx";
import ProjectGuideSection from "../../components/projectGuideSection/index.jsx";
import SiteHeader from "../../components/siteHeader/index.jsx";
import WidgetLabSection from "../../components/widgetLabSection/index.jsx";
import styles from "./styles.module.css";

const Home = () => {
    return (
        <div className={styles.appShell}>
            <SiteHeader />
            <main className={styles.main}>
                <div className={styles.pageContent}>
                    <HeroSection />
                    <FocusLabSection />
                    <MeasurementLabSection />
                    <WidgetLabSection />
                    <PortalLabSection />
                    <ProjectGuideSection />
                </div>
            </main>
            <div className={styles.footerWrap}>
                <div className={styles.pageContent}>
                    <Footer />
                </div>
            </div>
            <BackToTopButton />
        </div>
    );
};

export default Home;
