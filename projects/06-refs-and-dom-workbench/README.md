# Refs and DOM Workbench

An interactive, one-page React workbench for learning how refs connect a component to a real DOM element. It is for React learners who want to know when an imperative browser action is useful and how to keep the rest of the interface declarative.

The examples solve a common learning problem: refs, state, and portals are often introduced as separate APIs, even though a real interface uses them together. Here, a ref focuses an input, a callback ref attaches a measured element, a file input opens from a button, a child exposes a small imperative API, and a portal renders an accessible dialog. The visible content continues to come from React state.

## Live demo and repository

- Production: [https://06-refs-and-dom-workbench.vercel.app](https://06-refs-and-dom-workbench.vercel.app)
- Project folder: [projects/06-refs-and-dom-workbench/](./)
- Project README: [projects/06-refs-and-dom-workbench/README.md](README.md)

## Routes

| Path | What it shows |
| --- | --- |
| `/` | The single-page workbench with smooth links to each example. |
| Any other path | A small NotFound screen. Vercel rewrites direct paths to the app so React can render it. |

The app uses same-page anchor links and does not install React Router.

## Working examples

- **Focus and state:** edit a controlled title preview, clear the text, and focus the input with a DOM ref.
- **Measure a panel:** use a callback ref to keep the DOM node, change its spacing, and display its current size through `ResizeObserver` and `getBoundingClientRect()`.
- **Attach a file:** open the native picker through a ref, show the selected file's name, type, and size, and remove it. The file stays local and is not uploaded.
- **Control a widget:** call `activate()`, `reset()`, and `focus()` on a child component through a ref. The widget still owns the state that drives its display.
- **Render a portal dialog:** open and close a dialog rendered under `#portal-root`. Escape, the close button, the action button, and the backdrop all work. Focus moves into the dialog, stays among its controls, and returns to the opener.
- **Navigate on mobile:** open the responsive section menu, choose an anchor, and let the menu close after navigation.
- **Return to the top:** use the shared floating control after scrolling down the page.
- **Read the Project guide:** learn the app's purpose, demo limits, workflows, React APIs, and source locations in the app itself.

## Screenshots

![Desktop home](screenshots/home-desktop.png)

*The desktop workbench introduction and the first section.*

![Focus lab](screenshots/focus-lab.png)

*The focus button targets the input while React state updates the title preview.*

![Measurement and file attachment](screenshots/measurement-and-file.png)

*A measured panel and a local file picker demonstrate two different DOM tasks.*

![Imperative widget](screenshots/imperative-widget.png)

*Parent controls call the child's small ref API while the widget renders its own state.*

![Portal dialog](screenshots/portal-dialog.png)

*The portal dialog is shown over the workbench with its keyboard-accessible close actions.*

![Project guide](screenshots/project-guide.png)

*The in-app guide describes the audience, workflows, demo limits, and source map.*

![Mobile navigation](screenshots/mobile-navigation.png)

*The same section links are available in the mobile header menu.*

![NotFound screen](screenshots/not-found.png)

*Unknown paths show a simple return link to the one-page workbench.*

## React APIs and source map

| API or pattern | What it does here | Source |
| --- | --- | --- |
| `useState` | Keeps the title, file summary, panel size, widget status, and dialog visibility in React. | `src/components/focusLabSection/index.jsx`, `src/components/fileAttachmentCard/index.jsx`, `src/components/panelMeasurementCard/index.jsx`, `src/components/statusWidget/index.jsx`, `src/components/portalLabSection/index.jsx` |
| `useRef` | Holds an input node, file input node, widget handle, and dialog focus targets without making them render state. | `src/components/focusLabSection/index.jsx`, `src/components/fileAttachmentCard/index.jsx`, `src/components/widgetLabSection/index.jsx`, `src/components/portalLabSection/index.jsx` |
| Callback ref | Captures the panel element when React attaches it. | `src/components/panelMeasurementCard/index.jsx` |
| `ResizeObserver` and `getBoundingClientRect()` | Read the measured panel size after layout changes and update the displayed dimensions. | `src/components/panelMeasurementCard/index.jsx` |
| `forwardRef` and `useImperativeHandle` | Pass a ref to the reusable widget and expose only its three intended actions. | `src/components/statusWidget/index.jsx` |
| `createPortal` | Renders the dialog into the document-level `#portal-root` mount point. | `src/components/portalLabSection/index.jsx`, `index.html` |
| `useEffect` | Sets up and cleans up the resize observer and the dialog's keyboard listener. | `src/components/panelMeasurementCard/index.jsx`, `src/components/portalLabSection/index.jsx` |
| Custom hook | Shows and hides the floating top control based on the current scroll position. | `src/hooks/useBackToTop.js`, `src/components/backToTopButton/index.jsx` |

The page entry composes the sections in `src/pages/home/index.jsx`. `src/App.jsx` chooses Home or NotFound from the pathname, and `src/index.css` contains only the global reset and document sizing rules.

## Run locally

Use Node.js and npm from this project folder:

```bash
npm install
npm run dev
```

Run the checks and production preview with:

```bash
npm run lint
npm run build
npm run preview
```

## Demo limits and deployment

This is a frontend learning demo. It has no backend, sends no files, and stores no sample state after a refresh. The stable production app is deployed to the Vercel project `06-refs-and-dom-workbench` at [https://06-refs-and-dom-workbench.vercel.app](https://06-refs-and-dom-workbench.vercel.app). The stable production URL is publicly accessible; unique deployment URLs remain protected.
