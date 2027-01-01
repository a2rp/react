// products.js - local catalog records used by browse, detail, and cart views.
export const products = [
    {
        id: "stoneware-cup",
        name: "Everyday stoneware cup",
        category: "Kitchen",
        price: 28,
        rating: 4.9,
        image: "/products/stoneware-cup.svg",
        description:
            "A hand-finished cup with a comfortable curved handle and a softly speckled glaze.",
        details: [
            "Hand-finished stoneware",
            "12 oz capacity",
            "Dishwasher safe",
        ],
    },
    {
        id: "linen-tote",
        name: "Market linen tote",
        category: "Carry",
        price: 42,
        rating: 4.8,
        image: "/products/linen-tote.svg",
        description:
            "A roomy everyday carryall made for the market, the library, and everything between.",
        details: [
            "Reinforced cotton handles",
            "Interior slip pocket",
            "Machine washable",
        ],
    },
    {
        id: "arc-lamp",
        name: "Arc table lamp",
        category: "Home",
        price: 118,
        rating: 4.9,
        image: "/products/arc-lamp.svg",
        description:
            "A warm, considered light for reading corners and late evening rituals.",
        details: [
            "Powder-coated steel",
            "Warm LED bulb included",
            "Dimmable touch switch",
        ],
    },
    {
        id: "soft-throw",
        name: "Woven cotton throw",
        category: "Home",
        price: 86,
        rating: 4.7,
        image: "/products/soft-throw.svg",
        description:
            "A breathable woven layer with a relaxed texture and a gentle fringe.",
        details: [
            "100% cotton",
            "Reversible woven pattern",
            "Made in small batches",
        ],
    },
    {
        id: "daily-bottle",
        name: "Insulated daily bottle",
        category: "Carry",
        price: 36,
        rating: 4.8,
        image: "/products/daily-bottle.svg",
        description:
            "A balanced, easy-to-carry bottle that keeps your daily drink close at hand.",
        details: [
            "Double-wall stainless steel",
            "Keeps drinks cold for 24 hours",
            "Leak-resistant lid",
        ],
    },
    {
        id: "oak-tray",
        name: "Solid oak catchall",
        category: "Home",
        price: 54,
        rating: 4.6,
        image: "/products/oak-tray.svg",
        description:
            "A smooth wooden landing spot for keys, coins, and small everyday objects.",
        details: [
            "Responsibly sourced oak",
            "Rounded hand-sanded edges",
            "Natural oil finish",
        ],
    },
];
export const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
];
export const findProduct = (productId) =>
    products.find((product) => product.id === productId);
