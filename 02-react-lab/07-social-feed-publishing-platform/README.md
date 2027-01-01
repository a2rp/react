# Fieldnote: Social Feed and Publishing Platform

- Production URL: [https://07-social-feed-publishing-platform.vercel.app](https://07-social-feed-publishing-platform.vercel.app)
- Project folder: [`02-react-lab/07-social-feed-publishing-platform`](.)
- Project README: [`02-react-lab/07-social-feed-publishing-platform/README.md`](README.md)

Fieldnote is a local-first publishing space for React learners. Fictional members can share useful observations, browse notes by writer or topic, leave nested replies, and react to posts. The app makes the server and client boundaries visible while keeping its demo identities and data away from real accounts or remote services.

![Fieldnote social publishing feed](screenshot.png)

The live demo uses temporary per-instance storage for server actions. Local development saves data in `.data/social.json`.

## Screenshots

![Community feed](screenshots/01-feed.png)

The feed highlights recent notes, topics, and writers.

![Publish a note](screenshots/02-publish-note.png)

The publishing form validates a new note before saving it.

![Note and nested replies](screenshots/03-note-and-replies.png)

A note page shows its author, reactions, and threaded discussion.

![Author profile](screenshots/04-author-profile.png)

Writer profiles show a short bio, activity counts, and their notes.

![Topic filter](screenshots/05-topic-filter.png)

Topic pages filter the feed by an approved tag.

![Project guide](screenshots/06-project-guide.png)

The in-app guide explains the app's React and Next.js coverage.

![Mobile feed](screenshots/07-feed-mobile.png)

The feed adapts to a 390 pixel mobile viewport.

## Routes

- `/` renders the streamed community feed and topic rail.
- `/write` creates a note through a server-backed form.
- `/post/[slug]` displays a note, reactions, replies, and ownership-aware edit or delete controls.
- `/author/[handle]` shows a fictional writer and their notes. Writer counts use a server-created Promise read with React `use()`.
- `/tag/[tag]` filters the feed to one approved topic.
- `/guide` explains the workflows, implementation choices, and demo limits.

## Working features

- Switch between four fictional demo identities. The server signs an eight-hour HttpOnly, same-site cookie and verifies it on each protected action.
- Create, edit, and delete notes with server-side field checks. The server checks post ownership again before allowing an edit or deletion.
- Add comments and replies several levels deep. The server confirms that each parent reply belongs to the same post.
- React optimistically to a note with `useOptimistic`. The saved server result reconciles the immediate count.
- Browse notes by author or topic. Feed, profile, and topic sections stream behind Suspense boundaries, with accessible loading and error states.
- Save demo data in a server-only JSON file under `.data/` locally. On Vercel, actions use temporary per-instance storage because deployed functions cannot write to the bundled project files. Local actions serialize writes and replace the data file atomically, then revalidate affected routes.
- Render note and reply bodies as plain text. Raw HTML is not enabled.
- Use local fictional portrait and editorial SVG artwork, semantic forms, keyboard focus styles, responsive layouts, and reduced-motion support.
- Read the in-app [beginner-friendly project guide](app/guide/page.js) for the source map and concept explanations.

## Technology and concepts

- Next.js 16.5.3 App Router and React 19.3.1 with JavaScript.
- React Server Components for route data and page composition, with small Client Components for form state, optimistic reactions, and browser online status.
- Server Actions with `useActionState`, `useFormStatus`, and `useOptimistic` for publishing, editing, deletion, comments, and reactions.
- `useEffectEvent` keeps the online-status listener current. `Suspense` streams feed sections, and `use()` reads an author-statistics Promise.
- The local file store is deliberately uncached. `revalidatePath` refreshes routes after a mutation; it is separate from Next.js Data Cache behavior.
- Signed demo cookies, server-side allowlists, field validation, plain-text rendering, and ownership checks demonstrate data boundaries without collecting passwords.
- CSS Modules, Next.js image handling for local assets, ESLint, and `next build`.

## Local development

This project uses a local random session key in `.env.local`. The key is ignored by Git. To create a fresh local key in PowerShell, run this in the project folder:

```powershell
node -e "require('node:fs').writeFileSync('.env.local', 'DEMO_SESSION_SECRET=' + require('node:crypto').randomBytes(32).toString('base64url') + '\n')"
npm install
npm run dev
```

Run the project checks with:

```bash
npm run lint
npm run build
```

## Demo limits

This is not a production social network. The demo identities have no passwords or account recovery. The HMAC cookie teaches server-side identity verification, but it is not a substitute for a reviewed authentication provider. Local JSON data is tied to the local process and filesystem. Deployed writes use temporary storage in each Vercel function instance and may disappear after the instance stops or differ between instances. A real shared publishing service needs a hosted database. There is no remote image service, moderation queue, or public production backend.
