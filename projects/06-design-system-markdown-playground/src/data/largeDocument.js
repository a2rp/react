// largeDocument.js - Provides repeatable sample text for rendering performance comparisons.
const largeDocument = `# A practical guide to reusable interface systems

> A good component system makes common choices easy to repeat and uncommon choices easy to notice.

## 1. Start with a clear purpose

Design systems work best when they solve a real product problem. They give teams consistent building blocks, shared language, and documented behavior. Keep the first version small and make each component answer a clear question.

| Part | Purpose | Example |
| --- | --- | --- |
| Token | Shared visual value | Accent color |
| Component | Reusable behavior and appearance | Button |
| Pattern | A composed user workflow | Confirmation dialog |


### Keep the interface understandable

Use readable labels, explicit states, and predictable keyboard behavior. Reuse should make the product easier to use, not only easier to code. A component should explain what it does through its name, visible text, and semantic HTML.

~~~jsx
const SaveButton = ({ onSave }) => (
    <button type="button" onClick={onSave}>
        Save changes
    </button>
);
~~~

The browser already provides reliable behavior for buttons, forms, focus, links, and dialogs. Start from those semantics, then add only the styling and interaction that the product needs.

## 2. Make rendering a user experience decision

Typing into an editor should stay immediate even when a preview has a lot of work to do. React provides scheduling tools so important updates can render before less urgent work. These tools do not make computation itself faster. They help React decide what to show first.

### Measure before optimizing

The Profiler reports render timing so a team can compare a change. Measurements vary by browser and device. Use them to spot a trend, then inspect the actual interaction with keyboard, pointer, and assistive technology.

### Prefer the simplest effective strategy

Start with ordinary state updates. Add deferred rendering when a visibly expensive section causes typing to lag. Use memoization when a measured value or component is needlessly recalculated. A compiler can automate some memoization decisions, but it does not replace a clear component structure.

## 3. Keep the content safe and useful

Markdown is a convenient format for notes and documentation. User text is still untrusted input. A maintained parser and sanitizer allow common formatting while removing unsafe HTML attributes and elements. External links should clearly open in a new tab.

## 4. Check the details

- Test labels and help text with keyboard navigation.
- Keep focus visible and restore it after dialogs close.
- Respect the reduced-motion preference.
- Give responsive tables a local scrolling area when they cannot wrap.
- Explain the limits of sample data and browser-only storage.
`;

const createLargeDocument = (sections = 26) =>
    Array.from({ length: sections }, (_, index) =>
        `${largeDocument}\n\n## Generated section ${index + 2}\n\nThis repeated section gives the preview enough content to compare immediate and deferred rendering without making a network request or changing the source document.`,
    ).join("\n\n---\n\n");

export { createLargeDocument };
export default largeDocument;
