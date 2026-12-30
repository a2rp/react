# Northline Supply - Interactive Catalog

Northline Supply is a small field-gear catalog for people comparing a few outdoor essentials before a day out. Visitors can search products, filter by category, sort the results, open an item, and keep a short saved list while they browse. The project uses fictional local data and has no account, checkout, API, or backend. Saved items live in React state and reset when the page refreshes.

## Routes

| Route | Purpose |
| --- | --- |
| `/catalog` | Search, filter, sort, and browse the product list. |
| `/items/:itemId` | Inspect a product selected by its URL parameter and save or remove it. |
| `/saved` | Review saved products or return to the catalog when the list is empty. |
| `/project-guide` | Learn what the demo does, its limits, and where the React concepts appear. |
| Other paths | Show a not-found message with a link back to the catalog. |

## Working features

- Search product names, categories, and short descriptions with a controlled search input.
- Filter the list by Packs, Camp, Trail, or Layers, and clear all filters from an empty result.
- Sort by the featured order, name, or price in either direction.
- Open item details through a URL parameter and return to the catalog from the breadcrumb.
- Save and remove products from cards or item pages; the header count and saved route update together.
- Show useful empty states when no products match or nothing has been saved.
- Return to the top on route changes and show a fixed bottom-right Back-to-top button after scrolling 100px.
- Use responsive navigation on narrow screens, keyboard focus indicators, and reduced-motion preferences.
- Explain the app, workflows, limitations, React concepts, and source files in the in-app Project guide.

## React concepts and source map

| Concept | Source | How the app uses it |
| --- | --- | --- |
| `createRoot` and `BrowserRouter` | `src/main.jsx` | Mount the app and enable client-side routes. |
| Component composition and shared state | `src/App.jsx` | Keep saved IDs in the nearest shared owner and pass the needed data and handlers to pages. |
| Lazy routes and keyed `Suspense` | `src/AppRoutes.jsx` | Load page components separately and reset the route loading boundary after pathname changes. |
| State and event handlers | `src/pages/catalogPage/index.jsx` | Update the search term, active category, and sort choice from controls. |
| Controlled inputs | `src/pages/catalogPage/index.jsx` | Keep search and sort controls in sync with React state. |
| Derived values | `src/pages/catalogPage/index.jsx`, `src/pages/savedItemsPage/index.jsx` | Calculate visible and saved products from the source list and current state. |
| Lists and stable keys | `src/pages/catalogPage/index.jsx`, `src/pages/savedItemsPage/index.jsx` | Render cards using each product's stable ID as the key. |
| Immutable updates and state snapshots | `src/App.jsx` | Add or remove saved IDs with a functional update that returns a new array. |
| Props and one-way data flow | `src/components/app/catalogItemCard/index.jsx` | Receive product data and save actions from the shared state owner. |
| Route parameters | `src/pages/itemDetailPage/index.jsx` | Find the product represented by `/items/:itemId`. |
| Scroll events and reduced motion | `src/components/app/backToTopButton/index.jsx` | Show a fixed bottom-right button after the visitor scrolls 100px, then smoothly return to the top unless reduced motion is preferred. |

The Project guide also serves as the About page. It introduces the catalog, who it is for, how the workflow helps, and where the important React ideas appear.

## Technology

- React 19 for function components, state, event handlers, and interactive rendering.
- React Router for catalog, detail, saved list, and Project guide routes.
- Vite for local development and production builds.
- React Icons for navigation, save actions, ratings, and footer links.
- CSS Modules for page and component styles. A styled component lives in a lowercase-first folder with `index.jsx` and `styles.module.css`; `src/index.css` holds global reset, fonts, theme tokens, and document defaults.

## Screenshots

### Catalog overview

![Northline Supply catalog with search, sorting, category filters, and product cards](screenshots/01-catalog-overview.png)

The catalog brings the search field, sort control, category filters, and product cards into one browse flow.

### Item details

![Ridge Day Pack detail page with product information and save action](screenshots/02-item-detail.png)

The item route reads its product ID from the URL and presents details with a working save action.

### Saved list

![Empty saved list with a link back to the catalog](screenshots/03-saved-items.png)

The saved route explains what to do when the visitor has not saved an item yet.

### Project guide

![Project guide describing the Northline Supply demo and its workflow](screenshots/04-project-guide.png)

The guide describes the app, its demo limits, and the workflow it demonstrates.

### Floating Back-to-top button

![Catalog scrolled down with the fixed Back-to-top button at the bottom-right](screenshots/05-back-to-top.png)

After a modest scroll, the button stays fixed at the bottom-right and returns the page to its top.

### Not-found route

![Not-found route with a clear return link to the catalog](screenshots/06-not-found.png)

Unknown paths show a recovery message and a working route back to the catalog.

## Run locally

Run commands from this project folder:

```bash
npm install
npm run dev
```

Useful checks:

```bash
npm run lint
npm run build
```

## Deployment

Production deployment: [https://02-interactive-catalog.vercel.app](https://02-interactive-catalog.vercel.app)

## Project links

- Project folder: [projects/02-interactive-catalog/](./)
- Project README: [projects/02-interactive-catalog/README.md](README.md)

## License

This project uses the MIT license from the parent React repository. See [LICENSE](LICENSE).
