# Current - Weather and Currency Dashboard

Current is a responsive React dashboard for learners and everyday users who want a quick city forecast, favorite places, and a recent currency reference rate in one place. Its weather and conversion workflows show how a React app coordinates with external services while keeping loading, empty, error, and retry states understandable.

## Project links

- Production URL: [https://02-weather-currency-dashboard.vercel.app](https://02-weather-currency-dashboard.vercel.app)
- Project folder: [02-react-lab/02-weather-currency-dashboard](./)
- Project README: [02-react-lab/02-weather-currency-dashboard/README.md](README.md)
- In-app beginner guide: [Project guide](https://02-weather-currency-dashboard.vercel.app/#project-guide)

## Sections

This is a single-page app with in-page sections, not separate routes.

- Weather: `/#weather`
- Currency: `/#currency`
- Project guide: `/#project-guide`

## What it does

- Search city names with debounced geocoding and choose a matching location.
- View current temperature, feels-like temperature, humidity, wind, precipitation, and a five-day forecast.
- Save up to eight favorite locations in browser storage, switch between them, or remove them.
- Convert an amount across nine supported currencies, swap the selected currencies, and see the rate date.
- Retry failed requests and cancel obsolete requests so an older response cannot replace the latest selection.
- Adapt the layout to mobile screens and show the browser's online status.

## React and web concepts covered

| Area | What this project demonstrates |
| --- | --- |
| React fundamentals | React 19, JSX, function components, props, controlled forms, state, and conditional rendering |
| Effects and cleanup | `useEffect`, dependency lists, `AbortController`, request cancellation, and safe cleanup under `StrictMode` |
| Custom Hooks | `useFetch`, `useDebounce`, `useLocalStorage`, and `useOnlineStatus`, with `useDebugValue` labels |
| Browser APIs | `fetch`, local storage, online/offline events through `useSyncExternalStore`, and `Intl.NumberFormat` |
| Data handling | Service modules, query construction, response normalization, validation, currency conversion, and error recovery |
| UI quality | Responsive CSS Modules, accessible labels and status messages, keyboard focus, reduced motion, and empty/error states |
| Tests and tooling | Node's built-in test runner, ESLint, Vite, and a production build |

The in-app Project guide explains these concepts in beginner-friendly language and maps each one to the source files that implement it.

## Data sources and limitations

- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) provides city search results.
- [Open-Meteo Forecast API](https://open-meteo.com/en/docs) provides current conditions and daily forecast data.
- [Frankfurter](https://frankfurter.dev/) provides reference currency rates. Rates can update on working days and are not live market quotes or financial advice.

These public APIs do not require an app key for this project. Forecast and exchange-rate availability depends on the providers and the browser's connection. Favorites are stored in the current browser only. There is no account, backend, cross-device sync, or financial transaction feature.

## Run locally

Use Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Checks

```bash
npm test
npm run lint
npm run build
```

The service tests cover successful and empty responses, errors, retry behavior, cancellation signals, API response mapping, and currency conversion.

## Screenshots

The screenshots below show the responsive interface and its retry feedback. The capture environment could not reach Open-Meteo or Frankfurter, so those captures show the app's real unavailable states rather than fabricated weather or rate values.

| View | Screenshot |
| --- | --- |
| Desktop dashboard | ![Current desktop dashboard overview](screenshot.png) |
| Weather section and retry state | ![Weather section with a retry action](screenshots/weather.png) |
| Currency form and retry state | ![Currency converter with a retry action](screenshots/currency.png) |
| Beginner project guide | ![In-app project guide and coverage map](screenshots/project-guide.png) |
| Mobile layout | ![Current dashboard on a mobile viewport](screenshots/mobile.png) |

## Deployment

The production project is named `02-weather-currency-dashboard`. Its stable production URL is listed above. Standard Protection is enabled, and the stable URL was verified with an unauthenticated HTTP request.
