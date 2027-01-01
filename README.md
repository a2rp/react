# React Learning Notes

A beginner-friendly guide to learning React through clear explanations, original examples, and short practice tasks. The 57 lessons move from the first React render to forms, hooks, data loading, testing, accessibility, and production concepts.

This repository contains numbered React learning lessons in `01-notes/` and completed apps in `02-react-lab/`. Other React Lab projects stay local until each is complete and ready to publish.

## Project links

- [`02-react-lab/01-task-habit-tracker`](02-react-lab/01-task-habit-tracker/) | [`02-react-lab/01-task-habit-tracker/README.md`](02-react-lab/01-task-habit-tracker/README.md) | [Production URL](https://01-task-habit-tracker.vercel.app)
- [`02-react-lab/02-weather-currency-dashboard`](02-react-lab/02-weather-currency-dashboard/) | [`02-react-lab/02-weather-currency-dashboard/README.md`](02-react-lab/02-weather-currency-dashboard/README.md) | [Production URL](https://02-weather-currency-dashboard.vercel.app)
- [`02-react-lab/03-ecommerce-storefront`](02-react-lab/03-ecommerce-storefront/) | [`02-react-lab/03-ecommerce-storefront/README.md`](02-react-lab/03-ecommerce-storefront/README.md) | [Production URL](https://03-ecommerce-storefront.vercel.app)
- [`02-react-lab/04-collaborative-kanban`](02-react-lab/04-collaborative-kanban/) | [`02-react-lab/04-collaborative-kanban/README.md`](02-react-lab/04-collaborative-kanban/README.md) | [Production URL](https://04-collaborative-kanban.vercel.app)
- [`02-react-lab/05-analytics-data-grid`](02-react-lab/05-analytics-data-grid/) | [`02-react-lab/05-analytics-data-grid/README.md`](02-react-lab/05-analytics-data-grid/README.md) | [Production URL](https://05-analytics-data-grid.vercel.app)
- [`02-react-lab/06-design-system-markdown-playground`](02-react-lab/06-design-system-markdown-playground/) | [`02-react-lab/06-design-system-markdown-playground/README.md`](02-react-lab/06-design-system-markdown-playground/README.md) | [Production URL](https://06-design-system-markdown-playgroun.vercel.app)
- [`02-react-lab/07-social-feed-publishing-platform`](02-react-lab/07-social-feed-publishing-platform/) | [`02-react-lab/07-social-feed-publishing-platform/README.md`](02-react-lab/07-social-feed-publishing-platform/README.md) | [Production URL](https://07-social-feed-publishing-platform.vercel.app)

## React apps

The first completed project is Daymark, a single-page task and habit tracker. It demonstrates forms, controlled inputs, state updates, derived filters, reusable components, and browser storage.

![Daymark task and habit tracker](02-react-lab/01-task-habit-tracker/screenshot.png)

The second completed project is Current, a weather and currency dashboard. It covers async React Hooks, request cancellation, debounced search, persistent favorites, reference-rate conversion, accessible states, and responsive layouts.

![Current weather and currency dashboard](02-react-lab/02-weather-currency-dashboard/screenshot.png)


The third completed project is Still & Form, a multi-step e-commerce storefront demo. It demonstrates URL-backed catalog filters, reducer-driven shared cart state, local persistence, React 19 form actions, and a simulated checkout with no payment processing.

![Still & Form storefront](02-react-lab/03-ecommerce-storefront/screenshot.png)

The fourth completed project is Daymark Board, a collaborative Kanban learning demo. It covers normalized reducer state, drag and keyboard movement, dialogs with focus management, Undo and Redo, and a simulated local teammate feed.

![Daymark Board Kanban workspace](02-react-lab/04-collaborative-kanban/screenshot.png)

The fifth completed project is Signal Analytics, an analytics workspace with URL-backed filters, cached server-style pagination, record details, CSV export, and a lazy revenue chart.

![Signal Analytics data grid](02-react-lab/05-analytics-data-grid/screenshot.png)

The sixth completed project is Workbench, an accessible component gallery and Markdown playground. It demonstrates sanitized GitHub Flavored Markdown, responsive deferred previews, transition status, React Profiler measurements, theme switching, reduced-motion controls, and accessible component patterns.

![Workbench design system and Markdown playground](02-react-lab/06-design-system-markdown-playground/screenshot.png)

The seventh completed project is Fieldnote, a social publishing platform for fictional demo members. It covers streamed Next.js routes, server actions, ownership checks, optimistic reactions, threaded replies, and demo data that uses temporary per-instance storage on Vercel.

![Fieldnote social feed publishing platform](02-react-lab/07-social-feed-publishing-platform/screenshot.png)

## Start here

Begin with [Chapter 001 - React introduction and your first app](01-notes/001-react-introduction-and-first-app.md), then follow the numbered chapters in order. Each lesson introduces the idea, explains the example, and gives you something to try.

You do not need previous React experience. Basic JavaScript, HTML, and CSS will help. When a lesson uses JavaScript syntax you have not seen, review that idea and then return to the React example.

## Course contents

### Set up and render your first app

- [001 - React introduction and your first app](01-notes/001-react-introduction-and-first-app.md)
- [002 - Set up a React development environment](01-notes/002-set-up-a-react-development-environment.md)
- [003 - Replace the Vite starter screen](01-notes/003-replace-the-vite-starter-screen.md)
- [004 - Render HTML with React](01-notes/004-render-html-with-react.md)
- [005 - Upgrade a React app](01-notes/005-upgrade-a-react-app.md)

### JavaScript and JSX

- [006 - JavaScript patterns used in React](01-notes/006-javascript-patterns-for-react.md)
- [007 - JavaScript classes and React class components](01-notes/007-javascript-classes-and-react-class-components.md)
- [008 - Arrow functions in React](01-notes/008-arrow-functions-in-react.md)
- [009 - JavaScript variables in React](01-notes/009-javascript-variables-in-react.md)
- [010 - Render lists with map() in React](01-notes/010-rendering-lists-with-map-in-react.md)
- [011 - JavaScript destructuring in React](01-notes/011-javascript-destructuring-in-react.md)
- [012 - Spread syntax in React](01-notes/012-spread-syntax-in-react.md)
- [013 - JavaScript modules in React](01-notes/013-javascript-modules-in-react.md)
- [014 - The ternary operator in React](01-notes/014-ternary-operator-in-react.md)
- [015 - Template literals in React](01-notes/015-template-literals-in-react.md)
- [016 - JSX in React](01-notes/016-jsx-in-react.md)
- [017 - JavaScript expressions in JSX](01-notes/017-javascript-expressions-in-jsx.md)
- [018 - JSX attributes in React](01-notes/018-jsx-attributes-in-react.md)
- [019 - Conditional rendering in React](01-notes/019-conditional-rendering-in-react.md)

### Components and reusable interfaces

- [020 - React components](01-notes/020-react-components.md)
- [021 - Class components and lifecycle](01-notes/021-react-class-components-and-lifecycle.md)
- [022 - Pass props to React components](01-notes/022-passing-props-to-react-components.md)
- [023 - Destructure props in React components](01-notes/023-destructuring-props-in-react-components.md)
- [024 - Use children in React components](01-notes/024-using-children-in-react-components.md)

### Events, forms, and interface behavior

- [025 - Handle events in React](01-notes/025-handling-events-in-react.md)
- [026 - React forms](01-notes/026-react-forms.md)
- [027 - Submit forms in React](01-notes/027-submit-forms-in-react.md)
- [028 - Textareas in React](01-notes/028-react-textareas.md)
- [029 - Select fields in React](01-notes/029-select-fields-in-react.md)
- [030 - Manage multiple form inputs](01-notes/030-managing-multiple-form-inputs.md)
- [031 - Checkboxes in React](01-notes/031-react-checkboxes.md)
- [032 - Radio buttons in React](01-notes/032-react-radio-buttons.md)
- [033 - React portals](01-notes/033-react-portals.md)
- [034 - React Suspense](01-notes/034-react-suspense.md)

### Styling and navigation

- [035 - Style React components with CSS](01-notes/035-styling-react-components-with-css.md)
- [036 - CSS Modules in React](01-notes/036-react-css-modules.md)
- [037 - CSS-in-JS with styled-components](01-notes/037-css-in-js-with-styled-components.md)
- [038 - React Router](01-notes/038-react-router.md)
- [039 - useTransition in React](01-notes/039-react-use-transition.md)
- [040 - Forward refs in React](01-notes/040-forwarding-refs-in-react.md)
- [041 - Higher-order components in React](01-notes/041-higher-order-components-in-react.md)
- [042 - Sass styling in React](01-notes/042-react-sass-styling.md)

### Hooks and state

- [043 - Introduction to React Hooks](01-notes/043-introduction-to-react-hooks.md)
- [044 - useState in React](01-notes/044-react-use-state.md)
- [045 - useEffect in React](01-notes/045-react-use-effect.md)
- [046 - useContext in React](01-notes/046-react-use-context.md)
- [047 - useRef in React](01-notes/047-react-use-ref.md)
- [048 - useReducer in React](01-notes/048-react-use-reducer.md)
- [049 - useCallback in React](01-notes/049-react-use-callback.md)
- [050 - useMemo in React](01-notes/050-react-use-memo.md)
- [051 - Custom Hooks in React](01-notes/051-react-custom-hooks.md)

### Data, reliability, and accessibility

- [052 - Fetch API data in React](01-notes/052-fetch-api-data-in-react.md)
- [053 - Send data to APIs in React](01-notes/053-send-data-to-apis-in-react.md)
- [054 - Error boundaries and recovery UI](01-notes/054-error-boundaries-and-recovery-ui.md)
- [055 - Test React components and user interactions](01-notes/055-test-react-components-and-user-interactions.md)
- [056 - Accessibility essentials for React](01-notes/056-accessibility-essentials-for-react.md)
- [057 - React Actions for forms and pending UI](01-notes/057-react-actions-for-forms-and-pending-ui.md)

## How to study

1. Read the problem the lesson is solving before looking at the code.
2. Type the example and run it in your own practice app.
3. Try the exercise, then change a value or interaction and predict what will happen.
4. Explain the key idea in your own words before moving to the next lesson.

Follow the chapters in order on your first pass. Later, use the course contents above to return to a particular topic. Focus on understanding how data changes and how that change updates the screen instead of memorizing every API.

## Repository layout

```text
react/
├── README.md
├── 01-notes/
│   ├── 001-react-introduction-and-first-app.md
│   ├── 002-set-up-a-react-development-environment.md
│   └── ...
└── 02-react-lab/
    ├── 01-task-habit-tracker/
    │   ├── README.md
    │   ├── screenshot.png
    │   └── src/
    ├── 02-weather-currency-dashboard/
    │   ├── README.md
    │   └── screenshot.png
    ├── 03-ecommerce-storefront/
    │   ├── README.md
    │   ├── public/
    │   └── src/
    └── 04-collaborative-kanban/
        ├── README.md
        ├── screenshot.png
        ├── screenshots/
        ├── public/
        └── src/
```

Each lesson is one numbered Markdown file under `01-notes/`. Explanations, examples, and practice tasks belong in the relevant lesson. Each numbered folder under `02-react-lab/` is an independent app with its own source and README. Completed projects include their app README, a representative screenshot, and verified deployment details.

## License

This learning material is available under the MIT License. See [LICENSE](LICENSE).
