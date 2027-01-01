# 02 — Live Weather & Currency Dashboard

## Project overview

Build a dashboard that combines weather for saved locations with a currency converter. The app teaches synchronization with external systems, async UI states, cleanup, and reusable custom Hooks. Use documented public APIs or a local mock adapter so development does not depend on a secret key.

## What the user can do

- Search for a city and view current conditions plus a short forecast.
- Save and remove favorite locations and switch between them.
- Convert an amount between supported currencies and see when the exchange rate was updated.
- See clear loading, success, empty, stale-data, and error states.
- Retry failed requests; changing a search while a request is in flight must not show stale results.
- Optionally debounce city search and cache recent results for the current session.

## React concepts to demonstrate

- `useEffect` for external synchronization, correct dependency lists, setup, and cleanup.
- `AbortController` and request cancellation; race-condition prevention and stale response handling.
- Custom Hooks such as `useFetch`, `useDebounce`, and `useLocalStorage`, with clear responsibilities.
- `StrictMode` behavior in development and how to make effects safe to set up and clean up twice.
- `useDebugValue` for a custom Hook label in React DevTools.
- `useEffectEvent` where an effect needs to call logic that reads the latest non-reactive values.
- Separating event-driven work from effects; avoid using effects to calculate derived data.
- Browser online status through `useSyncExternalStore` as an optional enhancement.

## Data and reliability

- Put network calls behind small service functions and keep API response mapping outside UI components.
- Validate and normalize API results before rendering.
- Keep secrets out of client code; use a local mock or a server-side proxy if a provider needs credentials.
- Show the timestamp and source for rates and weather; do not imply data is real-time when the provider updates periodically.
- Use cancellation and safe fallback behavior when the user navigates away or changes the query.

## Build sequence

1. Build the dashboard against local fixture responses.
2. Add one async request and explicit loading/error/empty states.
3. Add cancellation, retries, and rapid-query race-condition protection.
4. Extract and test the reusable fetch/debounce/storage Hooks.
5. Add favorites and currency conversion.
6. Connect a real provider if desired, documenting limits and credentials.

## Completion checks

- Fast successive searches never display results for the wrong city.
- Effects clean up requests, timers, and subscriptions.
- Every async view gives the user a next step when it fails.
- Mocked tests cover success, empty response, failure, retry, and cancellation behavior.
