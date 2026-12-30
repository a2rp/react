# Northstar Project Planner

Northstar is a one-page project planning desk for a small team coordinating a shared work cycle. It keeps task details, owners, status, and workspace settings in one source of truth so the board, team workload, and summary do not drift apart. This is a frontend learning demo with fictional sample records. State is kept in memory and resets when the page refreshes; it does not provide sign-in, a server, or persistent team collaboration.

## Sections

| Section | Purpose |
| --- | --- |
| `#overview` | View the workspace name, current cycle, open work, team size, and completion progress. |
| `#tasks` | Filter tasks, edit or remove them, and move them between status lanes. |
| `#add-task` | Add a task with project, owner, priority, and due date. |
| `#settings` | Rename the workspace and current cycle. |
| `#guide` | Read the project description, try the workflows, and follow the React source map. |

## Working features

- Add, edit, remove, and reassign tasks in the local demo workspace.
- Move tasks between Up next, In progress, and Done. Removing a task asks for confirmation.
- Filter all tasks, your tasks, high-priority work, or completed tasks.
- See open-task counts, completion progress, and team workload update from task data.
- Update the workspace and cycle labels and see the shared values reflected in the header and overview.
- Use the same-page header links to scroll smoothly to Overview, Tasks, and Project guide. The mobile Sections menu exposes the same destinations.
- Use keyboard focus indicators, labeled controls, reduced-motion settings, and an accessible live status message.

## React state map

| Concept | Source | Use in this app |
| --- | --- | --- |
| State shape and `useReducer` | `src/context/PlannerContext.jsx` | Stores task records and workspace preferences together. Named reducer actions add, edit, remove, and update task status or workspace settings. |
| Context provider and `useContext` | `src/context/PlannerContext.jsx`, `src/context/plannerContext.js`, `src/hooks/usePlanner.js` | Shares the reducer state and dispatch between the board, summary, workload panel, header, and settings without passing props through every layer. |
| Custom hook | `src/hooks/usePlanner.js` | `usePlanner()` keeps context access in one place and reports a clear error if a consumer is outside the provider. |
| Immutable updates | `src/context/PlannerContext.jsx` | Reducer cases create new arrays and task objects so React can detect state changes predictably. |
| Derived state and `useMemo` | `src/pages/plannerPage/index.jsx` | Counts, progress, workload, and filtered task lists are calculated from the task records instead of stored as duplicate state. |
| Local form state | `src/pages/plannerPage/index.jsx`, `src/components/ui/taskCard/index.jsx` | Draft values stay local to each form until the visitor submits an add, edit, or settings action. |
| Controlled inputs and events | Planner page and task card | Forms, task status, and filters respond to input events and send clear state-change actions. |

## Technology

- React 19 for function components, `useReducer`, Context, hooks, and state-driven rendering.
- Vite for local development and production builds.
- React Icons for navigation and task actions.
- CSS Modules for page and task-card styles. Components with scoped styles use lowercase-first folders containing `index.jsx` and `styles.module.css`; global reset and tokens live in `src/index.css`.

## Screenshots

The captures show the desktop workspace and its main state-management workflows, plus a narrow mobile view and its section menu.

### Workspace overview

The overview derives open work, team size, and cycle progress from the shared task records.

![Northstar workspace overview](screenshots/01-workspace-overview.png)

### Task board

The board groups tasks by status and keeps the add-task and team workload panels in view.

![Northstar task board](screenshots/02-task-board.png)

### Add a task

The task form creates a task with a project, owner, priority, and due date.

![Northstar add task form](screenshots/03-add-task.png)

### Edit a task

Editing a card updates the shared task record while preserving its status.

![Northstar edit task form](screenshots/04-edit-task.png)

### Workspace settings

The workspace name and cycle label update the values shown in the header and overview.

![Northstar workspace settings](screenshots/05-workspace-settings.png)

### Project guide

The in-app guide explains who the workspace is for, its demo limits, workflows, and React state map.

![Northstar project guide](screenshots/06-project-guide.png)

### Mobile workspace

The workspace summary and task board reflow to a narrow viewport without page-level horizontal scrolling.

![Northstar mobile workspace](screenshots/07-mobile-overview.png)

### Mobile section menu

The mobile Sections menu exposes the same overview, task board, and guide destinations.

![Northstar mobile section menu](screenshots/08-mobile-section-menu.png)

## Run locally

From this project folder:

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

- Project folder: [projects/04-state-management-planner/](./)
- Project README: [projects/04-state-management-planner/README.md](README.md)
- Production URL: [https://04-state-management-planner.vercel.app](https://04-state-management-planner.vercel.app)

## License

This project uses the MIT license from the parent React repository. See [LICENSE](LICENSE).
