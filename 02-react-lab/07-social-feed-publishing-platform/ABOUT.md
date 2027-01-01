# 07 — Full-Stack Social Feed & Publishing Platform

## Project overview

Build a small publishing app with accounts, posts, nested comments, and optimistic reactions. Use a framework that supports React Server Components and Server Actions. Treat authentication and persistence as framework/backend responsibilities, and use safe demo accounts or a local database during learning.

## What the user can do

- Browse a feed, open a post, and navigate to an author or tag page.
- Create, edit, and delete a post through a server-backed form.
- Add nested comments with clear loading and error feedback.
- Like/unlike a post optimistically and reconcile the result when the server responds.
- See authorization-aware states for signed-out and signed-in users.
- Browse a paginated or streamed feed and recover from failed data loads.

## React and framework concepts to demonstrate

- Server rendering, static generation, streaming, hydration, and hydration mismatch debugging.
- React Server Components: server/client boundaries, serializable props, and reducing client JavaScript.
- Framework directives such as `"use client"` and `"use server"` where supported.
- Server Actions and form actions with `useActionState`, `useFormStatus`, and `useOptimistic`.
- `use` for supported Promise/context reading with Suspense, and its rules/limitations.
- `useEffectEvent` for effect-related callbacks when an external connection needs current UI values.
- Cache and revalidation behavior as provided by the selected framework; distinguish framework cache from React APIs.
- `<Suspense>`, loading fallbacks, error boundaries, and accessible form feedback.

## Security and data boundaries

- Never trust client-provided author IDs, permissions, or post ownership; verify authorization on the server.
- Validate and sanitize user-generated content before rendering.
- Keep secrets and database access on the server.
- Make optimistic updates reversible when a server action fails.
- Do not store real user credentials in the learning project.

## Build sequence

1. Render a read-only feed from server data.
2. Add post detail and nested routes.
3. Add forms and server mutations with validation.
4. Add optimistic likes and failure rollback.
5. Add streaming/Suspense and inspect hydration behavior.
6. Add authentication and authorization only with a deliberately chosen local/dev setup.

## Completion checks

- Server-only code and secrets never enter the client bundle.
- Mutations validate input and enforce permissions on the server.
- Optimistic UI rolls back or reconciles correctly after failures.
- The initial server output hydrates without avoidable mismatches.
