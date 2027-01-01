// config.js - defines Signal Analytics identity and its real destinations.
const navigation = [
    { path: "/", label: "Analytics", load: () => import("./pages/home") },
    { path: "/guide", label: "Project guide", load: () => import("./pages/projectGuide") },
];

export const config = {
    name: "Signal Analytics",
    tagline: "A practical data workspace",
    description: "Explore product performance with a filterable analytics data grid.",
    website: { name: "Signal Analytics", description: "A practical data workspace for exploring product performance." },
    assets: {
        favicon: `${import.meta.env.BASE_URL}favicon.ico`,
        logo: `${import.meta.env.BASE_URL}logo.png`,
        preview: `${import.meta.env.BASE_URL}preview.png`,
    },
    navigation,
    routes: navigation,
    settings: { goTopThreshold: 300 },
};
