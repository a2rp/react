// config.js - shared site labels, routes, and brand assets.
export const config = {
    website: {
        name: "Still & Form",
        description: "Thoughtful everyday objects for slower, simpler living.",
    },
    assets: {
        favicon: `${import.meta.env.BASE_URL}favicon.ico`,
        logo: `${import.meta.env.BASE_URL}logo.png`,
        preview: `${import.meta.env.BASE_URL}preview.png`,
    },
    routes: {
        home: "/",
        cart: "/cart",
        shipping: "/checkout/shipping",
        review: "/checkout/review",
        complete: "/checkout/complete",
        guide: "/guide",
    },
};
