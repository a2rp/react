// App.jsx selects the home page or the not-found page without adding a router.
import Home from "./pages/home/index.jsx";
import NotFound from "./pages/notFound/index.jsx";

const App = () => {
    const path = window.location.pathname;
    const isHomePage = path === "/" || path.endsWith("/index.html");

    return isHomePage ? <Home /> : <NotFound />;
};

export default App;
