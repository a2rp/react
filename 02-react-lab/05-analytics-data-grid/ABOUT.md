# 05 — Enterprise Analytics & Data Grid Explorer

## Project overview

Build an analytics workspace with a large data table, server-style pagination, sorting, filters, and lazily loaded visualizations. Use generated or public sample data. The goal is to learn boundaries between client UI state and server state, plus how to keep a dense interface responsive.

## What the user can do

- View a paginated table with sortable columns and a page-size control.
- Filter by date range, category, and status; reflect shareable filters in the URL.
- Open a row detail panel and export the visible data as CSV.
- See loading, empty, stale, and error states while data refreshes.
- Open a chart section that loads on demand and provides a fallback while loading.
- Compare cached data with background refresh results and manually retry failures.

## React concepts to demonstrate

- `lazy` and `<Suspense>` for code-splitting the chart and other heavy UI.
- React Router search params for shareable table state.
- TanStack Query (ecosystem) for caching, invalidation, pagination, background refetch, and mutation state.
- `useDeferredValue` or `useTransition` for keeping input responsive during expensive local filtering.
- `useMemo`/`useCallback` only where profiling shows a measurable benefit.
- Compound components for a reusable table API, with render props or HOCs as explicit pattern studies.
- `<Profiler>` and browser performance tools to inspect rendering cost.
- Error Boundaries around independently failing visualizations or data regions.

## Data and scale plan

- Start with a deterministic local data generator and a fake async service with latency and failure options.
- Keep query parameters, sort order, and pagination in a single predictable model.
- Avoid rendering thousands of DOM rows at once; add virtualization as an optional performance extension.
- Use stable row IDs and ensure sorting does not mutate cached data.

## Build sequence

1. Build a table from local fixtures with sorting and filters.
2. Add pagination and URL synchronization.
3. Add a query cache layer and test stale/refresh/error states.
4. Lazy-load charts and measure performance.
5. Add compound table components and compare API ergonomics.
6. Add optional row virtualization and CSV export.

## Completion checks

- Filters and pagination stay consistent through reload and browser navigation.
- Cache invalidation and refresh behavior are explainable and tested.
- Chart code is loaded only when needed.
- The interface remains usable with empty, slow, and failed data responses.
