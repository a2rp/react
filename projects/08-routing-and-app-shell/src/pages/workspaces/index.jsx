// index.jsx — lists the available community areas and links into parameterized routes.
import { TbArrowRight } from "react-icons/tb";
import { NavLink, useOutletContext } from "react-router-dom";

import PageIntro from "../../components/pageIntro";
import WorkspaceCard from "../../components/workspaceCard";
import { workspaces } from "../../data/workspaces.js";

import styles from "./styles.module.css";

const Workspaces = () => {
    const { onSelectWorkspace } = useOutletContext();

    return (
        <section className={styles.page}>
            <PageIntro
                eyebrow="Shared spaces"
                title="Workspaces"
                description="Each workspace has its own overview and activity stream, while keeping the same navigation and page frame."
                action={
                    <NavLink
                        className={styles.guideLink}
                        to="/guide"
                        data-title="Read the project guide"
                    >
                        How routing works <TbArrowRight aria-hidden="true" />
                    </NavLink>
                }
            />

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

export default Workspaces;
