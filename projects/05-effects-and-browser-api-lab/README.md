# Effects and Browser API Lab

Harborlight is a React learning workspace for seeing how effects connect components to timers, browser events, viewport changes, and requests. It gives React learners a small, hands-on place to inspect effect setup, dependencies, cancellation, and cleanup. The home experience stays a single page, with a separate NotFound page for unknown paths.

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

## Sections and workflows

- **Live monitor** shows a clock updated by an interval effect and cleaned up when the component unmounts.
- **Browser APIs** displays online/offline state, tab visibility, viewport dimensions, and the latest browser event. Turn notices off and trigger an event to see the listener stay subscribed while its callback uses the current preference through `useEffectEvent`.
- **Request lab** loads a delayed, same-origin sample feed. Cancel the request to see the effect clear its timer and abort fetch; run it again to retry. Loading, success, cancellation, and error states are represented.
- **Effect rules** explains setup/cleanup, dependencies, StrictMode development checks, and why render-time derived values do not need effects.
- **Project guide** describes the app’s purpose, concepts, source files, and the limits of the local sample data.

The home page is the single-page browser effects workspace. Unknown paths show a small NotFound page with a link home. The app uses no router; the mobile header opens a section menu, and section navigation scrolls smoothly within the home page. There is no server, account, or persistence layer.

## Routes

- / renders the Home page and its same-page learning sections.
- Any other path renders the NotFound page. The root vercel.json rewrite sends direct requests to the React entry so the app can select NotFound without React Router.

## React and browser concepts

This project uses function components, `useState`, `useEffect`, custom hooks, `useEffectEvent`, dependency arrays, setup and cleanup, StrictMode, event listeners, `setInterval`, the Fetch API, `AbortController`, conditional rendering, and loading/error states. Values derived from current browser state are computed directly during render rather than copied into extra effect-driven state.

## Source map

| File                                                           | Responsibility                                                                                     |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `src/main.jsx`                                                 | Mounts the app under React `StrictMode` and imports global styles.                                 |
| `src/App.jsx`                                                  | Shows the home page or NotFound page based on the current path.                                    |
| `src/pages/home/index.jsx`                                     | Composes focused page components and owns shared display state.                                    |
| `src/pages/home/styles.module.css`                             | Page shell and reduced-motion behavior.                                                            |
| `src/pages/notFound/index.jsx`                                 | Explains an unavailable path and links back to the home page.                                      |
| `src/pages/notFound/styles.module.css`                         | NotFound page layout and responsive styles.                                                       |
| `src/components/siteHeader/index.jsx`                      | Accessible mobile menu and same-page anchor navigation.                                            |
| `src/components/siteHeader/styles.module.css`              | Header, brand, and responsive navigation styles.                                                   |
| `src/components/liveMonitorSection/index.jsx`              | Clock panel and first section of the desk.                                                         |
| `src/components/liveMonitorSection/styles.module.css`      | Clock panel and hero layout.                                                                       |
| `src/components/browserSignalsSection/index.jsx`           | Network, visibility, resize, and notice controls.                                                  |
| `src/components/browserSignalsSection/styles.module.css`   | Browser signal cards and notice toggle styles.                                                     |
| `src/components/requestLabSection/index.jsx`               | Request controls and loading, success, failure, and cancelled states.                              |
| `src/components/requestLabSection/styles.module.css`       | Request panel and its visible states.                                                              |
| `src/components/effectPrinciplesSection/index.jsx`         | Short guide to effect setup, cleanup, and dependencies.                                            |
| `src/components/effectPrinciplesSection/styles.module.css` | Effect principles layout and text styles.                                                          |
| `src/components/projectGuideSection/index.jsx`             | Project description, source map, and demo limits.                                                  |
| `src/components/projectGuideSection/styles.module.css`     | Project guide cards and layout.                                                                    |
| `src/components/sectionHeader/index.jsx`                   | Shared section title and supporting text component.                                                |
| `src/components/sectionHeader/styles.module.css`           | Shared section header typography and responsive layout.                                            |
| `src/components/backToTopButton/index.jsx`                 | Scroll-aware return-to-top control with reduced-motion support.                                    |
| `src/components/backToTopButton/styles.module.css`         | Floating return-to-top button styling.                                                             |
| `src/components/footer/index.jsx`                          | Creator credit and accessible profile and support links.                                           |
| `src/components/footer/styles.module.css`                  | Footer layout, icon links, and tooltips.                                                           |
| `src/hooks/useClock.js`                                        | Starts a one-second interval and clears it during cleanup.                                         |
| `src/hooks/useBrowserSignals.js`                               | Subscribes to connection and visibility events; `useEffectEvent` reads the current notice setting. |
| `src/hooks/useViewportSize.js`                                 | Tracks window dimensions and removes its resize listener on cleanup.                               |
| `src/hooks/useStatusFeed.js`                                   | Owns the delayed same-origin request, retry state, and cancellation cleanup.                       |
| `src/hooks/useBackToTop.js`                                    | Adds and removes the passive scroll listener for the floating control.                             |
| `src/index.css`                                                | Global CSS reset and document/root sizing only.                                                    |
| `public/status-feed.json`                                      | Local sample data requested by the cancellable fetch example.                                      |
| `index.html`                                                   | Page title, responsive metadata, favicon, and social preview metadata.                             |

## Data and effect limits

The feed is a static JSON file served by Vite from the same origin. It is included to demonstrate request state and cancellation, not to report the health of a real service. `navigator.onLine` is a browser hint and does not measure internet quality. No browser setting or request result is saved after refresh.

## Screenshots

### Home page on desktop

![Harborlight home page with its live monitor and browser signal cards](screenshots/home-desktop.png)

### Browser API signals

![Browser network, visibility, viewport, and event signal cards](screenshots/browser-apis.png)

### Cancellable request workflow

![The loaded service status feed and request controls](screenshots/request-lab.png)

### Project guide

![The in-app guide explaining effects, source files, and demo limits](screenshots/project-guide.png)

### Home page on mobile

![Harborlight home page at a narrow mobile viewport](screenshots/home-mobile.png)

### Mobile section menu

![The open mobile navigation menu with same-page section links](screenshots/mobile-navigation.png)

### NotFound page

![The NotFound page with a link back to Harborlight](screenshots/not-found.png)

## Deployment and repository

- Production URL: [https://05-effects-and-browser-api-lab.vercel.app](https://05-effects-and-browser-api-lab.vercel.app)
- Vercel project name: 05-effects-and-browser-api-lab. Preview deployments use Standard Protection.
- Project folder: [projects/05-effects-and-browser-api-lab/](./)
- Project README: [projects/05-effects-and-browser-api-lab/README.md](README.md)
