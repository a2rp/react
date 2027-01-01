# 08 — Production Quality: TypeScript, Testing & CI/CD

## Project overview

This is a cross-project quality track rather than a separate user-facing app. Apply it to the storefront and Kanban first, then reuse the same practices across the other React Lab projects. The outcome is confidence that features work, accessibility holds, and changes can be checked automatically.

## TypeScript coverage

- Type component props, children, event handlers, refs, reducer actions, and async results.
- Use discriminated unions for task, request, form, and reducer states.
- Build generic types for reusable table/list components and custom Hooks.
- Type context values safely and avoid unsafe casts where runtime validation is needed.
- Understand when a type describes compile-time expectations versus when input needs runtime validation.

## Testing coverage

- Unit-test pure reducers, formatters, filters, validators, and state transition helpers.
- Use Vitest and React Testing Library to test user-visible behavior, not component internals.
- Mock network requests for success, slow response, failure, cancellation, and retry cases.
- Test forms, keyboard interaction, accessible names, focus handling, dialogs, and error boundaries.
- Add Playwright end-to-end flows for a complete checkout and a realistic Kanban interaction.
- Keep tests deterministic and avoid testing implementation details such as private state variables.

## Quality and delivery coverage

- Run lint, typecheck, unit/integration tests, and production build in CI.
- Add an accessibility scan and a small set of responsive-browser checks.
- Track performance budgets for route chunks and the large Markdown/table experiences.
- Use environment variables safely and keep secrets out of the repository and client bundles.
- Document how to run the app, tests, and checks locally.

## Suggested rollout

1. Add TypeScript to one existing app and type its core data model.
2. Add unit tests for pure logic and integration tests for the main user journey.
3. Add API mocks and cover loading/error/empty states.
4. Add one end-to-end flow in Playwright.
5. Add CI checks and require them to pass before treating the project as complete.
6. Reuse the setup and lessons across the remaining apps without forcing identical architecture everywhere.

## Completion checks

- A clean checkout can install, typecheck, test, and build using documented commands.
- Critical user journeys have behavior-focused integration and E2E coverage.
- Async and error states are covered, not only happy paths.
- CI reports failures clearly and does not expose secrets.
