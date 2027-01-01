# Workbench: Accessible Design System and Markdown Playground

- Production URL: [https://06-design-system-markdown-playgroun.vercel.app](https://06-design-system-markdown-playgroun.vercel.app)
- Project folder: [02-react-lab/06-design-system-markdown-playground](.)
- Project README: [02-react-lab/06-design-system-markdown-playground/README.md](README.md)

Workbench is a browser-only workspace for React learners and interface builders. It pairs a small accessible component gallery with a Markdown editor so users can explore reusable controls and watch a formatted preview respond to edits. A generated long document makes React's urgent and lower-priority rendering behavior easier to observe.

## Screenshots

The workspace adapts to smaller screens and includes both light and dark themes.

### Markdown editor and preview

![Workbench Markdown editor and live preview](screenshots/01-workspace.png)

### Component gallery

The gallery demonstrates accessible buttons, labelled fields, live status, a media-style control, and a native dialog.

![Workbench component gallery](screenshots/02-components.png)

### Beginner project guide

The guide explains the app's purpose, limits, and the React and browser features covered by the source.

![Workbench beginner project guide](screenshots/03-project-guide.png)

### Dark theme

The theme control switches the shared color tokens across the workspace.

![Workbench dark theme](screenshots/04-dark-theme.png)

### Mobile layout

The navigation and workspace remain within a narrow viewport, with wide reference tables contained in their own scroll area.

![Workbench mobile layout](screenshots/05-mobile.png)

## Routes and areas

- `/` is the single-page workspace. Its navigation links move between the Markdown playground, component gallery, and project guide.

## Working features

- Edit Markdown and preview headings, lists, links, tables, blockquotes, and code with GitHub Flavored Markdown support.
- Use a maintained Markdown renderer with sanitization. Raw HTML is not enabled, so pasted HTML and scripts do not become live page elements.
- Load a locally generated large document to explore `useTransition`, `useDeferredValue`, and React Profiler measurements while typing.
- Compare a normal word count with a manually memoized count. The React Compiler is discussed in the guide but is not configured for this build.
- Switch between dark and light themes and toggle a reduced-motion override. The app also reports browser online status and the system reduced-motion preference.
- Explore accessible buttons, labelled form controls, a native modal dialog, measured help popover, live status, and a media-style control with a small imperative ref API.
- Use a responsive editor and preview layout with keyboard focus styles and reduced-motion support.
- Copy the current Markdown text from the editor.
- Read the in-app [Project guide](src/components/projectGuide/index.jsx) for the beginner explanation and source coverage map.

## Technology and concepts

- React 19 and JavaScript with Vite.
- React Hooks and APIs: `useState`, `useEffect`, `useEffectEvent`, `useId`, `useTransition`, `useDeferredValue`, `useMemo`, `useLayoutEffect`, `useImperativeHandle`, `useSyncExternalStore`, and `<Profiler>`.
- `react-markdown`, `remark-gfm`, and `rehype-sanitize` render user-authored Markdown without enabling raw HTML.
- Browser APIs: Clipboard API for copying, `navigator.onLine` and online/offline events, `matchMedia` for reduced motion, the document visibility event, element geometry measurement, and native `<dialog>`.
- CSS Modules keep component and page styling scoped. `src/index.css` contains the global reset and document sizing; `src/theme.css` defines the light and dark tokens.
- ESLint checks source rules. Vitest, Testing Library, and jsdom cover Markdown safety, external links, form labels, and keyboard interaction.

## Demo limits

The editor data and theme remain in memory and reset after refresh. The document is generated locally and is not uploaded. There is no account, backend, shared editing, saved document, or production Markdown publishing flow. Profiler results vary by browser and device. React Compiler is not enabled, and `useInsertionEffect` is explained as a library-author API rather than used by ordinary components. Optional experimental `Activity` and `ViewTransition` APIs are not included.

## Local development

Run these commands from this project folder:

```bash
npm install
npm run dev
```

Check the source, run behavior tests, and build for production with:

```bash
npm run lint
npm test
npm run build
```

## Deployment

The production deployment is available at [https://06-design-system-markdown-playgroun.vercel.app](https://06-design-system-markdown-playgroun.vercel.app). The Vercel project is named `06-design-system-markdown-playground`, uses the Vite build output, and has no Git integration. Standard Protection keeps preview deployments protected while the stable production URL is public.
