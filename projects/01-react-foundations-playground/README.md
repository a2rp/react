# React Foundations Playground

React Foundations Playground is a small, interactive storefront preview for people starting to learn React. It shows how JavaScript data becomes reusable interface components, and how props, children, events, and state work together in a real page.

The app helps beginners connect the first React concepts to visible behavior: visitors can save sample items, open their details, and follow the source map in the in-app Project guide. It is a frontend learning demo with local sample data. It has no account, checkout, backend, or persistent storage.

## Route

| Route | Purpose |
| --- | --- |
| `/` | The complete one-page app. Header links smoothly scroll to the Foundations, Live preview, and Project guide sections. |

The project uses same-page section anchors and does not install or use React Router.

## Working features

- Responsive page with smooth section navigation and a mobile dropdown menu.
- Four short examples for JSX, components, props and children, and state-driven UI.
- Product cards rendered from an array with stable React keys.
- Save and unsave sample items, with the saved count updated from React state.
- Open and close product details with an accessible disclosure button.
- Conditional availability labels and composed child content.
- An in-app Project guide that explains the purpose, workflow, source files, and demo limits.
- Back-to-top button after scrolling down the page.
- Shared favicon, header logo, and social preview assets.

## React concepts and source map

| Concept | Source | How the app uses it |
| --- | --- | --- |
| `createRoot` and `StrictMode` | `src/main.jsx` | Mounts the React app and checks for common development issues. |
| Component composition | `src/App.jsx` | Combines the header, page, guide, footer, and Back-to-top button. |
| JSX, fragments, and page structure | `src/pages/FoundationsPage.jsx` | Describes the page UI and groups related elements without unnecessary wrapper elements. |
| Props and children | `src/components/app/ProductCard.jsx` | Receives product data and callbacks as props, then renders optional content passed through `children`. |
| State and event handlers | `src/pages/FoundationsPage.jsx` and `ProductCard.jsx` | The page owns saved-item state. Each card owns the open or closed state for its detail panel. |
| Conditional rendering | `FoundationsPage.jsx` and `ProductCard.jsx` | Availability, saved labels, the child note, and details change with current values. |
| Lists and keys | `src/pages/FoundationsPage.jsx` | Maps concept cards, navigation items, and products using stable IDs or values as keys. |
| Same-page navigation | `src/components/app/SiteHeader.jsx` | Uses section IDs, smooth scrolling, and a mobile menu that closes after a section is chosen. |
| Effects and browser events | `src/components/app/BackToTopButton.jsx` | Watches scroll position and removes its scroll listener during cleanup. |

The in-app Project guide shows how the page passes product data and actions into each reusable card.

## Technology

- React 19 with function components and hooks.
- Vite for the development server and production build.
- React Icons for compact interface and footer icons.
- Plain CSS for layout, responsive behavior, focus styles, and reduced-motion support.

## Screenshots

These screenshots show the app at a normal viewport size. The mobile images use a narrow viewport rather than a long page capture.

![React Foundations Playground overview](screenshots/01-overview.png)
The overview introduces the component flow and the page sections.

![React concept cards](screenshots/02-react-foundations.png)
The foundations section connects JSX, components, props, children, and state to small examples.

![Storefront with a saved item and expanded details](screenshots/03-storefront-preview.png)
The storefront shows the saved count, an active save button, and an expanded details panel.

![Mobile layout](screenshots/04-mobile-layout.png)
The hero and component-flow illustration adapt to a narrow screen.

![Project guide](screenshots/05-project-guide.png)
The guide explains the app, its workflow, the technologies, and the source files.

![Mobile navigation menu](screenshots/06-mobile-navigation.png)
The accessible mobile menu provides the same section links as desktop navigation.

## Run locally

```bash
npm install
npm run dev
```

Run the available checks from this project folder:

```bash
npm run lint
npm run build
```

## Deployment

Production site: [https://01-react-foundations-playground.vercel.app](https://01-react-foundations-playground.vercel.app)

The stable production domain is publicly reachable. Vercel Standard Protection keeps preview and unique deployment URLs protected.

## Repository paths

- Project folder: [projects/01-react-foundations-playground/](../01-react-foundations-playground/)
- Project README: [projects/01-react-foundations-playground/README.md](../01-react-foundations-playground/README.md)

## License

This project uses the same MIT license as the parent React repository. See [LICENSE](LICENSE).
