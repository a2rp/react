// src/App.jsx - Selects the single lab page and provides a simple fallback for unknown paths.
import Home from "./pages/home/index.jsx";
import NotFound from "./pages/notFound/index.jsx";

const App = () => {
    // This lab has one real page and does not need a routing library.
    const isHomePath =
        window.location.pathname === "/" ||
        window.location.pathname.endsWith("/index.html");

    return isHomePath ? <Home /> : <NotFound />;
};

export default App;
