// index.jsx renders task details and keeps editing controls close to the selected card.
import { useState } from "react";
import { FiCalendar, FiEdit2, FiSave, FiTrash2, FiX } from "react-icons/fi";
import { taskStatuses } from "../../../data/plannerData.js";
import styles from "./styles.module.css";

const getInitials = (name) => name.split(" ").map((part) => part[0]).join("");

const TaskCard = ({ task, members, onStatusChange, onUpdate, onRemove }) => {
    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState(task.title);
    const [project, setProject] = useState(task.project);
    const [assignee, setAssignee] = useState(task.assignee);
    const [priority, setPriority] = useState(task.priority);
    const [due, setDue] = useState(task.due);

    const handleRemove = () => {
        const confirmed = window.confirm(`Remove “${task.title}” from this demo workspace?`);

        if (confirmed) onRemove(task.id);
    };

    const handleUpdate = (event) => {
        event.preventDefault();
        onUpdate({ ...task, title: title.trim(), project: project.trim(), assignee, priority, due: due.trim() || "No date" });
        setEditing(false);
    };

    return (
        <article className={styles.card}>
            <div className={styles.cardTop}>
                <span className={`${styles.priority} ${styles[task.priority.toLowerCase()]}`}>
                    {task.priority} priority
                </span>
                <button
                    className={styles.editButton}
                    type="button"
                    aria-label={`${editing ? "Cancel editing" : "Edit"} ${task.title}`}
                    data-title={editing ? "Cancel edit" : "Edit task"}
                    onClick={() => {
                        setTitle(task.title);
                        setProject(task.project);
                        setAssignee(task.assignee);
                        setPriority(task.priority);
                        setDue(task.due);
                        setEditing((value) => !value);
                    }}
                >
                    {editing ? <FiX aria-hidden="true" /> : <FiEdit2 aria-hidden="true" />}
                </button>
                <button
                    className={styles.removeButton}
                    type="button"
                    aria-label={`Remove ${task.title}`}
                    data-title="Remove task"
                    onClick={handleRemove}
                >
                    <FiTrash2 aria-hidden="true" />
                </button>
            </div>
            {editing ? (
                <form className={styles.editForm} onSubmit={handleUpdate}>
                    <label>Task name<input value={title} onChange={(event) => setTitle(event.target.value)} required maxLength={72} /></label>
                    <label>Project<input value={project} onChange={(event) => setProject(event.target.value)} required maxLength={32} /></label>
                    <label>Owner<select value={assignee} onChange={(event) => setAssignee(event.target.value)}>{members.map((member) => <option key={member}>{member}</option>)}</select></label>
                    <div className={styles.editRow}>
                        <label>Priority<select value={priority} onChange={(event) => setPriority(event.target.value)}><option>Low</option><option>Medium</option><option>High</option></select></label>
                        <label>Due<input value={due} onChange={(event) => setDue(event.target.value)} maxLength={16} /></label>
                    </div>
                    <button className={styles.saveButton} type="submit"><FiSave aria-hidden="true" /> Save task</button>
                </form>
            ) : (
                <>
                    <h3>{task.title}</h3>
                    <p className={styles.projectName}>{task.project}</p>
                    <div className={styles.cardDetails}>
                        <span className={styles.assignee}>
                            <span className={styles.avatar} aria-hidden="true">{getInitials(task.assignee)}</span>
                            {task.assignee}
                        </span>
                        <span className={styles.dueDate}><FiCalendar aria-hidden="true" /> {task.due}</span>
                    </div>
                    <label className={styles.statusField}>
                        <span>Task status</span>
                        <select
                            value={task.status}
                            onChange={(event) => onStatusChange(task.id, event.target.value)}
                        >
                            {taskStatuses.map((status) => <option key={status}>{status}</option>)}
                        </select>
                    </label>
                </>
            )}
        </article>
    );
};

export default TaskCard;
