# Signal Analytics: Data Grid Explorer

- Production URL: [https://05-analytics-data-grid.vercel.app](https://05-analytics-data-grid.vercel.app)
- Project folder: [02-react-lab/05-analytics-data-grid](.)
- Project README: [02-react-lab/05-analytics-data-grid/README.md](README.md)

Signal Analytics is a frontend learning app for exploring campaign performance in a compact analytics workspace. It is aimed at React learners and product analysts who want to study filtering, pagination, sorting, cached data, and shareable reports. The main workflow is to narrow the sample data, inspect a row, and export the visible records.

## Routes

- `/` opens the analytics workspace.
- `/guide` explains the implemented workflows, React concepts, source files, and demo limits.

## Features

- Deterministic local sample data with 480 stable records across four categories.
- Sortable columns, category and status filters, date range, and campaign or ID search.
- URL-backed filters, sort direction, page, page size, and selected row. Reload and browser navigation restore the current view.
- Server-style pagination over a delayed fake service, with TanStack Query caching, background refresh, retry, stale results, loading, empty, and error states.
- Row details in an accessible dialog and CSV export for the currently visible page.
- On-demand lazy chart section with a Suspense fallback and a local error boundary.
- Responsive layout, keyboard focus indicators, reduced-motion support, and a table that scrolls within its own surface on narrow screens.
- A Test error control that intentionally fails one refresh so the error and retry flow can be explored.

## Technology and concepts

- React 19, JSX, Vite, and JavaScript.
- React Router for the analytics and guide routes and URL search parameters.
- TanStack Query for cache keys, stale data, refetch, retry, and request cancellation.
- `useDeferredValue` for responsive search, `useTransition` for URL updates, `lazy` and `Suspense` for the chart chunk, and React `Profiler` measurements for table renders during local development.
- A compound `DataGrid.Pagination` component and a render-prop `QueryActivity` component show two reusable composition patterns.
- CSS Modules scope page and component styling. Browser APIs create the CSV download, and `Intl` formats display values.
- ESLint and Vite provide source checks and the production build.

The in-app [Project guide](src/pages/projectGuide/index.jsx) contains the detailed beginner explanation and source coverage map.

## Local development

Run these commands from this project folder:

```bash
npm install
npm run dev
```

Check source and build the app with:

```bash
npm run lint
npm run build
```

## Demo limits

This app has no backend, user accounts, real analytics connection, or persistent user data. Its fake API and deterministic generated records run in the browser. The sample request delay and one-shot failure control exist to make loading, stale data, and recovery behavior visible. Pagination keeps the rendered table small, so virtualization is not included.

## Screenshots

### Analytics workspace

![Analytics workspace overview](screenshots/overview.png)

### Filtered report

![Filtered campaign report](screenshots/filtered-report.png)

### Record details

![Campaign record details dialog](screenshots/record-details.png)

### Revenue chart

![Revenue chart](screenshots/revenue-chart.png)

### Project guide

![Beginner friendly project guide](screenshots/project-guide.png)

### Mobile layout

![Analytics workspace on a mobile screen](screenshots/mobile.png)

## Deployment

The production app is deployed at [https://05-analytics-data-grid.vercel.app](https://05-analytics-data-grid.vercel.app). The production URL was checked with an unauthenticated HTTP request and returned status 200. Vercel Standard Protection remains enabled for deployment URLs. Git integration is not connected, so future production updates must be deployed with the Vercel CLI.
