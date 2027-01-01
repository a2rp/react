// DocumentTitle.jsx - updates the browser title based on the active route.
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { config } from "../config";

const DocumentTitle = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        const route = config.routes.find(({ path }) => path === pathname);
        document.title = `${route?.label || "Page Not Found"} | ${config.name}`;
    }, [pathname]);
    return null;
};

export default DocumentTitle;
