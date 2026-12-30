// index.jsx — explains Waypoint's purpose and maps the routing examples to source files.
import { TbArrowRight, TbRoute, TbStack2, TbWorldSearch } from "react-icons/tb";
import { NavLink } from "react-router-dom";

import styles from "./styles.module.css";

const concepts = [
    {
        icon: TbRoute,
        title: "Nested screens",
        description:
            "A workspace route keeps its heading and tabs while the overview or activity view changes inside it.",
        source: "src/AppRoutes.jsx · src/pages/workspaceLayout/",
    },
    {
        icon: TbWorldSearch,
        title: "URL-backed filters",
        description:
            "Activity search and status filters use the q and status query parameters, so the view can be copied or reloaded.",
        source: "src/pages/workspaceActivity/index.jsx",
    },
    {
        icon: TbStack2,
        title: "Shared state and composition",
        description:
            "The app shell owns the last selected workspace in memory, then passes it to the routes that need it.",
        source: "src/App.jsx · src/components/workspaceCard/",
    },
];

const ProjectGuide = () => {
    return (
        <article className={styles.page}>
            <span className={styles.eyebrow}>Project guide · About</span>
            <h1>Routing and App Shell</h1>
            <p className={styles.lead}>
                Waypoint is a small community operations workspace for volunteer
                coordinators and local groups. It gives them one consistent place to
                find a shared space, check its current focus, and review updates. The
                project demonstrates how a React app can move between related screens
                without rebuilding the shared navigation and page frame.
            </p>

            <section className={styles.workflow}>
                <div>
                    <span className={styles.eyebrow}>How the demo works</span>
                    <h2>Move from a community overview to the details that matter.</h2>
                    <p>
                        Choose a workspace, review its summary, then open its activity
                        route. Search or status changes update the URL. Reloading or
                        sharing that address restores the same filtered list.
                    </p>
                </div>
                <NavLink to="/workspaces" data-title="Browse the workspace list">
                    Browse workspaces <TbArrowRight aria-hidden="true" />
                </NavLink>
            </section>

            <section className={styles.conceptSection} aria-labelledby="concept-title">
                <div className={styles.sectionHeading}>
                    <span className={styles.eyebrow}>React concepts</span>
                    <h2 id="concept-title">What this project demonstrates</h2>
                </div>
                <div className={styles.conceptGrid}>
                    {concepts.map(({ icon: Icon, title, description, source }) => (
                        <article className={styles.conceptCard} key={title}>
                            <span className={styles.conceptIcon}>
                                <Icon aria-hidden="true" />
                            </span>
                            <h3>{title}</h3>
                            <p>{description}</p>
                            <code>{source}</code>
                        </article>
                    ))}
                </div>
            </section>

            <section className={styles.sourceMap} aria-labelledby="source-title">
                <div className={styles.sectionHeading}>
                    <span className={styles.eyebrow}>Source map</span>
                    <h2 id="source-title">Where to look in the code</h2>
                </div>
                <dl>
                    <div>
                        <dt>App shell and shared state</dt>
                        <dd><code>src/App.jsx</code> composes the fixed sidebar, header, route content, and footer.</dd>
                    </div>
                    <div>
                        <dt>Route matching and loading</dt>
                        <dd><code>src/AppRoutes.jsx</code> lazy-loads route components inside a pathname-keyed Suspense boundary.</dd>
                    </div>
                    <div>
                        <dt>Nested workspace content</dt>
                        <dd><code>src/pages/workspaceLayout/</code> reads the route parameter and renders child routes with Outlet.</dd>
                    </div>
                    <div>
                        <dt>Saved-in-URL activity filters</dt>
                        <dd><code>useSearchParams</code> keeps text and status filters in the browser address.</dd>
                    </div>
                    <div>
                        <dt>Route recovery</dt>
                        <dd><code>errorElement</code> renders <code>src/pages/routeError/</code> when a loader, route, or lazy screen fails.</dd>
                    </div>
                </dl>
            </section>

            <p className={styles.limitNote}>
                This is a frontend-only learning demo. Workspace records are sample
                data held in source code, and the last selected workspace resets when
                the page refreshes. It does not provide accounts, shared persistence,
                or production operations.
            </p>
        </article>
    );
};

export default ProjectGuide;
