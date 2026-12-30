// config.js — keeps the product identity, navigation labels, assets, and footer links together.
export const config = {
    website: {
        name: "Waypoint",
        description: "A small community operations workspace.",
        pageTitle: "Waypoint | Community workspace",
    },

    assets: {
        favicon: `${import.meta.env.BASE_URL}favicon.ico`,
        logo: `${import.meta.env.BASE_URL}logo.png`,
        preview: `${import.meta.env.BASE_URL}preview.png`,
    },

    navigation: [
        { path: "/", label: "Overview", icon: "overview" },
        { path: "/workspaces", label: "Workspaces", icon: "workspaces" },
        { path: "/guide", label: "Project guide", icon: "guide" },
    ],

    developer: {
        name: "Ashish Ranjan",
        email: "ash.ranjan09@gmail.com",
        links: {
            portfolio: "https://www.ashishranjan.net/",
            github: "https://github.com/a2rp",
            repositories: "https://github.com/a2rp?tab=repositories",
            linkedin: "https://www.linkedin.com/in/aashishranjan",
            facebook: "https://www.facebook.com/theash.ashish/",
            youtube: "https://www.youtube.com/@ashishranjan-ashz",
            codepen: "https://codepen.io/ash1198",
            email: "mailto:ash.ranjan09@gmail.com",
            donation: "https://a2rp-donation-page.netlify.app/",
            coffee: "https://buymeacoffee.com/a2rp",
            patreon: "https://www.patreon.com/a2rp",
        },
    },

    settings: {
        goTopThreshold: 320,
    },
};
