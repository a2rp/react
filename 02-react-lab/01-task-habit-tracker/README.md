# Daymark - Tasks & Habits

Daymark is a single-page task and habit tracker for one person who wants a clear place to plan next steps and keep steady routines. It brings task details, due dates, filters, and a seven-day habit history into one focused workspace.

- Project folder: [`02-react-lab/01-task-habit-tracker`](./)
- Project README: [`02-react-lab/01-task-habit-tracker/README.md`](./README.md)
- React learning notes: [`01-notes/`](../../01-notes/)
- Production URL: [https://01-task-habit-tracker.vercel.app](https://01-task-habit-tracker.vercel.app)

This is a frontend learning demo. It has no user accounts, server, remote API, reminders, or cross-device sync. Tasks and habits are stored in the current browser's local storage. The production deployment currently requires Vercel authentication, so visitors must be signed in to view it.

## Routes and sections

The app has one route, `/`. Header links use same-page anchors to reach these sections:

- `#tasks` for creating, finding, sorting, and updating tasks.
- `#habits` for creating habits and marking a seven-day completion history.
- `#project-guide` for the beginner-friendly in-app project guide.

## Features and React concepts

- Create and edit tasks with a required title, optional note, category, priority, and due date.
- Complete or reopen tasks, and confirm before deleting them.
- Search task titles and notes. Combine status, category, priority, and due-date filters.
- Sort tasks by due date, priority, or creation time.
- Add daily or weekday habits, record completion by date, and view a cadence-aware streak.
- Save validated tasks and habits in localStorage. Invalid stored JSON or record shapes fall back to starter data.
- Use responsive navigation, accessible labels, keyboard focus, empty states, and reduced-motion support.

The app uses React 19, Vite, CSS Modules, React Icons, ESLint, and Node's built-in test runner. Its React examples include JSX, function components, props, event handlers, controlled forms, state ownership, functional updates, derived values, conditional rendering, and keyed lists.

## Code map

- `src/pages/home/index.jsx` owns task, habit, and filter state, derives visible tasks, and composes the page sections.
- `src/components/TaskForm.jsx` demonstrates controlled inputs, event handling, and task validation.
- `src/components/TaskFilters.jsx` displays the filters used to derive the visible task list.
- `src/components/TaskList.jsx` renders keyed task rows. `src/components/TaskCard.jsx` handles completion, editing, and delete confirmation for one task.
- `src/components/HabitTracker.jsx` creates habits and displays their completion history.
- `src/hooks/useLocalStorage.js` validates stored records, initializes state, and saves updates.
- `src/utils/taskUtils.js` contains pure validation, filtering, sorting, and due-date helpers.
- `src/utils/habitUtils.js` creates local date keys and calculates recent dates and streaks.
- `src/components/Header.jsx` provides same-page navigation and the mobile menu.
- `src/components/ProjectGuide.jsx` provides the in-app guide. `src/components/footer/` contains the branded footer.

The Home page owns state needed by the task form, filters, summary, and list. Search results and completion counts are derived from the task data instead of stored separately. Task and habit updates use functional state updates so they work from the latest value.

## Run and check locally

From this project folder:

```bash
npm install
npm run dev
```

Useful checks:

```bash
npm test
npm run lint
npm run build
```

The seven utility tests cover task validation, combined filters, sorting, due dates, habit dates, and streak calculations.

## Screenshots

### Desktop overview

![Daymark desktop overview](screenshots/overview.png)

### Task creation and filters

![Daymark task form and filters](screenshots/tasks.png)

### Habit history

![Daymark habit tracker](screenshots/habits.png)

### Project guide

![Daymark project guide](screenshots/project-guide.png)

![Daymark guide details and implementation map](screenshots/project-guide-details.png)

### Mobile layout

![Daymark mobile layout](screenshots/mobile.png)

![Daymark project guide on mobile](screenshots/mobile-guide.png)

The representative image is also available at [`02-react-lab/01-task-habit-tracker/screenshot.png`](screenshot.png) for the parent React README.

## Vercel deployment

The app's [`vercel.json`](vercel.json) sets `npm run build` as the build command and `dist` as the output directory. The deployed project is named `01-task-habit-tracker`.

- Production URL: [https://01-task-habit-tracker.vercel.app](https://01-task-habit-tracker.vercel.app)
- Vercel project dashboard: [01-task-habit-tracker](https://vercel.com/ashish-ranjans-projects-07143906/01-task-habit-tracker)
- Deployment status: production deployment is ready. Vercel authentication is currently required to view it.
- Automatic GitHub deployments: not connected. The GitHub integration is not installed for this repository.

To deploy from this folder with the Vercel CLI:

```bash
npx vercel login
npx vercel link
npx vercel --prod
```
