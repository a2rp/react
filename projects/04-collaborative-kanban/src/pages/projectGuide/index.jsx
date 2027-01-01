// index.jsx - explains the Kanban workflows and maps React concepts to files.
import { NavLink } from "react-router-dom";
import { FiArrowRight, FiBookOpen, FiCheck, FiUsers } from "react-icons/fi";
import styles from "./styles.module.css";

const concepts = [
    {
        number: "01",
        title: "A normalized board keeps card identity stable",
        files: "src/data/seedBoard.js, src/data/boardReducer.js",
        detail: "Columns keep an ordered list of card IDs, while one cards object holds each card's details. Moving a card changes the column lists and its column ID without changing the card ID. That makes the same card stay the same record as it travels across the board.",
    },
    {
        number: "02",
        title: "A reducer describes every board change",
        files: "src/data/boardReducer.js, src/hooks/useBoardHistory.js",
        detail: "A reducer receives the current board and a named action such as card/add or card/move. It returns a new board object instead of editing the old one. The history wrapper stores earlier board snapshots so Undo and Redo can move through recent actions.",
    },
    {
        number: "03",
        title: "Drag and keyboard controls call the same action",
        files: "src/components/boardColumn/index.jsx, src/pages/home/index.jsx",
        detail: "Dragging stores the card ID in a ref because that temporary pointer detail does not need to render. The column drop handler sends the ID and destination to the reducer. Arrow buttons provide the same move and reorder behavior for people using a keyboard or a touch screen.",
    },
    {
        number: "04",
        title: "Filters are derived views of the board",
        files: "src/pages/home/index.jsx",
        detail: "Search, label, owner, and due-date controls do not create a second copy of the board. The visible cards are calculated from the current board and filter values. Clear filters resets those controls without changing any card.",
    },
    {
        number: "05",
        title: "A portal places dialogs above the board",
        files: "src/components/boardDialogs/index.jsx",
        detail: "createPortal renders each dialog under document.body so the board's columns cannot clip it. The dialog gives itself an accessible name, moves focus inside, keeps Tab inside, closes on Escape, and returns focus to the control that opened it. Delete asks for an explicit confirmation.",
    },
    {
        number: "06",
        title: "A small boundary contains board rendering errors",
        files: "src/components/BoardErrorBoundary.jsx, src/pages/home/index.jsx",
        detail: "React error boundaries use a class because React's built-in boundary lifecycle is class based. The boundary replaces only the board region with a recovery message. Resetting its key remounts that region while leaving the surrounding app intact.",
    },
    {
        number: "07",
        title: "The teammate feed is a local simulation",
        files: "src/data/mockRealtime.js, src/pages/home/index.jsx",
        detail: "The mock adapter keeps an in-memory set of listeners. The sample teammate button emits a move event, and useEffectEvent lets the subscription read the newest board and connection state. Paused events queue locally. If a card moved somewhere else before the queued update returns, the board keeps the newer card and announces the conflict.",
    },
    {
        number: "08",
        title: "The interface makes the demo limits visible",
        files: "src/pages/home/index.jsx, src/components/header, src/components/footer",
        detail: "This project keeps all board state in memory. The teammate channel is a same-page demonstration, not a network connection, and no account or server stores changes. Refreshing the page restores the sample board so each learner can start from the same example.",
    },
];

