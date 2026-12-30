// index.jsx — introduces the demo and opens a community workspace from the overview.
import { TbArrowRight, TbSparkles } from "react-icons/tb";
import { NavLink, useOutletContext } from "react-router-dom";

import PageIntro from "../../components/pageIntro";
import WorkspaceCard from "../../components/workspaceCard";
import { workspaces } from "../../data/workspaces.js";

import styles from "./styles.module.css";

const Home = () => {
    const { lastViewedWorkspace, onSelectWorkspace } = useOutletContext();
    const suggestedWorkspace = workspaces.find(
        (workspace) => workspace.name === lastViewedWorkspace,
    );

    return (
        <section className={styles.page}>
            <PageIntro
                eyebrow="Community operations"
                title="A clearer view of the work around you."
                description="Waypoint gives small teams one calm place to see their spaces, people, and next steps."
                action={
                    <NavLink
                        className={styles.primaryLink}
                        to="/workspaces"
                        data-title="Browse all workspaces"
                    >
                        Browse workspaces
                        <TbArrowRight aria-hidden="true" />
                    </NavLink>
                }
            />

            <section className={styles.welcome} aria-labelledby="welcome-title">
                <div className={styles.welcomeIcon}>
                    <TbSparkles aria-hidden="true" />
                </div>
                <div className={styles.welcomeCopy}>
                    <span>Quick return</span>
                    <h2 id="welcome-title">
                        {suggestedWorkspace
                            ? `Continue with ${suggestedWorkspace.name}`
                            : "Your community work, gathered in one place"}
                    </h2>
                    <p>
                        {suggestedWorkspace
                            ? suggestedWorkspace.nextStep
                            : "Open a workspace to see its people, current focus, and activity."}
                    </p>
                </div>
                {suggestedWorkspace ? (
                    <NavLink
                        className={styles.textLink}
                        to={`/workspaces/${suggestedWorkspace.slug}`}
                        data-title={`Return to ${suggestedWorkspace.name}`}
                    >
                        Open workspace <TbArrowRight aria-hidden="true" />
                    </NavLink>
                ) : (
                    <NavLink
                        className={styles.textLink}
                        to="/guide"
                        data-title="Read the project guide"
                    >
                        See how it works <TbArrowRight aria-hidden="true" />
                    </NavLink>
                )}
            </section>

            <div className={styles.sectionHeading}>
                <div>
                    <span>Shared spaces</span>
                    <h2>Your workspaces</h2>
                </div>
                <NavLink to="/workspaces" data-title="See every workspace">
                    View all <TbArrowRight aria-hidden="true" />
                </NavLink>
            </div>

            <div className={styles.workspaceGrid}>
                {workspaces.map((workspace) => (
                    <WorkspaceCard
                        key={workspace.slug}
                        workspace={workspace}
                        onSelectWorkspace={onSelectWorkspace}
                    />
                ))}
            </div>
        </section>
    );
};

export default Home;
