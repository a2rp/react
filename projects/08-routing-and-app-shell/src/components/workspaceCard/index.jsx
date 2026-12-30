// index.jsx — links to one workspace route and summarizes its community team.
import { TbArrowUpRight, TbUsers } from "react-icons/tb";
import { NavLink } from "react-router-dom";

import styles from "./styles.module.css";

const WorkspaceCard = ({ workspace, onSelectWorkspace }) => {
    return (
        <article className={styles.card}>
            <div className={styles.topLine}>
                <span className={styles.category}>{workspace.category}</span>
                <span className={styles.status}>{workspace.status}</span>
            </div>

            <h2>
                <NavLink
                    to={`/workspaces/${workspace.slug}`}
                    data-title={`Open ${workspace.name}`}
                    onClick={() => onSelectWorkspace(workspace.name)}
                >
                    {workspace.name}
                    <TbArrowUpRight aria-hidden="true" />
                </NavLink>
            </h2>
            <p>{workspace.summary}</p>

            <div className={styles.bottomLine}>
                <span>
                    <TbUsers aria-hidden="true" />
                    {workspace.members} members
                </span>
                <span>Lead: {workspace.coordinator}</span>
            </div>
        </article>
    );
};

export default WorkspaceCard;
