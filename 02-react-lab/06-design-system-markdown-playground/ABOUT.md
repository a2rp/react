# 06 - Accessible Design System & Markdown Playground

## Project overview

Build two connected surfaces: a small accessible component library and a Markdown playground that stresses rendering with a large document. The design system supplies reusable controls, while the playground demonstrates responsiveness, layout measurement, and performance trade-offs.

## What the user can do

- Edit Markdown and preview headings, lists, links, code, and tables.
- Load a generated large document and see typing stay responsive while preview work catches up.
- Use accessible buttons, form controls, dialogs, tooltips, and status indicators.
- Open a tooltip/popover that is positioned from measured DOM geometry.
- Test a media-player-style component controlled both declaratively and through a small imperative ref API.
- Toggle theme and reduced-motion settings and inspect component examples.

## React concepts to demonstrate

- `useTransition` and `useDeferredValue` to separate urgent typing from expensive preview updates.
- `useLayoutEffect` for layout measurement only where a pre-paint measurement is truly needed.
- `useImperativeHandle` for a narrow, documented imperative API such as `play()`, `reset()`, or `scrollToTop()`.
- `useId` for hydration-safe accessible relationships such as `aria-describedby` and `htmlFor`.
- `useSyncExternalStore` for browser subscriptions such as online status or `matchMedia`, with a server snapshot when needed.
- `useInsertionEffect` as a library-author concept; do not use it for ordinary component behavior.
- `useEffectEvent` to separate effect-triggered logic from non-reactive event-like work.
- `<Profiler>` and the React DevTools Profiler to compare rendering approaches.
- React Compiler basics and the role of compiler-directed optimization; compare with manual memoization.
- `Activity` and `ViewTransition` as optional modern component experiments.

## Safety and accessibility

- Use a maintained Markdown parser and sanitize untrusted HTML; never inject raw user HTML unsafely.
- Make all controls keyboard-accessible with visible focus styles and clear labels.
- Give tooltips an appropriate interaction model; essential instructions must not exist only in a tooltip.
- Preserve a usable editing experience under reduced motion and at narrow widths.

## Build sequence

1. Create a small component gallery with semantic controls and design tokens.
2. Build the editor and basic preview using a safe parser.
3. Add large-document simulation and measure input latency.
4. Add deferred rendering and compare the before/after experience.
5. Add measured popovers, external browser subscriptions, and the imperative media example.
6. Add accessibility checks and tests for component behavior.

## Completion checks

- Typing stays responsive with the large preview enabled.
- IDs remain unique and label/help relationships work accessibly.
- External subscriptions clean up and have a server-safe snapshot strategy.
- Markdown input cannot execute arbitrary HTML or scripts.
