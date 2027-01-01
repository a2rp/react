# Daymark Board

Daymark Board is a local-first Kanban demo for a small team planning a product launch. It gives people a clear way to record work, assign an owner, set a due date, and move tasks through stages. The project also makes the React state transitions behind those workflows easy to inspect.

## Routes

- `/` opens the Kanban board.
- `/guide` explains the workflows, React concepts, browser behavior, accessibility decisions, and demo limits. Open it from the app navigation.

## Features

- Create, edit, view, move, reorder, and delete task cards.
- Add and rename board columns.
- Search task titles, descriptions, and owners. Filter by label, owner, and due date.
- Move cards by drag and drop or by keyboard-operable controls.
- Undo and redo recent board changes.
- Use portal dialogs with focus management, Escape handling, and delete confirmation.
- Try a same-page teammate update simulation with pause, reconnect, queued changes, and conflict feedback.
- Get a board-only error recovery message if rendering fails.
- Use the responsive layout on narrow screens and reduced-motion settings where preferred.

## Screenshots

The representative board view is also available as [`screenshot.png`](screenshot.png).

![Daymark Board overview](screenshots/board-overview.png)

*The four-column workspace with search, filters, history, and simulated collaboration.*

![New task dialog](screenshots/new-task-dialog.png)

*The task form for adding work to a column.*

![Task details dialog](screenshots/task-details-dialog.png)

*Task details, including its stage, owner, label, priority, and due date.*

![Project guide](screenshots/project-guide.png)

*The beginner-friendly in-app project guide and React concept map.*

![Mobile board](screenshots/mobile-board.png)

*The board layout at a narrow mobile viewport.*
## React and browser concepts

The app uses React state with `useReducer`, immutable normalized board data, refs for drag and focus state, `createPortal` for dialogs, `useEffectEvent` for the simulated event subscription, lazy route components with Suspense, React Router, and an Error Boundary. Browser APIs include `crypto.randomUUID` where available and the HTML drag-and-drop `dataTransfer` API.

Open the `/guide` route in the app for a beginner-friendly explanation and file-by-file coverage map.

## Demo limits

Board state and the simulated teammate feed exist only in the current page. Refreshing restores the sample board. There are no accounts, backend, network synchronization, persistent storage, authorization rules, or production conflict resolution. This is a learning demo, not a production collaboration service.

## Run locally

Requires Node.js compatible with the Vite version in this project.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To check the source and create a production bundle, run:

```bash
npm run lint
npm run build
```

## Main folders

- `src/pages/home/` contains the board screen and its responsive styles.
- `src/pages/projectGuide/` contains the in-app project guide.
- `src/components/boardColumn/` contains card and column interactions.
- `src/components/boardDialogs/` contains portal dialogs and focus handling.
- `src/data/` contains sample board data, the reducer, and the local mock feed.
- `src/hooks/useBoardHistory.js` connects reducer transitions to bounded Undo and Redo history.

## Deployment and repository

The public stable production URL is [https://04-collaborative-kanban.vercel.app](https://04-collaborative-kanban.vercel.app). The production URL was checked with an unauthenticated HTTP request and returned status 200. Vercel Standard Protection keeps preview deployment URLs protected.

- Project folder: [`02-react-lab/04-collaborative-kanban`](./)
- Project README: [`02-react-lab/04-collaborative-kanban/README.md`](README.md)
