# Daymark - Tasks & Habits

Project folder: [`02-react-lab/01-task-habit-tracker`](./)

Project README: [`02-react-lab/01-task-habit-tracker/README.md`](README.md)

React learning notes: [`React README.md`](../../README.md)

Daymark is a single-page task and habit tracker for one person who wants a clear place to plan their next steps and keep a few steady routines. It makes everyday work easier to scan with categories, priorities, due dates, combined filters, and a seven-day habit history.

This is a frontend learning demo. It has no user accounts, server, reminders, or cross-device sync. Tasks and habits are stored in the current browser's local storage and remain there until the user clears them. The app has not been deployed.

## Routes and sections

There is one route, `/`. The header uses same-page anchors to reach:

- `#tasks` - create, search, filter, sort, and update tasks.
- `#habits` - create habits and mark a seven-day completion history.
- `#project-guide` - read the in-app beginner guide.

## Working features

- Create and edit tasks with a required title, optional note, category, priority, and due date.
- Complete or reopen tasks and confirm before deleting them.
- Search task titles and notes; combine status, category, priority, and due-date filters.
- Sort by due date, priority, or recently added.
- Add daily or weekday habits, record completion by date, and see a cadence-aware streak.
- Persist valid task and habit data in local storage. Invalid JSON or invalid record shapes fall back to starter data.
- Responsive header navigation, keyboard-visible focus, accessible labels, empty states, and reduced-motion support.
- An in-app Project guide explaining the demo's purpose and code organization.

## React concepts and source map

- **Stack:** React 19, Vite, CSS Modules, React Icons, ESLint, and Node's built-in test runner.
- **React concepts:** JSX, function components, props, event handlers, controlled forms, state ownership, functional updates, derived values, conditional rendering, and keyed lists.
- **Task workflows:** create, edit, complete, reopen, confirm deletion, search, combine filters, and sort by due date, priority, or creation time.
- **Habit and browser APIs:** daily/weekday cadence, local calendar dates, streak calculations, and validated localStorage persistence. The app has no account, server, remote API, reminders, or cross-device sync.
- **Interface quality:** labeled controls, keyboard focus, Escape and outside-click menu dismissal, empty states, reduced-motion support, and a responsive mobile layout.
- **Checks:** utility tests cover task validation/filtering/sorting and habit date/streak calculations. Run `npm test`, `npm run lint`, and `npm run build`.

- `src/pages/home/index.jsx` owns task, habit, and filter state, derives visible task results, and composes the page sections.
- `src/components/TaskForm.jsx` demonstrates controlled inputs, event handling, and validation before sending a task to the page.
- `src/components/TaskFilters.jsx` owns the filter controls' presentation; the matching list is calculated from the original task array.
- `src/components/TaskList.jsx` renders a keyed list, and `src/components/TaskCard.jsx` handles one task's completion, edit, and delete-confirmation controls.
- `src/components/HabitTracker.jsx` creates habits and displays the completion history.
- `src/hooks/useLocalStorage.js` initializes state from browser storage, validates restored data, and saves later updates.
- `src/utils/taskUtils.js` contains pure validation, combined filtering, sorting, and due-date formatting helpers.
- `src/utils/habitUtils.js` creates local calendar date keys and calculates recent dates and streaks.
- `src/components/Header.jsx` provides same-page anchor navigation and a collapsible mobile menu. The app has no router dependency because it has one route.
- `src/components/ProjectGuide.jsx` is the in-app About/guide section. `src/components/footer/` contains the shared branded footer.

The main data lives in the Home page because the task form, filters, summary, and task list all need to read or update it. Search results and completion counts are derived from that source data rather than stored as duplicate state. Task and habit changes use functional updates so they are based on the latest state.

## Run locally

From this project folder:

```bash
npm install
npm run dev
```

Useful checks:

```bash
npm run lint
npm test
npm run build
```

## Screenshots and deployment

### Desktop overview

![Daymark desktop overview](screenshots/overview.png)

### Task creation and filters

![Daymark task form and filters](screenshots/tasks.png)

### Habit history

![Daymark habit tracker](screenshots/habits.png)

### Beginner-friendly project guide

![Daymark project guide](screenshots/project-guide.png)

![Daymark guide details, covered tools, and implementation map](screenshots/project-guide-details.png)

### Mobile layout

![Daymark mobile layout](screenshots/mobile.png)

![Daymark project guide on mobile](screenshots/mobile-guide.png)

The current representative screenshot is also available as [`screenshot.png`](screenshot.png) for the parent React learning README.

## Deploy to Vercel

This app is configured with [`vercel.json`](vercel.json) to build with `npm run build` and serve the generated `dist` directory. From this project folder, authenticate with Vercel and deploy:

```bash
npx vercel login
npx vercel link
npx vercel --prod
```

The Vercel project is named `01-task-habit-tracker`. It has one route, so it does not need a client-side route rewrite. The production deployment is [https://01-task-habit-tracker.vercel.app](https://01-task-habit-tracker.vercel.app). The deployment is ready, but this Vercel project currently requires Vercel authentication to view it. Automatic deployment on GitHub pushes is not connected yet; Vercel's GitHub integration must be installed for the repository.
