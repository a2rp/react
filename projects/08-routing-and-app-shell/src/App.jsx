// App.jsx — composes the fixed navigation rail, shared header, routed content, and footer.
import { useState } from "react";
import { Outlet } from "react-router-dom";

import DocumentTitle from "./components/DocumentTitle.jsx";
import Footer from "./components/footer";
import GoTop from "./components/goTop";
import Header from "./components/header";
import HeaderMenu from "./components/headerMenu";
import ScrollToTop from "./components/ScrollToTop.jsx";

import { config } from "./config.js";
import styles from "./App.module.css";

const App = () => {
    // Keep this selection in the shared shell so the overview can offer a quick return.
    const [lastViewedWorkspace, setLastViewedWorkspace] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);

    const selectWorkspace = (workspace) => {
        setLastViewedWorkspace(workspace);
        setMenuOpen(false);
    };

    return (
        <div className={styles.wrapper}>
            {/* These route-aware helpers keep document title and scroll behavior in sync. */}
            <ScrollToTop />
            <DocumentTitle />

            {/* The same navigation component is reused in the mobile menu below. */}
            <aside className={styles.sidebar} aria-label="Main navigation">
                <div className={styles.brand}>
                    <img src={config.assets.logo} alt="" />
                    <div>
                        <strong>{config.website.name}</strong>
                        <span>Community workspace</span>
                    </div>
                </div>

                <HeaderMenu placement="sidebar" />

                <p className={styles.sidebarNote}>
                    <span aria-hidden="true" />
                    Demo workspace
                </p>
            </aside>

            <div className={styles.contentColumn}>
                <Header
                    menuOpen={menuOpen}
                    onToggleMenu={() => setMenuOpen((isOpen) => !isOpen)}
                    onCloseMenu={() => setMenuOpen(false)}
                />

                {/* The mobile menu overlays the page and does not change document height. */}
                {menuOpen && (
                    <div className={styles.mobileMenu}>
                        <HeaderMenu
                            placement="mobile"
                            onNavigate={() => setMenuOpen(false)}
                        />
                    </div>
                )}

                <main className={styles.main}>
                    {/* Outlet context shares the selected workspace without a global provider. */}
                    <Outlet
                        context={{
                            lastViewedWorkspace,
                            onSelectWorkspace: selectWorkspace,
                        }}
                    />
                </main>

                <Footer />
            </div>

            <GoTop />
        </div>
    );
};

export default App;
