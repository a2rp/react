// taskUtils.js - pure helpers for validation, filtering, and task ordering.
export const validateTask = (values) => {
    const errors = {};
    const title = values.title.trim();

    if (!title) {
        errors.title = "Add a task name so you know what to do.";
    } else if (title.length > 80) {
        errors.title = "Keep the task name under 80 characters.";
    }

    if (values.notes.length > 280) {
        errors.notes = "Keep the note under 280 characters.";
    }

    return errors;
};

const priorityRank = { High: 0, Medium: 1, Low: 2 };
const getLocalDateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

export const filterAndSortTasks = (tasks, filters, today = new Date()) => {
    const dayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const nextWeek = new Date(dayStart);
    nextWeek.setDate(nextWeek.getDate() + 7);

    return tasks
        .filter((task) => {
            const query = filters.search.trim().toLocaleLowerCase();
            const matchesSearch =
                !query ||
                `${task.title} ${task.notes}`.toLocaleLowerCase().includes(query);
            const matchesStatus =
                filters.status === "all" ||
                (filters.status === "open" && !task.completed) ||
                (filters.status === "completed" && task.completed);
            const matchesCategory =
                filters.category === "all" || task.category === filters.category;
            const matchesPriority =
                filters.priority === "all" || task.priority === filters.priority;

            let matchesDueDate = true;
            if (filters.dueDate === "scheduled") matchesDueDate = Boolean(task.dueDate);
            if (filters.dueDate === "unscheduled") matchesDueDate = !task.dueDate;
            if (filters.dueDate === "overdue") {
                matchesDueDate =
                    Boolean(task.dueDate) &&
                    task.dueDate < getLocalDateKey(dayStart) &&
                    !task.completed;
            }
            if (filters.dueDate === "next-seven-days") {
                const due = task.dueDate ? new Date(`${task.dueDate}T00:00:00`) : null;
                matchesDueDate = Boolean(due && due >= dayStart && due <= nextWeek);
            }

            return (
                matchesSearch &&
                matchesStatus &&
                matchesCategory &&
                matchesPriority &&
                matchesDueDate
            );
        })
        .sort((first, second) => {
            if (filters.sortBy === "priority") {
                return priorityRank[first.priority] - priorityRank[second.priority];
            }
            if (filters.sortBy === "recent") {
                return new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime();
            }
            if (!first.dueDate) return second.dueDate ? 1 : 0;
            if (!second.dueDate) return -1;
            return first.dueDate.localeCompare(second.dueDate);
        });
};

export const formatDueDate = (dateValue) => {
    if (!dateValue) return "No due date";
    return new Intl.DateTimeFormat("en", {
        month: "short",
        day: "numeric",
        year: "numeric",
    }).format(new Date(`${dateValue}T00:00:00`));
};
