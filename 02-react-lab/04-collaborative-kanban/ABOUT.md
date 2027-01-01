# 04 - Real-Time Collaborative Kanban Board

## Project overview

Build a board for organizing work across columns, with drag-and-drop, inline editing, history, and dialogs. Start as a single-user local app; add simulated collaboration first, then an optional backend if the learning goal calls for real synchronization.

## What the user can do

- Create, edit, move, and delete cards across configurable columns.
- Reorder cards with drag-and-drop and provide keyboard-accessible move controls.
- Search cards and filter by label, owner, or due date.
- Edit a card inline and open a detail dialog rendered through a portal.
- Undo and redo recent board actions.
- See a toast or confirmation dialog for important actions.
- In an optional realtime phase, see remote changes and handle reconnecting or conflicts.

## React concepts to demonstrate

- `useReducer` or a pure board-state module for complex transitions and history.
- `React.memo`, `useMemo`, and `useCallback` only after profiling identifies unnecessary work.
- `useRef` for focus management, drag state that should not render, and DOM measurement.
- `createPortal` for dialogs and toasts, while preserving React event bubbling and accessibility.
- Error Boundaries for isolating a failing board region, plus reset/retry behavior.
- `useEffectEvent` for effect-connected callbacks that need current values without reconnecting unnecessarily.
- `<Activity>` for preserving hidden panel state and `<ViewTransition>` for a focused animation experiment when supported.
- State normalization, stable IDs, immutable updates, and optimistic remote updates.

## Accessibility and interaction requirements

- Dragging must not be the only way to move a card; provide keyboard controls.
- Dialogs need an accessible name, focus entry, focus return, and Escape handling where suitable.
- Announce completed moves to assistive technology without making the UI noisy.
- Respect reduced-motion preferences and keep transitions subtle.

## Build sequence

1. Model columns and cards and render a static board.
2. Add reducer actions and inline editing.
3. Add keyboard-operable movement, then pointer drag-and-drop.
4. Add portals, dialogs, toast feedback, and error recovery.
5. Add undo/redo and measure before optimizing.
6. Add a mock realtime adapter; only then consider a real transport.

## Completion checks

- Cards keep identity when moved and state does not mutate in place.
- All key operations work without a pointer.
- Dialog focus behavior and error recovery are tested.
- Performance changes are justified by profiling rather than blanket memoization.
