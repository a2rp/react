// App.jsx - mounts the single dashboard page inside its shared app shell.
import styles from "./App.module.css";
import { Home } from "./pages/home/index.jsx";
import { NotFound } from "./pages/notFound/index.jsx";

const App = () => {
    const isHome = window.location.pathname === "/";

    return <div className={styles.appShell}>{isHome ? <Home /> : <NotFound />}</div>;
};

export default App;
