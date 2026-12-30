# Openform - Accessible Component Library

Openform is a small React component library for developers and learners who need reusable interface patterns with accessibility behavior built in. Menus, forms, status messages, dialogs, and tables often repeat across products; this app provides practical browser examples with clear names, keyboard behavior, and focused notes about the implementation.

This is a frontend learning demo. It uses sample content only, has no backend or account system, and keeps its interaction count in memory. Refreshing the page resets the demo state.

## Project links

- Production URL: [https://07-accessible-component-library.vercel.app](https://07-accessible-component-library.vercel.app)
- Project folder: [projects/07-accessible-component-library/](https://github.com/a2rp/react/tree/main/projects/07-accessible-component-library/)
- Project README: [projects/07-accessible-component-library/README.md](https://github.com/a2rp/react/blob/main/projects/07-accessible-component-library/README.md)

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Overview and category entry points |
| `/library/:categorySlug` | Examples grouped by navigation, forms, feedback, overlays, or data display |
| `/patterns/:patternSlug` | A working example and its accessibility notes |
| `/guide` | Product description, workflows, concepts, and source map |
| Any unmatched path | Not found page |

## Working examples

- **Disclosure menu** - Opens from a named button, exposes `aria-expanded`, closes with Escape, and composes its menu content as children.
- **Keyboard tabs** - Supports Left and Right Arrow, Home, and End keys with roving tab focus.
- **Controlled field** - Keeps the value in React state, uses `useId` for its label and hint, and shows a live preview.
- **Uncontrolled form** - Uses native field state and reads submitted values with `FormData`.
- **Status message** - Announces updates through a polite live region.
- **Confirmation dialog** - Uses `createPortal`, a custom Escape-key hook, initial and return focus, a keyboard focus loop, and explicit confirm/cancel actions. It does not lock or hide the page scrollbar.
- **Sortable table** - Uses semantic table markup and updates `aria-sort` when the name order changes.

The header's interaction count demonstrates shared, in-memory state through Context. The count is intentionally temporary and resets on refresh.

## Project guide

Open the in-app **Project guide** route to read what Openform does, who it is for, its limits, the example workflow, and where each React idea lives in the source. The guide explains reusable components and composition, controlled and uncontrolled form APIs, context, custom hooks, keyboard events, refs, portals, semantic HTML, React Router, and route-level Suspense.

## Source map

- `src/App.jsx` - composes the shared layout around the route content.
- `src/AppRoutes.jsx` and `src/config.js` - lazy route definitions and a pathname-keyed Suspense boundary.
- `src/App.module.css` - app layout and shared document theme.
- `src/components/header/` - desktop and accessible mobile navigation.
- `src/components/categoryCard/` and `src/components/patternCard/` - reusable cards composed on the overview and category routes.
- `src/components/*Example/` - focused, interactive pattern examples.
- `src/components/confirmationDialogExample/` - portal dialog and focus behavior.
- `src/context/LibraryContext.jsx` - shared temporary interaction count.
- `src/hooks/useEscapeKey.js` - reusable Escape-key listener with cleanup.
- `src/components/ScrollToTop.jsx` - scrolls to the top after route changes.
- `src/components/goTop/` - floating back-to-top control.
- `src/pages/` - overview, category, detail, guide, and not-found pages.
- `src/data/patterns.js` - category and example descriptions used by the routes.
- `src/index.css` - global reset and document sizing only. Each styled component and page uses its own CSS Module.

## Screenshots

The screenshots show the main route workflows at a readable desktop size and the overview at a mobile size.

![Openform overview](screenshots/01-overview.png)

The overview introduces the library and links to its pattern groups.

![Navigation component library](screenshots/02-navigation-library.png)

The navigation category presents the disclosure menu and keyboard tabs examples.

![Confirmation dialog pattern](screenshots/03-confirmation-dialog.png)

The dialog example shows its launch control and the notes about keyboard focus behavior.

![Openform project guide](screenshots/04-project-guide.png)

The guide describes the product, workflow, React concepts, and source map.

![Openform not found route](screenshots/05-not-found.png)

Unknown paths show a clear recovery link back to the overview.

![Openform mobile overview](screenshots/06-mobile-overview.png)

The mobile overview uses a compact navigation control and a responsive page layout.

## Run locally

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

The production deployment is available at [https://07-accessible-component-library.vercel.app](https://07-accessible-component-library.vercel.app). The stable production URL and representative deep routes were verified with unauthenticated HTTP requests. Vercel Standard Protection keeps unique deployment URLs protected while the production domain remains public. The Vercel project name is `07-accessible-component-library`.

## License

MIT. See [LICENSE](LICENSE).
