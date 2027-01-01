// TaskCard.jsx - one task row with completion, editing, and safe delete confirmation.
import { useState } from "react";
import { FiCalendar, FiCheck, FiEdit2, FiFlag, FiTrash2, FiX } from "react-icons/fi";
import { formatDueDate } from "../utils/taskUtils.js";

const TaskCard = ({ styles, task, onToggle, onEdit, onDelete }) => {
    const [confirmingDelete, setConfirmingDelete] = useState(false);
    const isOverdue =
        task.dueDate &&
        task.dueDate < new Date().toISOString().slice(0, 10) &&
        !task.completed;

    return (
        <li className={`${styles.taskCard} ${task.completed ? styles.taskCompleted : ""}`}>
            <button
                className={`${styles.completeButton} ${task.completed ? styles.completeButtonDone : ""}`}
                type="button"
                aria-label={task.completed ? `Mark ${task.title} as open` : `Complete ${task.title}`}
                aria-pressed={task.completed}
                onClick={() => onToggle(task.id)}
            >
                {task.completed && <FiCheck aria-hidden="true" />}
            </button>

            <div className={styles.taskMain}>
                <div className={styles.taskTitleRow}>
                    <h3>{task.title}</h3>
                    <span className={`${styles.priorityBadge} ${styles[`priority${task.priority}`]}`}>
                        <FiFlag aria-hidden="true" /> {task.priority}
                    </span>
                </div>
                {task.notes && <p className={styles.taskNotes}>{task.notes}</p>}
                <div className={styles.taskMeta}>
                    <span className={styles.categoryBadge}>{task.category}</span>
                    <span className={isOverdue ? styles.dueOverdue : ""}>
                        <FiCalendar aria-hidden="true" />
                        {isOverdue ? "Overdue · " : ""}{formatDueDate(task.dueDate)}
                    </span>
                </div>
            </div>

            <div className={styles.taskActions}>
                {confirmingDelete ? (
                    <div className={styles.deleteConfirm} role="group" aria-label={`Confirm deleting ${task.title}`}>
                        <span>Delete this task?</span>
                        <button type="button" onClick={() => onDelete(task.id)}>Delete</button>
                        <button type="button" aria-label="Cancel delete" onClick={() => setConfirmingDelete(false)}>
                            <FiX aria-hidden="true" />
                        </button>
                    </div>
                ) : (
                    <>
                        <button className={styles.iconButton} type="button" aria-label={`Edit ${task.title}`} onClick={() => onEdit(task)}>
                            <FiEdit2 aria-hidden="true" />
                        </button>
                        <button className={styles.iconButton} type="button" aria-label={`Delete ${task.title}`} onClick={() => setConfirmingDelete(true)}>
                            <FiTrash2 aria-hidden="true" />
                        </button>
                    </>
                )}
            </div>
        </li>
    );
};

export default TaskCard;
