# 03 — Multi-Step E-Commerce Storefront

## Project overview

Build a realistic storefront with a catalog, product details, a persistent cart, and a multi-step checkout. Keep checkout simulated: this project is for React state and navigation practice, not for handling real payments or sensitive customer data.

## What the user can do

- Browse products by category and search/filter/sort the catalog.
- Open a product detail route and select options such as size or quantity.
- Add products to a cart, adjust quantities, remove items, and see a calculated subtotal.
- Keep cart state through reloads and navigate between cart and checkout.
- Complete a validated shipping and review flow with back/next navigation.
- See a confirmation screen and a useful empty-cart state.

## React concepts to demonstrate

- `useReducer` for explicit cart and checkout transitions with pure reducer functions.
- `createContext` / `useContext` for shared cart state, while avoiding putting every state value in one broad context.
- State lifting, composition, and choosing state ownership deliberately.
- React Router dynamic routes, nested layouts and `<Outlet>`, route parameters, search params, and programmatic navigation.
- `NavLink` for navigation state and accessible route links.
- URL state for shareable category/search filters and browser back/forward behavior.
- Controlled forms, validation, and derived totals; never store values that can be calculated reliably.
- `useActionState`, `useFormStatus`, and `useOptimistic` as a separate React 19 form-action exercise where supported by the chosen setup.

## Suggested route map

- `/` — product catalog.
- `/products/:productId` — product detail.
- `/cart` — cart review.
- `/checkout/shipping` — shipping form.
- `/checkout/review` — order review.
- `/checkout/complete` — simulated confirmation.

## Build sequence

1. Build a static catalog and product detail views.
2. Add URL-backed filters and nested routes.
3. Add the reducer-driven cart and persistence.
4. Build checkout steps with validation and recoverable navigation.
5. Add optimistic interactions and pending states where appropriate.
6. Add tests for route transitions, cart rules, and checkout validation.

## Completion checks

- Directly loading a valid product URL works; unknown IDs show a not-found view.
- Cart quantities and totals remain correct after edits and reloads.
- Back/forward navigation and URL filters behave predictably.
- Checkout validates each step and cannot accidentally submit an incomplete order.
- No real payment credentials or sensitive customer information are collected.
