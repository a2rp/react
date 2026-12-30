/**
 * File: App.jsx
 * Purpose: Compose the shared layout around the route-level page content.
 */
import BackToTopButton from "./components/goTop/index.jsx";
import DocumentTitle from "./components/DocumentTitle.jsx";
import Footer from "./components/footer/index.jsx";
import SiteHeader from "./components/header/index.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import AppRoutes from "./AppRoutes.jsx";
import styles from "./App.module.css";

const App = () => (
    <div className={styles.wrapper}>
        <ScrollToTop />
        <DocumentTitle />
        <SiteHeader />

        <main className={styles.main} id="main-content">
            <AppRoutes />
        </main>

        <Footer />
        <BackToTopButton />
    </div>
);

export default App;
