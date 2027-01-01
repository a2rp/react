// index.jsx - sets a readable browser title for the active storefront route.
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { config } from "../../config";
const DocumentTitle = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        const segment = pathname.split("/").filter(Boolean).at(-1);
        const title =
            pathname === "/"
                ? "Shop"
                : segment?.replaceAll("-", " ") || "Page not found";
        document.title = `${title.replace(/\b\w/g, (letter) => letter.toUpperCase())} | ${config.website.name}`;
    }, [pathname]);
    return null;
};
export default DocumentTitle;
