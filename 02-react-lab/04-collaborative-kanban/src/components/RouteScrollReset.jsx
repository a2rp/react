// RouteScrollReset.jsx - scrolls the page back to the top after route changes.
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const RouteScrollReset = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
};

export default RouteScrollReset;