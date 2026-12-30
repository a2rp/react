# Routing and App Shell

Waypoint is a small community operations workspace for volunteer coordinators and local groups. It puts shared spaces, people, and next steps behind a consistent navigation shell. A visitor can open a workspace, review its overview, and filter its activity without losing the shared page frame.

This is a frontend-only learning demo. It uses sample records from source code, keeps the last selected workspace in memory, and does not include accounts or server persistence.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Community overview and recently selected workspace |
| `/workspaces` | List of the available community spaces |
| `/workspaces/:workspaceSlug` | Nested overview for one workspace, selected by route parameter |
| `/workspaces/:workspaceSlug/activity?q=west&status=open` | Workspace activity filtered by URL search parameters |
| `/guide` | Project description, workflow, React concepts, and source map |
| Any other path | Not-found page with a return link |

## Working features

- The shared sidebar, header, and two-row footer remain in place as the route content changes.
- Desktop navigation stays fixed. A compact mobile menu exposes the same routes and closes after navigation.
- Workspace cards open routes that read their `workspaceSlug` parameter. Each workspace has nested Overview and Activity routes.
- Selecting a workspace updates the overview's in-memory quick-return card. That selection resets after a page refresh.
- Activity search and status filters update the `q` and `status` URL parameters. Reloading or sharing a filtered URL restores the same results.
- Route screens load lazily inside a pathname-keyed `Suspense` boundary. Loading, route errors, and unknown paths have distinct recovery UI.
- Route changes return the page to the top. A floating Back to top button appears after scrolling.

## React and routing guide

1. `src/main.jsx` creates the React root and wraps the app in `BrowserRouter`, which enables client-side route matching.
2. `src/App.jsx` composes the persistent shell and owns the last selected workspace with `useState`. It passes that value and its update function to the route layer.
3. `src/AppRoutes.jsx` registers the screens with `Routes` and `Route`. `React.lazy` splits the route components, and `Suspense` shows the shared loading fallback while a screen loads. Its boundary is keyed by pathname so a route change starts a fresh loading state.
4. `src/pages/workspaceLayout/index.jsx` reads `workspaceSlug` with `useParams`, renders the shared workspace heading and tabs, then places the selected workspace into a nested `Outlet` context for its child screens.
5. `src/pages/workspaceActivity/index.jsx` reads and updates URL filters with `useSearchParams`. `useMemo` derives the visible updates from the workspace data and the current query values.
6. `errorElement` in the React Router route tree renders `src/pages/routeError/` for loader, route, or lazy screen failures. The not-found route handles addresses that do not match a screen.
7. Shared visual patterns such as page headings and workspace cards are composed from small components in `src/components/`. CSS Modules keep each component and page's styles scoped.

## Source map

```text
src/
├── components/
│   ├── footer/
│   ├── goTop/
│   ├── header/
│   ├── headerMenu/
│   ├── loading/
│   ├── pageIntro/
│   ├── workspaceCard/
│   ├── DocumentTitle.jsx
│   └── ScrollToTop.jsx
├── data/workspaces.js
├── pages/
│   ├── home/
│   ├── notFound/
│   ├── projectGuide/
│   ├── routeError/
│   ├── workspaceActivity/
│   ├── workspaceLayout/
│   ├── workspaceOverview/
│   └── workspaces/
├── App.jsx
├── App.module.css
├── AppRoutes.jsx
├── config.js
├── index.css
└── main.jsx
```

`index.css` contains the global reset and document sizing only. Shared layout and theme values are in `App.module.css`; each page and styled component keeps its own `styles.module.css` beside `index.jsx`.

## Run locally

```bash
npm install
npm run dev
```

Run the production checks with:

```bash
npm run lint
npm run build
```

## Screenshots

### Home overview

![Waypoint community overview at desktop size](screenshots/01-home.png)

### Workspace list

![Available community workspaces](screenshots/02-workspaces.png)

### Nested workspace overview

![Neighborhood Garden workspace overview](screenshots/03-workspace-overview.png)

### Activity filtered from URL parameters

![Workspace activity filtered to open updates containing west](screenshots/04-workspace-activity-filtered.png)

### Project guide

![Waypoint project guide and source map](screenshots/05-project-guide.png)

### Not-found page

![Recovery link for an unknown route](screenshots/06-not-found.png)

### Route error page

![Recovery screen for an unknown workspace route parameter](screenshots/07-route-error.png)

### Compact navigation layout

![Waypoint overview at a compact viewport with the mobile navigation control](screenshots/08-mobile-home.png)

## Deployment

The production app is deployed at [https://08-routing-and-app-shell.vercel.app](https://08-routing-and-app-shell.vercel.app). The public production domain was checked without authentication.

- Project folder: [projects/08-routing-and-app-shell/](../08-routing-and-app-shell/)
- Project README: [projects/08-routing-and-app-shell/README.md](./README.md)

## License

MIT. See [LICENSE](./LICENSE).
