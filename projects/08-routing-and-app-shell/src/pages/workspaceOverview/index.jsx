// index.jsx — presents the selected workspace and its current people and next step.
import { TbArrowRight, TbCalendarEvent, TbCircleCheck, TbUsers } from "react-icons/tb";
import { NavLink, useOutletContext } from "react-router-dom";

import styles from "./styles.module.css";

const WorkspaceOverview = () => {
    const { workspace } = useOutletContext();
    const completedItems = workspace.activity.filter(
        (item) => item.status === "Done",
    ).length;

    return (
        <div className={styles.content}>
            <section className={styles.summary}>
                <div>
                    <span className={styles.eyebrow}>Current focus</span>
                    <h2>{workspace.nextStep}</h2>
                    <p>
                        A quick shared snapshot for {workspace.name}. The demo records
                        are included in the project and stay in memory.
                    </p>
                </div>
                <NavLink
                    to="activity"
                    data-title="Review this workspace activity"
                >
                    View activity <TbArrowRight aria-hidden="true" />
                </NavLink>
            </section>

            <div className={styles.metrics}>
                <article className={styles.metric}>
                    <span className={styles.metricIcon}>
                        <TbUsers aria-hidden="true" />
                    </span>
                    <div>
                        <span>People in this space</span>
                        <strong>{workspace.members}</strong>
                    </div>
                </article>
                <article className={styles.metric}>
                    <span className={styles.metricIcon}>
                        <TbCircleCheck aria-hidden="true" />
                    </span>
                    <div>
                        <span>Completed activity</span>
                        <strong>{completedItems}</strong>
                    </div>
                </article>
                <article className={styles.metric}>
                    <span className={styles.metricIcon}>
                        <TbCalendarEvent aria-hidden="true" />
                    </span>
                    <div>
                        <span>Coordinator</span>
                        <strong>{workspace.coordinator}</strong>
                    </div>
                </article>
            </div>

            <section className={styles.recent}>
                <div className={styles.recentHeading}>
                    <div>
                        <span className={styles.eyebrow}>Latest updates</span>
                        <h2>Recent activity</h2>
                    </div>
                    <NavLink to="activity" data-title="See every update">
                        All activity <TbArrowRight aria-hidden="true" />
                    </NavLink>
                </div>

                <ul>
                    {workspace.activity.slice(0, 2).map((item) => (
                        <li key={item.id}>
                            <span className={styles.activityMark} aria-hidden="true" />
                            <div>
                                <strong>{item.title}</strong>
                                <span>{item.owner} · {item.date}</span>
                            </div>
                            <span className={styles.status}>{item.status}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
};

export default WorkspaceOverview;
