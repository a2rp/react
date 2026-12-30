/**
 * File: DocumentTitle.jsx
 * Purpose: Keep the browser tab title aligned with the current library route.
 */
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { patternBySlug } from "../data/patterns.js";

const DocumentTitle = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        const patternSlug = pathname.startsWith("/patterns/")
            ? pathname.split("/").at(-1)
            : "";
        const pattern = patternBySlug(patternSlug);
        const pageName = pattern?.name ?? pathname.split("/").at(-1);
        document.title = pathname === "/" ? "Openform | Accessible patterns" : `${pageName} | Openform`;
    }, [pathname]);

    return null;
};

export default DocumentTitle;
