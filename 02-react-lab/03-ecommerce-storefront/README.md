# Still & Form | E-commerce Storefront

Still & Form is a small, responsive sample shop for people learning how a React storefront works. Shoppers can explore thoughtful everyday objects, find products with shareable filters, build a persistent bag, and walk through a validated checkout. The final order is simulated so this project can teach application state and navigation without taking payment or sending customer details to a server.

## Project links

- Project folder: [`02-react-lab/03-ecommerce-storefront`](./)
- Project README: [`02-react-lab/03-ecommerce-storefront/README.md`](./README.md)
- In-app beginner guide: open **Our approach** in the header or visit `/guide`.
- Production URL: [https://03-ecommerce-storefront.vercel.app](https://03-ecommerce-storefront.vercel.app). The stable production URL is public; preview deployments are protected with Vercel Authentication.

## Routes and shopper workflow

| Route                  | What it does                                                                                                             |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `/`                    | Search, filter by category, sort, and browse the local catalog. Search and filters live in the URL.                      |
| `/products/:productId` | Read one product description, choose a quantity, and add it to the bag. Unknown product IDs show an explanatory message. |
| `/cart`                | Review items, update quantities, remove items, and see a derived subtotal or a useful empty state.                       |
| `/checkout/shipping`   | Enter and validate delivery details for the current demo session.                                                        |
| `/checkout/review`     | Confirm the bag and delivery address before creating a simulated order.                                                  |
| `/checkout/complete`   | Show a local confirmation reference and explain that no payment was taken.                                               |
| `/guide`               | Learn how the app's workflows map to the React code.                                                                     |
| Any unknown route      | Show a friendly not-found page with a route back to the shop.                                                            |

## Working features

- Six locally illustrated sample products with category, description, rating, and price.
- Search, category filters, and price sorting synchronized to URL query parameters. Reload, share, and browser history preserve the selected view.
- Product detail pages with quantity controls, add-to-bag feedback, and a return path to the collection.
- A reducer-driven cart with add, quantity, remove, clear, item count, and derived subtotal behavior.
- Cart contents restored from localStorage. Optimistic updates make quantity and remove controls respond immediately.
- A nested two-step checkout layout with accessible form labels, inline validation errors, back navigation, and pending button feedback.
- Delivery details retained in sessionStorage while the checkout is open. The mock order summary is also session-only.
- Responsive layouts, keyboard focus states, reduced-motion support, locally stored product art, and a not-found route.

## React and browser concepts in the app

| Concept                                   | Source                                                                                                       | Beginner-friendly explanation                                                                                                                                                            |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared layout and nested routes           | `src/App.jsx`, `src/AppRoutes.jsx`, `src/components/CheckoutLayout.jsx`                                      | The shell stays on screen as pages change. The checkout parent owns its progress steps, while an `Outlet`-style nested route renders delivery or review content.                         |
| Lazy route loading                        | `src/AppRoutes.jsx`, `src/components/Loading.jsx`, `src/index.css`                                            | Each page is loaded when its route is visited. Suspense shows a centered spinner while a page module loads.                                                                              |
| URL state and route parameters            | `src/pages/home/index.jsx`, `src/pages/productDetail/index.jsx`                                              | Search and filters are saved as query parameters. A product ID in the route selects the matching catalog record.                                                                         |
| Reducer and Context                       | `src/context/CartProvider.jsx`                                                                               | The reducer describes each valid cart change in one place. Context lets the header, product page, and cart read or change the same cart without passing it through unrelated components. |
| Derived values and optimistic UI          | `src/context/CartProvider.jsx`, `src/pages/cart/index.jsx`                                                   | Count and subtotal are calculated from cart items. `useOptimistic` temporarily updates the visible list while the real reducer state catches up.                                         |
| React 19 form actions                     | `src/pages/shipping/index.jsx`, `src/pages/review/index.jsx`                                                 | `useActionState` runs validation or the demo confirmation action. A child submit button reads pending status through `useFormStatus`.                                                    |
| Browser storage                           | `src/context/CartProvider.jsx`, `src/pages/shipping/index.jsx`, `src/pages/review/index.jsx`                 | localStorage keeps the cart across reloads. sessionStorage keeps checkout-only details for the current browser session. Neither store is a secure account or order database.             |
| Composition and reusable UI               | `src/components/ProductCard.jsx`, `src/components/storeHeader/index.jsx`, `src/components/footer/index.jsx`  | Product cards, navigation, footer, and checkout shell are separate components with focused responsibilities.                                                                             |
| CSS Modules and responsive design         | `src/pages/*/styles.module.css`, `src/components/*/styles.module.css`, `src/App.module.css`, `src/index.css` | Page and component styles stay scoped. `index.css` is limited to the reset and root sizing; the app's layout and visual styling live in modules.                                         |
| Local illustrations and document metadata | `public/products/`, `public/favicon.ico`, `public/logo.png`, `public/preview.png`, `index.html`              | Product art and shared brand assets are served by the project itself. The document includes the favicon and social preview metadata.                                                     |

## Stack and important files

- JavaScript and JSX only, React 19, React DOM, React Router, React Icons, and Vite.
- `src/data/products.js` is the sample catalog source.
- `src/config.js` holds the storefront name, description, and shared brand asset paths.
- `src/pages/guide/index.jsx` and its CSS module make the beginner guide part of the app.
- `eslint.config.js` defines lint checks; `vercel.json` configures client-side route fallback on Vercel. Production builds run `npm run build` and publish `dist`.
- Vercel project: `03-ecommerce-storefront`. Production uses the stable URL above, while preview deployments use Standard Vercel Authentication. GitHub automatic deployments are not connected.
- The project uses the same MIT license as the parent React repository.

## Screenshots

Desktop collection and responsive layout:

![Still & Form desktop collection](screenshot.png)

![Still & Form mobile collection](screenshots/mobile-catalog.png)

Product and bag states:

![Product detail and quantity control](screenshots/product-detail.png)

![Empty bag state](screenshots/empty-cart.png)

![Bag with sample items](screenshots/cart-with-items.png)

Checkout and learning guide:

![Delivery form](screenshots/delivery-form.png)

![Order review](screenshots/checkout-review.png)

![Simulated order confirmation](screenshots/order-confirmation.png)

![Beginner project guide](screenshots/project-guide.png)

## Run and check locally

```bash
npm install
npm run dev
```

Useful checks:

```bash
npm run lint
npm run build
npm run preview
```

## Demo limits

This project is a frontend learning demo, not a production store. Products and prices are sample data. It has no backend, inventory service, user accounts, tax calculation, email delivery, real shipping label, or payment integration. Delivery details and the mock order remain in the current browser session, and no card details are collected.

The production deployment is ready and the stable URL is publicly accessible. Preview deployments use Standard Vercel Authentication. Deployment was made with the Vercel CLI; GitHub automatic deployments are not connected.
