// index.jsx contains the planner dashboard, task workflows, settings, and Project guide.
import { useEffect, useMemo, useState } from "react";
import {
    FiArrowRight,
    FiBookOpen,
    FiCalendar,
    FiCheckCircle,
    FiCircle,
    FiClipboard,
    FiPlus,
    FiSettings,
    FiUsers,
} from "react-icons/fi";
import Footer from "../../components/app/Footer.jsx";
import Header from "../../components/app/header/index.jsx";
import BackToTopButton from "../../components/app/backToTopButton/index.jsx";
import TaskCard from "../../components/ui/taskCard/index.jsx";
import usePlanner from "../../hooks/usePlanner.js";
import { taskStatuses } from "../../data/plannerData.js";
import styles from "./styles.module.css";

const currentMember = "Ashish Ranjan";
const filters = ["All tasks", "My tasks", "High priority", "Completed"];

const PlannerPage = () => {
    const { state, dispatch } = usePlanner();
    const [activeFilter, setActiveFilter] = useState("All tasks");
    const [taskTitle, setTaskTitle] = useState("");
    const [taskProject, setTaskProject] = useState("Launch prep");
    const [taskAssignee, setTaskAssignee] = useState(currentMember);
    const [taskPriority, setTaskPriority] = useState("Medium");
    const [taskDue, setTaskDue] = useState("May 23");
    const [workspaceName, setWorkspaceName] = useState(state.workspaceName);
    const [cycle, setCycle] = useState(state.cycle);
    const [notice, setNotice] = useState("");

    useEffect(() => {
        const sectionId = window.location.hash.slice(1);
        if (!sectionId) return;

        const section = document.getElementById(sectionId);
        if (section) {
            const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth";
            section.scrollIntoView({ behavior, block: "start" });
        }
    }, []);

    const activeTasks = state.tasks.filter((task) => task.status !== "Done");
    const completedCount = state.tasks.length - activeTasks.length;
    const highPriorityCount = activeTasks.filter((task) => task.priority === "High").length;
    const progressPercent = state.tasks.length
        ? Math.round((completedCount / state.tasks.length) * 100)
        : 0;

    const visibleTasks = useMemo(() => state.tasks.filter((task) => {
        if (activeFilter === "My tasks") return task.assignee === currentMember;
        if (activeFilter === "High priority") return task.priority === "High";
        if (activeFilter === "Completed") return task.status === "Done";
        return true;
    }), [activeFilter, state.tasks]);

    const workload = state.members.map((member) => ({
        name: member,
        active: activeTasks.filter((task) => task.assignee === member).length,
        done: state.tasks.filter((task) => task.assignee === member && task.status === "Done").length,
    }));

    const handleAddTask = (event) => {
        event.preventDefault();

        const newTask = {
            id: `task-${Date.now()}`,
            title: taskTitle.trim(),
            project: taskProject.trim(),
            assignee: taskAssignee,
            priority: taskPriority,
            status: "Up next",
            due: taskDue.trim() || "No date",
        };

        dispatch({ type: "task/added", task: newTask });
        setTaskTitle("");
        setNotice(`“${newTask.title}” was added to Up next.`);
    };

    const handleSaveWorkspace = (event) => {
        event.preventDefault();
        if (!workspaceName.trim() || !cycle.trim()) {
            setNotice("Workspace name and cycle label cannot be empty.");
            return;
        }

        dispatch({ type: "workspace/renamed", name: workspaceName.trim() });
        dispatch({ type: "workspace/cycleChanged", cycle: cycle.trim() });
        setNotice("Workspace settings are updated.");
    };

    const handleUpdateTask = (task) => {
        dispatch({ type: "task/updated", task });
        setNotice(`“${task.title}” was updated.`);
    };

    const handleStatusChange = (taskId, status) => {
        dispatch({ type: "task/statusChanged", taskId, status });
        setNotice(`Task status changed to ${status}.`);
    };

    const handleRemoveTask = (taskId) => {
        const task = state.tasks.find((item) => item.id === taskId);
        dispatch({ type: "task/removed", taskId });
        setNotice(`“${task?.title}” was removed from this demo.`);
    };

    return (
        <>
            <Header workspaceName={state.workspaceName} />
            <main className={styles.main}>
                <section className={styles.hero} id="overview" aria-labelledby="page-title">
                    <div className={styles.heroCopy}>
                        <span className="eyebrow">TEAM WORKSPACE · {state.cycle}</span>
                        <h1 id="page-title">Make the next step clear.</h1>
                        <p>One calm place to coordinate priorities, owners, and progress for this cycle.</p>
                    </div>
                    <a className={styles.primaryLink} href="#add-task">
                        <FiPlus aria-hidden="true" /> Add a task
                    </a>
                </section>

                <section className={styles.summaryGrid} aria-label="Workspace summary">
                    <article className={`${styles.summaryCard} ${styles.summaryLead}`}>
                        <span className={styles.summaryIcon}><FiClipboard aria-hidden="true" /></span>
                        <div>
                            <p>Open tasks</p>
                            <strong>{activeTasks.length}</strong>
                            <small>{highPriorityCount} high priority</small>
                        </div>
                    </article>
                    <article className={styles.summaryCard}>
                        <span className={`${styles.summaryIcon} ${styles.lilac}`}><FiUsers aria-hidden="true" /></span>
                        <div><p>Team members</p><strong>{state.members.length}</strong><small>Sharing this workspace</small></div>
                    </article>
                    <article className={styles.summaryCard}>
                        <span className={`${styles.summaryIcon} ${styles.gold}`}><FiCheckCircle aria-hidden="true" /></span>
                        <div><p>Cycle complete</p><strong>{progressPercent}%</strong><small>{completedCount} of {state.tasks.length} tasks done</small></div>
                    </article>
                    <article className={styles.summaryCard}>
                        <span className={`${styles.summaryIcon} ${styles.blue}`}><FiCalendar aria-hidden="true" /></span>
                        <div><p>Current cycle</p><strong className={styles.cycleValue}>{state.cycle.split(" · ")[0]}</strong><small>{state.cycle.split(" · ")[1]}</small></div>
                    </article>
                </section>

                <section className={styles.workspaceGrid}>
                    <div className={styles.boardSection} id="tasks">
                        <div className={styles.sectionHeading}>
                            <div>
                                <span className="eyebrow">PLAN TOGETHER</span>
                                <h2>Task board</h2>
                                <p>Updates here are reflected across the workspace.</p>
                            </div>
                            <span className={styles.liveBadge}><FiCircle aria-hidden="true" /> Live demo state</span>
                        </div>

                        <div className={styles.filterBar} role="group" aria-label="Filter tasks">
                            {filters.map((filter) => (
                                <button
                                    className={activeFilter === filter ? styles.activeFilter : ""}
                                    type="button"
                                    key={filter}
                                    aria-pressed={activeFilter === filter}
                                    onClick={() => setActiveFilter(filter)}
                                >
                                    {filter}
                                </button>
                            ))}
                            <span>{visibleTasks.length} shown</span>
                        </div>

                        <div className={styles.lanes}>
                            {taskStatuses.map((status) => {
                                const laneTasks = visibleTasks.filter((task) => task.status === status);

                                return (
                                    <section className={styles.lane} key={status} aria-label={`${status} tasks`}>
                                        <div className={styles.laneHeading}>
                                            <h3>{status}</h3>
                                            <span>{laneTasks.length}</span>
                                        </div>
                                        <div className={styles.taskList}>
                                            {laneTasks.map((task) => (
                                                <TaskCard
                                                    key={task.id}
                                                    task={task}
                                                    members={state.members}
                                                    onStatusChange={handleStatusChange}
                                                    onUpdate={handleUpdateTask}
                                                    onRemove={handleRemoveTask}
                                                />
                                            ))}
                                            {laneTasks.length === 0 && <p className={styles.emptyLane}>No tasks in this view.</p>}
                                        </div>
                                    </section>
                                );
                            })}
                        </div>
                    </div>

                    <aside className={styles.sideColumn} aria-label="Add tasks and team load">
                        <section className={styles.panel} id="add-task">
                            <div className={styles.panelTitle}>
                                <span className={styles.panelIcon}><FiPlus aria-hidden="true" /></span>
                                <div><h2>Add a task</h2><p>Give the next step an owner.</p></div>
                            </div>
                            <form className={styles.taskForm} onSubmit={handleAddTask}>
                                <label>
                                    Task name
                                    <input value={taskTitle} onChange={(event) => setTaskTitle(event.target.value)} placeholder="e.g. Draft launch notes" required maxLength={72} />
                                </label>
                                <label>
                                    Project
                                    <input value={taskProject} onChange={(event) => setTaskProject(event.target.value)} required maxLength={32} />
                                </label>
                                <label>
                                    Owner
                                    <select value={taskAssignee} onChange={(event) => setTaskAssignee(event.target.value)}>
                                        {state.members.map((member) => <option key={member}>{member}</option>)}
                                    </select>
                                </label>
                                <div className={styles.formRow}>
                                    <label>
                                        Priority
                                        <select value={taskPriority} onChange={(event) => setTaskPriority(event.target.value)}>
                                            <option>Low</option><option>Medium</option><option>High</option>
                                        </select>
                                    </label>
                                    <label>
                                        Due
                                        <input value={taskDue} onChange={(event) => setTaskDue(event.target.value)} maxLength={16} />
                                    </label>
                                </div>
                                <button className={styles.submitButton} type="submit"><FiPlus aria-hidden="true" /> Add to board</button>
                            </form>
                        </section>

                        <section className={styles.panel}>
                            <div className={styles.panelTitle}>
                                <span className={`${styles.panelIcon} ${styles.peopleIcon}`}><FiUsers aria-hidden="true" /></span>
                                <div><h2>Team workload</h2><p>Changes as tasks move or get assigned.</p></div>
                            </div>
                            <div className={styles.workloadList}>
                                {workload.map((member) => (
                                    <div className={styles.workloadRow} key={member.name}>
                                        <span className={styles.memberInitials} aria-hidden="true">{member.name.split(" ").map((part) => part[0]).join("")}</span>
                                        <span className={styles.memberName}>{member.name}</span>
                                        <span className={styles.workloadCount}>{member.active} active · {member.done} done</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </aside>
                </section>

                <section className={styles.settingsSection} id="settings">
                    <div className={styles.settingsIntro}>
                        <span className={styles.settingsIcon}><FiSettings aria-hidden="true" /></span>
                        <div>
                            <span className="eyebrow">SHARED WORKSPACE DATA</span>
                            <h2>Workspace settings</h2>
                            <p>Rename the workspace or set the current cycle. The header and overview update from the same state.</p>
                        </div>
                    </div>
                    <form className={styles.settingsForm} onSubmit={handleSaveWorkspace}>
                        <label>
                            Workspace name
                            <input value={workspaceName} onChange={(event) => setWorkspaceName(event.target.value)} required maxLength={36} />
                        </label>
                        <label>
                            Cycle label
                            <input value={cycle} onChange={(event) => setCycle(event.target.value)} required maxLength={40} />
                        </label>
                        <button className={styles.secondaryButton} type="submit">Save settings <FiArrowRight aria-hidden="true" /></button>
                    </form>
                </section>

                <section className={styles.guideSection} id="guide" aria-labelledby="guide-title">
                    <div className={styles.guideLead}>
                        <span className={styles.guideIcon}><FiBookOpen aria-hidden="true" /></span>
                        <div>
                            <span className="eyebrow">PROJECT GUIDE</span>
                            <h2 id="guide-title">A shared plan without scattered state</h2>
                            <p>Northstar is a small project planning desk for teams that need a clear view of tasks, owners, and cycle progress. It solves the drift that happens when each section keeps its own copy of a task or workspace setting. One reducer updates the shared workspace, so the board, summary, workload panel, and header stay consistent.</p>
                            <p>This frontend demo uses fictional sample work and keeps changes in memory. It does not sign in team members, save to a server, or persist after refresh.</p>
                        </div>
                    </div>
                    <div className={styles.guideColumns}>
                        <article>
                            <h3>What to try</h3>
                            <ol>
                                <li>Add or edit a task and watch the open-task count and workload change.</li>
                                <li>Move a card between status lanes and see progress recalculate.</li>
                                <li>Filter to your work or high-priority items.</li>
                                <li>Rename the workspace and cycle, then see the header update.</li>
                            </ol>
                        </article>
                        <article>
                            <h3>React state map</h3>
                            <dl className={styles.sourceMap}>
                                <div><dt><code>useReducer</code></dt><dd><code>src/context/PlannerContext.jsx</code> groups task and workspace changes into named actions.</dd></div>
                                <div><dt><code>useContext</code></dt><dd>The provider makes the same state and dispatch available to distant workspace sections.</dd></div>
                                <div><dt>Custom hook</dt><dd><code>usePlanner()</code> checks the provider and gives components a simple access point.</dd></div>
                                <div><dt>Derived values</dt><dd>The page calculates counts, progress, workload, and filtered task lists from the task source of truth.</dd></div>
                                <div><dt>Immutable updates</dt><dd>Reducer cases return new arrays and objects so React can render each change predictably.</dd></div>
                            </dl>
                        </article>
                    </div>
                </section>
            </main>
            <Footer />
            <BackToTopButton />
            <p className="sr-only" role="status" aria-live="polite">{notice}</p>
        </>
    );
};

export default PlannerPage;
