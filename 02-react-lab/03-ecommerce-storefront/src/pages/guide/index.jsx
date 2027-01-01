// index.jsx - teaches beginners how this storefront uses React and browser APIs.
import { NavLink } from "react-router-dom";
import { FiArrowUpRight, FiBookOpen } from "react-icons/fi";
import styles from "./styles.module.css";

const sections = [
    {
        title: "Browse and share a collection",
        files: "src/pages/home/index.jsx · src/pages/home/styles.module.css · src/data/products.js",
        text: "The home page filters six local products by search text and category, then sorts the result by price. Those choices are stored in the URL query string with useSearchParams. That makes a filtered view linkable and lets the browser Back and Forward buttons restore earlier choices.",
    },
    {
        title: "Keep cart changes understandable",
        files: "src/context/CartProvider.jsx · src/pages/cart/index.jsx",
        text: "CartProvider gives distant pages the same cart through createContext and useContext. A useReducer function describes the allowed changes: add, set quantity, remove, and clear. Subtotal and item count are calculated from those records instead of stored as duplicate state. localStorage keeps only cart items after a refresh. useOptimistic lets a cart control respond immediately while the reducer update is being applied.",
    },
    {
        title: "Move through routes",
        files: "src/main.jsx · src/App.jsx · src/AppRoutes.jsx · src/components/storeHeader/index.jsx · src/components/CheckoutLayout.jsx",
        text: "BrowserRouter enables client-side URLs. NavLink provides accessible links and active navigation. The checkout routes are children of one layout, so its progress indicator stays shared while an Outlet renders delivery or review content. Page components are lazy-loaded, and the Suspense fallback is keyed by pathname so it resets on navigation.",
    },
    {
        title: "Validate delivery with React 19",
        files: "src/pages/shipping/index.jsx · src/pages/review/index.jsx",
        text: "The delivery form uses useActionState to run validation and return field errors. Its submit button reads useFormStatus to show its pending state. A valid address is kept in sessionStorage only for the current checkout session, then shown on the review page. The confirm action stores a mock order summary. No card number or real payment is requested.",
    },
    {
        title: "Use local art and responsive styles",
        files: "public/products/*.svg · src/pages/*/styles.module.css · src/index.css",
        text: "Every product illustration is stored with the app and works without a remote image service. CSS Modules keep page and component styling scoped. The layouts reflow for narrow screens, form labels remain visible to assistive technology, controls have keyboard focus states, and reduced-motion preferences shorten transitions.",
    },
    {
        title: "See the tools behind the app",
        files: "package.json · vite.config.js · eslint.config.js · index.html",
        text: "The project uses JavaScript and JSX with React 19, React DOM, React Router, React Icons, and Vite. ESLint checks the source and Vite creates a production build. There is no separate automated test suite in this project, so the route and workflow checks are manual.",
    },
    {
        title: "Know the demo boundaries",
        files: "package.json · README.md · vercel.json",
        text: "This is a browser-only learning storefront. Product records are sample data; shipping details and demo order information stay in sessionStorage; cart contents stay in localStorage. There is no server, inventory check, tax calculation, account system, email delivery, or payment processing. A refresh after the confirmation may not represent a permanent order.",
    },
];

const Guide = () => (
    <article className={styles.guide}>
        <header className={styles.intro}>
            <p className={styles.eyebrow}>
                <FiBookOpen aria-hidden="true" /> THE PROJECT GUIDE
            </p>
            <h1>
                A small shop,
                <br />
                <em>from first click to order.</em>
            </h1>
            <p>
                Still & Form is a beginner-friendly demo storefront for people
                learning how product browsing, cart state, and checkout steps
                fit together in a React app. It gives a shopper one clear path
                from finding an object to reviewing a simulated order.
            </p>
            <NavLink to="/">
                Try the storefront <FiArrowUpRight aria-hidden="true" />
            </NavLink>
        </header>

        <section className={styles.flow}>
            <h2>What the shopper can do</h2>
            <ol>
                <li>Search, filter, and sort the collection.</li>
                <li>Open a product, choose a quantity, and add it to a bag.</li>
                <li>
                    Adjust quantities or remove items, then see the subtotal
                    update.
                </li>
                <li>
                    Enter and validate delivery details, go back to edit them,
                    and review the order.
                </li>
                <li>Place a simulated order and see a confirmation state.</li>
            </ol>
        </section>

        <section className={styles.coverage}>
            <p className={styles.eyebrow}>WHAT THIS PROJECT PRACTICES</p>
            <h2>Concepts mapped to the code</h2>
            <div className={styles.cards}>
                {sections.map((section) => (
                    <article className={styles.card} key={section.title}>
                        <h3>{section.title}</h3>
                        <p>{section.text}</p>
                        <code>{section.files}</code>
                    </article>
                ))}
            </div>
        </section>

        <aside className={styles.limit}>
            <strong>Demo boundary</strong>
            <p>
                This app does not sell real goods and does not send customer
                information to a server. Its sample product and order data are
                for React practice only.
            </p>
        </aside>
    </article>
);

export default Guide;
