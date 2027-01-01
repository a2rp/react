// TaskList.jsx - displays task results and a helpful empty state.
import { FiInbox, FiPlus } from "react-icons/fi";
import TaskCard from "./TaskCard.jsx";

const TaskList = ({ styles, tasks, allTaskCount, onToggle, onEdit, onDelete, onAddFirstTask }) => {
    if (tasks.length === 0) {
        const isEmpty = allTaskCount === 0;
        return (
            <div className={styles.emptyState}>
                <span className={styles.emptyIcon}><FiInbox aria-hidden="true" /></span>
                <h3>{isEmpty ? "A clear desk, a fresh start." : "No tasks match those filters."}</h3>
                <p>{isEmpty ? "Add your first task above and give it a simple next step." : "Try another search or clear a filter to see more."}</p>
                {isEmpty && <button className={styles.textAction} type="button" onClick={onAddFirstTask}><FiPlus aria-hidden="true" /> Add your first task</button>}
            </div>
        );
    }

    return (
        <ul className={styles.taskList} aria-label="Tasks">
            {tasks.map((task) => (
                <TaskCard
                    key={task.id}
                    styles={styles}
                    task={task}
                    onToggle={onToggle}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </ul>
    );
};

export default TaskList;
