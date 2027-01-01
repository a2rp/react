// MarkdownLab - Coordinates editing, deferred preview work, sample loading, and profiling.
import { Profiler, useDeferredValue, useId, useMemo, useRef, useState, useTransition } from "react";
import { FiArrowDown, FiCheck, FiCopy, FiZap } from "react-icons/fi";
import MarkdownPreview from "../markdownPreview/index.jsx";
import MeasuredPopover from "../measuredPopover/index.jsx";
import { createLargeDocument } from "../../data/largeDocument.js";
import styles from "./styles.module.css";

const starterMarkdown = `# A calm place to shape ideas

Workbench pairs an accessible **component gallery** with a live Markdown preview.

## Start with a small change

- Edit this text on the left.
- Watch the preview on the right.
- Load a larger document to compare scheduling.

> React can keep an urgent input update responsive while lower-priority preview work catches up.

| Pattern | Why it helps |
| --- | --- |
| Semantic controls | Native keyboard behavior |
| Deferred preview | Keeps typing responsive |

~~~jsx
const title = "Readable examples";
console.log(title);
~~~

Read the [Markdown guide](https://commonmark.org/help/) to learn the syntax.
`;

const MarkdownLab = () => {
    const [markdown, setMarkdown] = useState(starterMarkdown);
    const largeSample = useMemo(() => createLargeDocument(22), []);
    const [deferPreview, setDeferPreview] = useState(true);
    const [manualMemo, setManualMemo] = useState(false);
    const deferredMarkdown = useDeferredValue(markdown);
    const previewMarkdown = deferPreview ? deferredMarkdown : markdown;
    const previewIsStale = deferPreview && deferredMarkdown !== markdown;
    const [isPending, startTransition] = useTransition();
    const editorId = useId();
    const hintId = useId();
    const latestProfile = useRef({ duration: 0, commits: 0 });
    const [profileSample, setProfileSample] = useState({ duration: 0, commits: 0 });
    const [copied, setCopied] = useState(false);

    // Memoize the expensive word tally only when the user selects the manual mode.
    const memoizedWords = useMemo(() => markdown.trim().split(/\s+/).filter(Boolean).length, [markdown]);
    const wordCount = manualMemo
        ? memoizedWords
        : markdown.trim().split(/\s+/).filter(Boolean).length;

    const loadLargeDocument = () => {
        startTransition(() => setMarkdown(largeSample));
    };

    const loadShortSample = () => {
        startTransition(() => setMarkdown(starterMarkdown));
    };

    const handleProfile = (_id, _phase, actualDuration) => {
        latestProfile.current = {
            duration: Math.round(actualDuration * 100) / 100,
            commits: latestProfile.current.commits + 1,
        };
    };

    const copyMarkdown = async () => {
        await navigator.clipboard.writeText(markdown);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1400);
    };

    return (
        <section className={styles.section} id="playground" aria-labelledby="playground-title">
            <div className={styles.sectionHeading}>
                <div>
                    <p className={styles.eyebrow}>EDITOR + PREVIEW</p>
                    <h2 id="playground-title">Shape the words. See the system respond.</h2>
                    <p>Markdown stays yours. Preview work can catch up without blocking each keystroke.</p>
                </div>
                <MeasuredPopover />
            </div>

            <div className={styles.toolbar}>
                <button type="button" onClick={loadLargeDocument} disabled={isPending}>
                    <FiZap aria-hidden="true" />
                    {isPending ? "Preparing sample…" : "Load large document"}
                </button>
                <button type="button" className={styles.secondary} onClick={loadShortSample}>
                    <FiArrowDown aria-hidden="true" />
                    Restore starter
                </button>
                <button type="button" className={styles.secondary} onClick={copyMarkdown}>
                    {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                    {copied ? "Copied" : "Copy Markdown"}
                </button>
                <span className={styles.wordCount}>{wordCount.toLocaleString()} words</span>
            </div>

            <div className={styles.settings}>
                <label className={styles.checkLabel}>
                    <input
                        type="checkbox"
                        checked={deferPreview}
                        onChange={(event) => setDeferPreview(event.target.checked)}
                    />
                    Defer preview updates
                </label>
                <label className={styles.checkLabel}>
                    <input
                        type="checkbox"
                        checked={manualMemo}
                        onChange={(event) => setManualMemo(event.target.checked)}
                    />
                    Manually memoize word count
                </label>
                <span className={styles.renderState} aria-live="polite">
                    {previewIsStale ? "Preview is catching up…" : "Preview is current"}
                </span>
            </div>

            <div className={styles.workspace}>
                <div className={styles.editorPane}>
                    <div className={styles.paneTop}>
                        <label htmlFor={editorId}>Markdown source</label>
                        <span>GFM enabled</span>
                    </div>
                    <textarea
                        id={editorId}
                        aria-describedby={hintId}
                        spellCheck="false"
                        value={markdown}
                        onChange={(event) => setMarkdown(event.target.value)}
                    />
                    <p className={styles.editorHint} id={hintId}>
                        Markdown is treated as text. Raw HTML and unsafe attributes are removed.
                    </p>
                </div>
                <div className={styles.previewPane}>
                    <div className={styles.paneTop}>
                        <span>Live preview</span>
                        <span>{previewIsStale ? "Updating" : "Ready"}</span>
                    </div>
                    <Profiler id="markdown-preview" onRender={handleProfile}>
                        <div className={previewIsStale ? styles.previewPending : undefined}>
                            <MarkdownPreview markdown={previewMarkdown || "Start writing to see your preview."} />
                        </div>
                    </Profiler>
                </div>
            </div>
            <p className={styles.measureNote}>
                Latest sampled preview: {profileSample.duration} ms · {profileSample.commits} measured commits
                <button type="button" onClick={() => setProfileSample({ ...latestProfile.current })}>
                    Read Profiler sample
                </button>
            </p>
            <p className={styles.conceptNote}>
                <code>useDeferredValue</code> lets urgent typing show first. The manual toggle demonstrates a small
                <code> useMemo</code> trade-off; React Compiler can automate some memoization, but the compiler is not
                enabled for this demo.
            </p>
        </section>
    );
};

export default MarkdownLab;
