// TaskForm.jsx - controlled task editor with beginner-friendly validation.
import { useId, useState } from "react";
import { FiPlus, FiSave, FiX } from "react-icons/fi";
import { taskCategories } from "../data/initialTasks.js";
import { validateTask } from "../utils/taskUtils.js";

const emptyTask = {
    title: "",
    notes: "",
    category: "Learning",
    priority: "Medium",
    dueDate: "",
};

const TaskForm = ({ styles, editingTask, onSave, onCancelEdit }) => {
    const notesId = useId();
    const categoryId = useId();
    const priorityId = useId();
    const dueDateId = useId();
    const [values, setValues] = useState(() =>
        editingTask
            ? {
                  title: editingTask.title,
                  notes: editingTask.notes,
                  category: editingTask.category,
                  priority: editingTask.priority,
                  dueDate: editingTask.dueDate,
              }
            : emptyTask,
    );
    const [errors, setErrors] = useState({});

    const updateField = (event) => {
        const { name, value } = event.target;
        setValues((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: "" }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const nextErrors = validateTask(values);
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        onSave({ ...values, title: values.title.trim(), notes: values.notes.trim() });
        if (!editingTask) setValues(emptyTask);
    };

    return (
        <form className={styles.taskForm} id="task-form" onSubmit={handleSubmit} noValidate>
            <div className={styles.formHeading}>
                <div>
                    <span className={styles.eyebrow}>{editingTask ? "UPDATE TASK" : "QUICK ADD"}</span>
                    <h2>{editingTask ? "Edit your task" : "What needs your attention?"}</h2>
                </div>
                {editingTask && (
                    <button className={styles.quietButton} type="button" onClick={onCancelEdit}>
                        <FiX aria-hidden="true" /> Cancel edit
                    </button>
                )}
            </div>

            <div className={styles.formGrid}>
                <div className={`${styles.field} ${styles.fieldTitle}`}>
                    <label htmlFor="task-title">Task name <span aria-hidden="true">*</span></label>
                    <input
                        id="task-title"
                        name="title"
                        type="text"
                        value={values.title}
                        onChange={updateField}
                        placeholder="e.g. Prepare the project brief"
                        maxLength={100}
                        aria-invalid={Boolean(errors.title)}
                        aria-describedby={errors.title ? "task-title-error" : undefined}
                    />
                    {errors.title && <span className={styles.fieldError} id="task-title-error">{errors.title}</span>}
                </div>

                <div className={styles.field}>
                    <label htmlFor={categoryId}>Category</label>
                    <select id={categoryId} name="category" value={values.category} onChange={updateField}>
                        {taskCategories.map((category) => <option key={category}>{category}</option>)}
                    </select>
                </div>

                <div className={styles.field}>
                    <label htmlFor={priorityId}>Priority</label>
                    <select id={priorityId} name="priority" value={values.priority} onChange={updateField}>
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                    </select>
                </div>

                <div className={styles.field}>
                    <label htmlFor={dueDateId}>Due date</label>
                    <input id={dueDateId} name="dueDate" type="date" value={values.dueDate} onChange={updateField} />
                </div>

                <div className={`${styles.field} ${styles.fieldNotes}`}>
                    <label htmlFor={notesId}>A little detail <span className={styles.optionalLabel}>Optional</span></label>
                    <textarea
                        id={notesId}
                        name="notes"
                        rows="2"
                        value={values.notes}
                        onChange={updateField}
                        placeholder="Add a note that will help you get started."
                        maxLength={300}
                        aria-invalid={Boolean(errors.notes)}
                        aria-describedby={errors.notes ? `${notesId}-error` : undefined}
                    />
                    {errors.notes && <span className={styles.fieldError} id={`${notesId}-error`}>{errors.notes}</span>}
                </div>

                <button className={styles.primaryButton} type="submit">
                    {editingTask ? <FiSave aria-hidden="true" /> : <FiPlus aria-hidden="true" />}
                    {editingTask ? "Save changes" : "Add task"}
                </button>
            </div>
        </form>
    );
};

export default TaskForm;
