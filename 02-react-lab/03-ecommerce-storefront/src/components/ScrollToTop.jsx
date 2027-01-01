// ScrollToTop.jsx - returns the document to the top after route changes.
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [pathname]);
    return null;
};
export default ScrollToTop;
