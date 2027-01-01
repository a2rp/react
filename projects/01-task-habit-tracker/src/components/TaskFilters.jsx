// TaskFilters.jsx - search and combined task filters, kept separate from task data.
import { FiRotateCcw, FiSearch, FiSliders } from "react-icons/fi";
import { taskCategories } from "../data/initialTasks.js";

const TaskFilters = ({ styles, filters, counts, onChange, onClear }) => {
    const update = (name, value) => onChange((current) => ({ ...current, [name]: value }));
    const hasFilters = Object.entries(filters).some(([key, value]) => {
        const defaults = { search: "", status: "all", category: "all", priority: "all", dueDate: "all", sortBy: "due" };
        return value !== defaults[key];
    });

    return (
        <div className={styles.filterPanel}>
            <div className={styles.filterTopline}>
                <div className={styles.sectionLabel}>
                    <FiSliders aria-hidden="true" />
                    <span>Find a task</span>
                </div>
                {hasFilters && (
                    <button className={styles.clearButton} type="button" onClick={onClear}>
                        <FiRotateCcw aria-hidden="true" /> Reset filters
                    </button>
                )}
            </div>

            <div className={styles.searchField}>
                <FiSearch aria-hidden="true" />
                <label className={styles.srOnly} htmlFor="task-search">Search tasks</label>
                <input
                    id="task-search"
                    type="search"
                    placeholder="Search tasks and notes..."
                    value={filters.search}
                    onChange={(event) => update("search", event.target.value)}
                />
                <span>{counts.total} total</span>
            </div>

            <div className={styles.statusTabs} role="group" aria-label="Task status filter">
                {[
                    ["all", "All", counts.total],
                    ["open", "Open", counts.open],
                    ["completed", "Done", counts.completed],
                ].map(([value, label, count]) => (
                    <button
                        className={filters.status === value ? styles.statusActive : ""}
                        type="button"
                        key={value}
                        aria-pressed={filters.status === value}
                        onClick={() => update("status", value)}
                    >
                        {label}<span>{count}</span>
                    </button>
                ))}
            </div>

            <div className={styles.filterGrid}>
                <label>
                    <span>Category</span>
                    <select value={filters.category} onChange={(event) => update("category", event.target.value)}>
                        <option value="all">Every category</option>
                        {taskCategories.map((category) => <option key={category}>{category}</option>)}
                    </select>
                </label>
                <label>
                    <span>Priority</span>
                    <select value={filters.priority} onChange={(event) => update("priority", event.target.value)}>
                        <option value="all">Any priority</option>
                        <option>High</option><option>Medium</option><option>Low</option>
                    </select>
                </label>
                <label>
                    <span>Due date</span>
                    <select value={filters.dueDate} onChange={(event) => update("dueDate", event.target.value)}>
                        <option value="all">Any date</option>
                        <option value="next-seven-days">Next 7 days</option>
                        <option value="overdue">Overdue</option>
                        <option value="scheduled">Has a date</option>
                        <option value="unscheduled">No due date</option>
                    </select>
                </label>
                <label>
                    <span>Sort by</span>
                    <select value={filters.sortBy} onChange={(event) => update("sortBy", event.target.value)}>
                        <option value="due">Due date</option>
                        <option value="priority">Priority</option>
                        <option value="recent">Recently added</option>
                    </select>
                </label>
            </div>
        </div>
    );
};

export default TaskFilters;
