// DocumentTitle.jsx — updates the browser tab label to match the current route.
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { config } from "../config.js";

const DocumentTitle = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        const route = config.navigation.find((item) => item.path === pathname);
        document.title = route
            ? `${route.label} | ${config.website.name}`
            : pathname.startsWith("/workspaces/")
              ? `Workspace | ${config.website.name}`
              : `Not found | ${config.website.name}`;
    }, [pathname]);

    return null;
};

export default DocumentTitle;
