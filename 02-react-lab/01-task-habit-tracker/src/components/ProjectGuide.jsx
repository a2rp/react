// ProjectGuide.jsx - explains Daymark's features, React concepts, and technical limits.
import {
    FiBookOpen,
    FiCalendar,
    FiCheckSquare,
    FiCode,
    FiDatabase,
    FiFilter,
    FiSmartphone,
} from "react-icons/fi";

const ProjectGuide = ({ styles }) => (
    <section className={styles.guideSection} id="project-guide" aria-labelledby="guide-title">
        <div className={styles.sectionHeading}>
            <div>
                <span className={styles.eyebrow}>PROJECT GUIDE</span>
                <h2 id="guide-title">How Daymark is put together</h2>
                <p>A beginner-friendly map of the app's workflows, React ideas, and tools.</p>
            </div>
            <FiBookOpen className={styles.guideIcon} aria-hidden="true" />
        </div>

        <div className={styles.guideGrid}>
            <article className={styles.guideCard}>
                <span className={styles.guideCardIcon}><FiCode aria-hidden="true" /></span>
                <h3>React and component flow</h3>
                <p>Daymark is a one-page planner for one person. It uses JSX, function components, props, event handlers, conditional UI, and keyed lists. The home page owns shared task and habit state, then passes each component the data and callbacks it needs.</p>
                <p><code>src/pages/home/index.jsx</code> composes the screen; files in <code>src/components/</code> keep each part focused.</p>
            </article>

            <article className={styles.guideCard}>
                <span className={styles.guideCardIcon}><FiCheckSquare aria-hidden="true" /></span>
                <h3>Task forms and CRUD</h3>
                <p>The task form uses controlled inputs and checks the title before submit. People can add and edit tasks, change completion, and delete after an inline confirmation. Functional state updates keep changes based on the latest data.</p>
                <p><code>TaskForm</code>, <code>TaskCard</code>, and <code>TaskList</code> show form state, event handling, reusable props, and list rendering.</p>
            </article>

            <article className={styles.guideCard}>
                <span className={styles.guideCardIcon}><FiFilter aria-hidden="true" /></span>
                <h3>Search, filters, and sorting</h3>
                <p>Task search checks titles and notes. Status, category, priority, and due-date filters can be combined, then the visible tasks can be sorted. These results are derived from the original task list instead of saved as duplicate state.</p>
                <p><code>TaskFilters</code> renders the controls; pure helpers in <code>src/utils/taskUtils.js</code> apply and test the rules.</p>
            </article>

            <article className={styles.guideCard}>
                <span className={styles.guideCardIcon}><FiCalendar aria-hidden="true" /></span>
                <h3>Habit cadence and dates</h3>
                <p>Habits can repeat every day or on weekdays. A person records today's check-in and sees the recent seven-day history and current cadence-aware streak. Date keys use the browser's local calendar day.</p>
                <p><code>HabitTracker</code> handles the interaction; <code>src/utils/habitUtils.js</code> calculates dates and streaks.</p>
            </article>

            <article className={styles.guideCard}>
                <span className={styles.guideCardIcon}><FiDatabase aria-hidden="true" /></span>
                <h3>Browser storage and recovery</h3>
                <p>The custom <code>useLocalStorage</code> hook reads tasks and habits from browser local storage and saves later changes. Invalid saved JSON or records fall back to safe starter data instead of breaking the page.</p>
                <p>Data stays in this browser. There is no server, account, remote API, cross-device sync, or reminder service.</p>
            </article>

            <article className={styles.guideCard}>
                <span className={styles.guideCardIcon}><FiSmartphone aria-hidden="true" /></span>
                <h3>Accessible, responsive interface</h3>
                <p>Semantic sections and labeled controls support assistive technology. The mobile navigation exposes its open state, closes with Escape or an outside click, and works with touch. Focus styles, empty states, and reduced-motion support cover common interface needs.</p>
                <p>The layout uses CSS Modules and responsive CSS; icons come from React Icons.</p>
            </article>
        </div>

        <div className={styles.guideNote}>
            <strong>Tools and how to explore the code</strong>
            <span>The app uses React 19 and Vite. ESLint checks source rules, and Node's built-in test runner checks the pure task and habit utilities. Start in <code>src/pages/home/index.jsx</code>, then follow its imports into components, the storage hook, and utility tests.</span>
        </div>
    </section>
);

export default ProjectGuide;
