/* App.jsx - Composes the single-route React Foundations Playground. */
import BackToTopButton from "./components/app/BackToTopButton.jsx";
import Footer from "./components/app/Footer.jsx";
import ProjectGuide from "./components/app/ProjectGuide.jsx";
import SiteHeader from "./components/app/SiteHeader.jsx";
import FoundationsPage from "./pages/FoundationsPage.jsx";

const App = () => {
    return (
        <div className="site-shell">
            <SiteHeader />
            <main id="main-content">
                <FoundationsPage />
                <ProjectGuide />
            </main>
            <Footer />
            <BackToTopButton />
        </div>
    );
};

export default App;
