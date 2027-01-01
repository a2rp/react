// App.jsx - shared shell for the board and beginner guide.
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Footer from "./components/footer";
import RouteScrollReset from "./components/RouteScrollReset";
import Header from "./components/header";
import AppRoutes from "./AppRoutes";
import styles from "./App.module.css";

const RouteTitle = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        document.title = pathname === "/guide"
            ? "Project guide | Daymark Board"
            : pathname === "/"
              ? "Daymark Board | Team work, in view"
              : "Page not found | Daymark Board";
    }, [pathname]);

    return null;
};

const App = () => (
    <div className={styles.wrapper}>
        <RouteTitle />
        <RouteScrollReset />
        <Header />
        <main className={styles.main}>
            <AppRoutes />
        </main>
        <Footer />
    </div>
);

export default App;