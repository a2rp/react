/**
 * File: config.js
 * Purpose: Keep the app identity and lazy route definitions in one small configuration file.
 */
const routes = [
    {
        path: "/",
        label: "Overview",
        load: () => import("./pages/home/index.jsx"),
    },
    {
        path: "/library/:categorySlug",
        label: "Component library",
        load: () => import("./pages/category/index.jsx"),
    },
    {
        path: "/patterns/:patternSlug",
        label: "Pattern example",
        load: () => import("./pages/patternDetail/index.jsx"),
    },
    {
        path: "/guide",
        label: "Project guide",
        load: () => import("./pages/projectGuide/index.jsx"),
    },
];

export const config = {
    website: {
        name: "Openform",
        description: "An accessible React component library and learning demo.",
    },
    routes,
};
