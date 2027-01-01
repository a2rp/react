// projectGuide/index.jsx - explains what the dashboard demonstrates and where it lives in the code.
import styles from "./styles.module.css";

const COVERAGE = [
    {
        title: "React and request lifecycle",
        body: "React 19, JSX, function components, props, controlled inputs, and state live across the page and focused components. StrictMode in src/main.jsx intentionally checks effect setup and cleanup in development. src/hooks/useFetch.js uses useEffect, AbortController, and an active-request guard so a changed city cannot replace the latest forecast with an older response.",
    },
    {
        title: "Custom Hooks and browser APIs",
        body: "src/hooks/useDebounce.js clears its timer when a query changes or the component unmounts. src/hooks/useLocalStorage.js restores and saves favorites, validates saved data, and handles storage failures. src/hooks/useOnlineStatus.js uses useSyncExternalStore for browser online and offline events. The custom Hooks expose short labels with useDebugValue. This app does not need useEffectEvent because its Effects do not call changing non-reactive callbacks.",
    },
    {
        title: "Weather workflow and external data",
        body: "src/components/citySearch/ searches place names after a short debounce. src/services/weatherService.js builds geocoding and forecast URLs and maps API responses before the UI renders them. Weather requests include current conditions and five local forecast days. Search and forecast requests can be cancelled, show loading, empty, and error states, and can be retried.",
    },
    {
        title: "Currency workflow",
        body: "src/components/currencyConverter/ keeps amount and currency fields controlled, swaps the selected currencies, and derives the converted amount from a fetched reference rate. src/services/currencyService.js maps the rate response and formats the result. Frankfurter rates are reference rates, not a promise of a live market price or a financial quote.",
    },
    {
        title: "State, accessibility, and responsive behavior",
        body: "src/pages/home/index.jsx owns the active place and saved favorites. Favorites persist only in this browser. Controls have labels and keyboard focus, search and async feedback use status announcements, the mobile header opens a small section menu, and CSS Modules adapt the dashboard to narrow screens. Reduced-motion preferences are respected.",
    },
    {
        title: "Tests and project limits",
        body: "Node's built-in test runner checks request success, empty results, errors, retry attempts, abort-signal forwarding, API mapping, and currency math. ESLint and Vite provide lint and production build checks. This is a browser-only learning project with no user account, backend, API key, financial execution, or cross-device favorites.",
    },
];

export const ProjectGuide = () => (
    <section className={styles.guide} id="project-guide" aria-labelledby="guide-heading">
        <div className={styles.guideIntro}>
            <span className={styles.eyebrow}>PROJECT GUIDE</span>
            <h2 id="guide-heading">What this dashboard teaches</h2>
            <p>
                Current is a small weather and currency dashboard for people who want a quick city forecast and a simple way to compare currencies.
                It demonstrates how a React interface can synchronize with two public data services while keeping waiting, empty, error, and retry states clear.
            </p>
        </div>

        <div className={styles.coverageGrid}>
            {COVERAGE.map((item, index) => (
                <article className={styles.coverageCard} key={item.title}>
                    <span className={styles.coverageNumber}>{String(index + 1).padStart(2, "0")}</span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                </article>
            ))}
        </div>

        <div className={styles.sources}>
            <h3>Data sources and limits</h3>
            <p>
                City lookup and forecast data come from Open-Meteo. Currency reference rates come from Frankfurter and can be updated only on working days.
                Both are public services without an app API key. If either service is offline, the dashboard keeps its last visible controls and offers a retry.
            </p>
            <div className={styles.sourceLinks}>
                <a href="https://open-meteo.com/en/docs/geocoding-api" target="_blank" rel="noopener noreferrer">Open-Meteo geocoding docs</a>
                <a href="https://open-meteo.com/en/docs" target="_blank" rel="noopener noreferrer">Open-Meteo forecast docs</a>
                <a href="https://frankfurter.dev/" target="_blank" rel="noopener noreferrer">Frankfurter API docs</a>
            </div>
        </div>
    </section>
);

export default ProjectGuide;
