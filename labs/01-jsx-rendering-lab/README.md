# JSX Rendering Lab

JSX Rendering Lab is a small, single-page React practice demo for learners who want to see how JSX turns JavaScript values into interface output. It focuses on JSX structure, expressions in braces, JSX attributes, conditional output, and rendering a list with `map()` and stable keys.

## Try the demo

Change the member name, switch the availability state, or hide the next shift. The preview updates from the same React state, and the source panel shows the values used by the JSX example. Clear the name field to see the fallback expression in the preview.

Production demo: [JSX Rendering Lab](https://01-jsx-rendering-lab.vercel.app)

## React concepts demonstrated

- Components return a readable tree of nested JSX elements.
- Curly braces insert JavaScript expressions into element content and attributes.
- JSX uses names such as `className` and `htmlFor` for DOM attributes.
- A ternary expression selects the displayed availability message.
- The `&&` operator conditionally renders the next shift.
- `map()` creates list items, and each item receives a stable `key`.
- `useState` stores the values that drive the interactive preview.

## Source map

| Path | Purpose |
| --- | --- |
| `src/main.jsx` | Imports the global reset and mounts the app in `StrictMode`. |
| `src/App.jsx` | Selects the one lab page or the simple unknown-path fallback without a routing library. |
| `src/pages/home/index.jsx` | Owns the three demo values and composes the header, controls, preview, code, notes, and footer. |
| `src/pages/home/styles.module.css` | Styles the single-page layout and responsive hero and lab sections. |
| `src/components/header/` | Provides the lab identity and desktop or mobile section links. |
| `src/components/renderingControls/` | Collects the name, availability, and schedule values. |
| `src/components/renderPreview/` | Renders the live member card with expressions, a conditional block, and a mapped list. |
| `src/components/jsxSnippet/` | Displays the current values beside the JSX patterns they control. |
| `src/components/conceptNotes/` | Explains the three JSX ideas used by the demo in plain language. |
| `src/components/backToTop/` | Adds a keyboard-accessible floating return control after scrolling. |
| `src/components/footer/` | Shows the personal, social, email, and support links. |
| `src/pages/notFound/` | Provides a small fallback for paths outside this single-page lab. |
| `src/index.css` | Contains only the global reset and document sizing rules. |

The state is kept in `Home` because the controls, rendered preview, and displayed code all need to read the same values. The smaller components receive those values as props and render one clear part of the example.

## Screenshots

The main screenshot shows the live render studio and the JSX source panel.

![Live render studio with the controls, rendered member card, and JSX source](screenshots/01-render-studio.png)

This state demonstrates conditional output: Avery is marked unavailable, and the next shift is hidden.

![Conditional rendering with an unavailable state and no next shift](screenshots/02-conditional-state.png)

The mobile screenshot shows the responsive header menu open.

![Mobile navigation menu open above the JSX lab](screenshots/03-mobile-navigation.png)

## Run locally

Use Node.js and npm, then run these commands from this folder:

```bash
npm install
npm run dev
```

Useful checks:

```bash
npm run lint
npm run build
```

## License

This lab uses the same MIT license as the parent React repository. See [LICENSE](LICENSE).
