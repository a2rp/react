# Fieldnote Volunteer Desk

Fieldnote is a volunteer intake and review workspace for small community organizers. It gives a volunteer one clear form for contact details, an event, a preferred shift, and an optional access follow-up. Organizers can then review submissions in a short queue. The workflow demonstrates how React forms can guide people through validation, pending work, success feedback, and a status update.

This is a frontend learning demo with fictional sample records. It does not contact an organization, send email, use an API, or persist information. New requests and review changes stay in React state and reset when the page refreshes.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Submit volunteer interest through the intake form. |
| `/requests` | Review sample submissions and mark a request as reviewed. |
| `/requests/:requestId/edit` | Update a selected request using its URL ID and the same validated form. |
| `/project-guide` | Read the project purpose, workflow, React concepts, and demo limits. |
| Other paths | Show a not-found message with a link back to intake. |

## Working features

- Validate a required name, email address, event, and preferred shift.
- Show field-level errors beside the affected field and connect messages with `aria-describedby`.
- Keep the text fields and event selector uncontrolled, while the shift radio group and access checkbox are controlled by React state.
- Use an async client form action to show a pending button state and a success message.
- Add a submitted request to the shared in-memory state and show it in the review queue.
- Edit a selected request from the queue and preserve its ID, review status, and submission time.
- Mark a request as reviewed with an optimistic status update.
- Use responsive navigation, semantic labels, keyboard focus styles, and reduced-motion preferences.
- Return to the top on route changes and show a fixed Back-to-top button after a short scroll.
- Explain the app and relevant source files in the in-app Project guide.

## React concepts and source map

| Concept | Source | How it is used |
| --- | --- | --- |
| `createRoot` and `BrowserRouter` | `src/main.jsx` | Mount the React app and provide route context. |
| Shared state and immutable updates | `src/App.jsx` | Keep sample requests in their nearest shared owner and pass create and update handlers to routes. |
| Lazy routes and keyed `Suspense` | `src/AppRoutes.jsx` | Load each route separately and reset the fixed, out-of-flow loading indicator after pathname changes. |
| `useActionState` and `FormData` | `src/pages/intakePage/index.jsx` | Read submitted values, validate them, and return success or field-error state from an async client action. |
| Controlled and uncontrolled inputs | `src/pages/intakePage/index.jsx` | Compare native form values with a controlled radio group and checkbox. |
| `useFormStatus` | `src/components/app/SubmitButton.jsx` | Read the nearest form's pending state and update the submit button while work is in progress. |
| `useOptimistic` and `useTransition` | `src/pages/requestsPage/index.jsx` | Show a review status immediately while the simulated state update is pending. |
| Lists, keys, and derived values | `src/pages/requestsPage/index.jsx` | Render requests with stable IDs and calculate the number waiting for review. |
| Route parameters | `src/AppRoutes.jsx` | Read the selected request ID from `/requests/:requestId/edit` and pass that record to the shared intake form. |
| Route navigation and scroll reset | `src/components/app/header/index.jsx`, `src/components/app/ScrollToTop.jsx` | Use `NavLink` for app routes and reset the page position after navigation. |

### Server-action note

The form uses React 19 `useActionState` with a client-side async action so it works in this Vite app. `useActionState` and `useFormStatus` can also work with framework-supported Server Functions. A real Server Function requires a compatible framework or server runtime, server-side validation, and persistent storage. A static Vite build does not provide that runtime by itself.

## Technology

- React 19 for components, form actions, state, transitions, optimistic updates, and interactive rendering.
- React Router for the intake, submissions, and guide routes.
- Vite for local development and production builds.
- React Icons for navigation, workflow notes, and actions.
- CSS Modules for page and component styles. Components with scoped styles use lowercase-first folders containing `index.jsx` and `styles.module.css`; `src/index.css` contains the global reset, font imports, theme tokens, and shared controls.

## Screenshots

The screenshots below show the main routes at a desktop viewport. The root `screenshot.png` is the representative overview image used by the parent React README.

### Volunteer intake

The intake form groups contact details, event and shift choices, and an optional access follow-up.

![Fieldnote volunteer intake form](screenshots/01-intake.png)

### Submissions queue

The queue shows sample requests, review status, and the available edit and review actions.

![Fieldnote submissions queue](screenshots/02-submissions-queue.png)

### Edit a request

The selected request is loaded into the same validated form using its route ID.

![Fieldnote edit request form](screenshots/03-edit-request.png)

### Project guide

The guide explains the problem, workflow, demo behavior, and the React APIs used in the app.

![Fieldnote project guide](screenshots/04-project-guide.png)

## Run locally

Run commands from this project folder:

```bash
npm install
npm run dev
```

Useful checks:

```bash
npm run lint
npm run build
```

## Project links

- Project folder: [projects/03-forms-and-validation-desk/](./)
- Project README: [projects/03-forms-and-validation-desk/README.md](README.md)

## Deployment

Production URL: [https://03-forms-and-validation-desk.vercel.app](https://03-forms-and-validation-desk.vercel.app)

## License

This project uses the MIT license from the parent React repository. See [LICENSE](LICENSE).
