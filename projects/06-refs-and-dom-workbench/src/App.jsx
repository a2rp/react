/**
 * File: App.jsx
 * Purpose: Select the home screen for the single-route app and a small fallback for other paths.
 */
import Home from "./pages/home/index.jsx";
import NotFound from "./pages/notFound/index.jsx";

const App = () => {
    const currentPath = window.location.pathname;
    const isHome = currentPath === "/" || currentPath.endsWith("/index.html");

    return isHome ? <Home /> : <NotFound />;
};

export default App;