const coverage = [
    {
        title: "Stack and routes",
        files: "package.json, src/App.jsx, src/AppRoutes.jsx, src/config.js",
        detail: "The app uses JavaScript, React, Vite, React Router, and CSS Modules. The board and this guide are separate routes. React Router NavLink keeps internal navigation inside the client app, while lazy imports and a pathname-keyed Suspense boundary load each page when needed.",
    },
    {
        title: "User workflows and state",
        files: "src/pages/home/index.jsx, src/data/boardReducer.js, src/hooks/useBoardHistory.js",
        detail: "People can create, edit, move, reorder, and delete work cards, add and rename columns, search, filter, and recover recent actions. A reducer creates immutable updates over normalized columns and cards. Undo and Redo keep a bounded in-memory history; refreshing resets the demo.",
    },
    {
        title: "Browser APIs and React behavior",
        files: "src/pages/home/index.jsx, src/components/boardColumn/index.jsx, src/components/boardDialogs/index.jsx, src/data/mockRealtime.js",
        detail: "The app uses crypto.randomUUID when available for new IDs, the HTML drag-and-drop dataTransfer API for pointer movement, refs for temporary drag and dialog focus state, createPortal for dialogs, and useEffectEvent for the mock subscription callback. The simulated feed is a same-page JavaScript listener set, not a server API.",
    },
    {
        title: "Accessibility and responsive behavior",
        files: "src/components/boardColumn, src/components/boardDialogs, src/components/header, src/components/footer, src/pages/home/styles.module.css, src/App.module.css",
        detail: "Cards can be moved with labeled buttons as well as dragging. Dialogs have accessible names, receive focus, trap Tab, close with Escape, and restore focus when their opener remains available. The board and shared shell adapt to narrow screens, visible focus styles support keyboard use, and reduced-motion preferences are respected.",
    },
    {
        title: "Errors and verification",
        files: "src/components/BoardErrorBoundary.jsx, package.json, eslint.config.js, vite.config.js",
        detail: "A React Error Boundary provides a retry path around board rendering. ESLint checks source code and Vite creates the production build. The repository does not add a separate automated test suite for this demo; the project was checked with the lint and build scripts.",
    },
];

const ProjectGuide = () => (
    <article className={styles.page}>
        <header className={styles.hero}>
            <div className={styles.heroIcon}><FiBookOpen aria-hidden="true" /></div>
            <p className={styles.eyebrow}>DAYMARK BOARD / PROJECT GUIDE</p>
            <h1>How this board works</h1>
            <p>
                Daymark is a small Kanban workspace for people learning how React organizes a
                multi-step product project. It helps a team see the next task, move work between
                stages, and understand the state transitions behind those interactions.
            </p>
            <div className={styles.heroActions}>
                <NavLink to="/">
                    <FiArrowRight aria-hidden="true" />
                    Back to the board
                </NavLink>
            </div>
        </header>

        <section className={styles.workflow}>
            <div className={styles.sectionHeading}>
                <FiUsers aria-hidden="true" />
                <h2>Start with a task, then move it forward</h2>
            </div>
            <ol className={styles.steps}>
                <li><span>1</span><div><strong>Find the work</strong><p>Search by title, description, or owner, then narrow the list by label or due date.</p></div></li>
                <li><span>2</span><div><strong>Make a change</strong><p>Add a task, edit its details, rename a stage, or adjust its title directly on the card.</p></div></li>
                <li><span>3</span><div><strong>Move the card</strong><p>Drag it to a stage, or use the labeled arrow controls when you do not want to drag.</p></div></li>
                <li><span>4</span><div><strong>Recover or collaborate</strong><p>Undo a recent mistake or try the local teammate simulation, including pause and reconnect.</p></div></li>
            </ol>
        </section>

        <section className={styles.conceptSection}>
            <div className={styles.sectionHeading}>
                <FiCheck aria-hidden="true" />
                <h2>React and browser concepts, in the code</h2>
            </div>
            <div className={styles.concepts}>
                {concepts.map((concept) => (
                    <section className={styles.concept} key={concept.number}>
                        <span className={styles.number}>{concept.number}</span>
                        <div>
                            <h3>{concept.title}</h3>
                            <code>{concept.files}</code>
                            <p>{concept.detail}</p>
                        </div>
                    </section>
                ))}
            </div>
        </section>

        <section className={styles.conceptSection}>
            <div className={styles.sectionHeading}>
                <FiBookOpen aria-hidden="true" />
                <h2>Project coverage map</h2>
            </div>
            <div className={styles.concepts}>
                {coverage.map((item) => (
                    <section className={styles.concept} key={item.title}>
                        <div>
                            <h3>{item.title}</h3>
                            <code>{item.files}</code>
                            <p>{item.detail}</p>
                        </div>
                    </section>
                ))}
            </div>
        </section>

        <section className={styles.limits}>
            <p className={styles.eyebrow}>WHAT THIS DEMO DOES NOT DO</p>
            <h2>One browser, no hidden backend</h2>
            <p>
                The board resets after refresh. The teammate update is emitted inside this page,
                not sent to another person or browser. There are no accounts, saved workspace,
                server, real-time transport, authorization rules, or conflict-free merge system.
                The reconnect example is a teaching simulation only.
            </p>
        </section>
    </article>
);

export default ProjectGuide;
