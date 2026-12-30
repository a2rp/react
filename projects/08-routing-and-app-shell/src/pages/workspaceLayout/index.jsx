// index.jsx — reads a workspace route parameter and composes its shared nested page.
import { NavLink, Outlet, useOutletContext, useParams } from "react-router-dom";

import PageIntro from "../../components/pageIntro";
import { getWorkspace } from "../../data/workspaces.js";

import styles from "./styles.module.css";

const WorkspaceLayout = () => {
    const { workspaceSlug } = useParams();
    const { onSelectWorkspace } = useOutletContext();
    // The parent route loader has already checked this parameter against demo data.
    const workspace = getWorkspace(workspaceSlug);

    const selectCurrentWorkspace = () => onSelectWorkspace(workspace.name);

    return (
        <section className={styles.page}>
            <PageIntro
                eyebrow={workspace.category}
                title={workspace.name}
                description={workspace.summary}
            />

            <nav className={styles.workspaceNav} aria-label={`${workspace.name} pages`}>
                <NavLink
                    to="."
                    end
                    data-title="Workspace overview"
                    onClick={selectCurrentWorkspace}
                >
                    Overview
                </NavLink>
                <NavLink
                    to="activity"
                    data-title="Workspace activity"
                    onClick={selectCurrentWorkspace}
                >
                    Activity
                </NavLink>
            </nav>

            <Outlet context={{ workspace, onSelectWorkspace }} />
        </section>
    );
};

export default WorkspaceLayout;
