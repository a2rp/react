// index.jsx - Home page state owner and composer for task, habit, and guide sections.
import { useMemo, useState } from "react";
import { FiCheckCircle, FiClock, FiList, FiTarget } from "react-icons/fi";
import Footer from "../../components/footer/index.jsx";
import HabitTracker from "../../components/HabitTracker.jsx";
import Header from "../../components/Header.jsx";
import ProjectGuide from "../../components/ProjectGuide.jsx";
import TaskFilters from "../../components/TaskFilters.jsx";
import TaskForm from "../../components/TaskForm.jsx";
import TaskList from "../../components/TaskList.jsx";
import { initialTasks } from "../../data/initialTasks.js";
import useLocalStorage from "../../hooks/useLocalStorage.js";
import { filterAndSortTasks } from "../../utils/taskUtils.js";
import styles from "./styles.module.css";

const initialHabits = [
    { id: "habit-water", name: "Drink a glass of water", cadence: "daily", completedDates: [] },
    { id: "habit-reading", name: "Read for ten minutes", cadence: "weekdays", completedDates: [] },
];

const emptyFilters = {
    search: "",
    status: "all",
    category: "all",
    priority: "all",
    dueDate: "all",
    sortBy: "due",
};

const isValidTaskList = (value) =>
    Array.isArray(value) && value.every((task) =>
        task &&
        typeof task.id === "string" &&
        typeof task.title === "string" &&
        typeof task.notes === "string" &&
        typeof task.category === "string" &&
        ["High", "Medium", "Low"].includes(task.priority) &&
        typeof task.completed === "boolean" &&
        typeof task.createdAt === "string",
    );

const isValidHabitList = (value) =>
    Array.isArray(value) && value.every((habit) =>
        habit &&
        typeof habit.id === "string" &&
        typeof habit.name === "string" &&
        ["daily", "weekdays"].includes(habit.cadence) &&
        Array.isArray(habit.completedDates) &&
        habit.completedDates.every((date) => typeof date === "string"),
    );

const createId = () =>
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
};

const Home = () => {
    // The page owns shared records; child components send changes back as callbacks.
    const [tasks, setTasks] = useLocalStorage("daymark.tasks.v1", initialTasks, isValidTaskList);
    const [habits, setHabits] = useLocalStorage("daymark.habits.v1", initialHabits, isValidHabitList);
    const [filters, setFilters] = useState(emptyFilters);
    const [editingTask, setEditingTask] = useState(null);
    const [announcement, setAnnouncement] = useState("");

    // Counts and visible rows are derived from source state instead of duplicated.
    const visibleTasks = useMemo(
        () => filterAndSortTasks(tasks, filters),
        [tasks, filters],
    );
    const taskCounts = useMemo(() => ({
        total: tasks.length,
        open: tasks.filter((task) => !task.completed).length,
        completed: tasks.filter((task) => task.completed).length,
    }), [tasks]);
    const progress = taskCounts.total
        ? Math.round((taskCounts.completed / taskCounts.total) * 100)
        : 0;
    const todayLabel = new Intl.DateTimeFormat("en", {
        weekday: "long",
        month: "long",
        day: "numeric",
    }).format(new Date());

    // These handlers keep task changes immutable and announce important results.
    const saveTask = (values) => {
        if (editingTask) {
            setTasks((current) => current.map((task) =>
                task.id === editingTask.id ? { ...task, ...values } : task,
            ));
            setAnnouncement(`Updated ${values.title}.`);
            setEditingTask(null);
            return;
        }

        const newTask = {
            ...values,
            id: createId(),
            completed: false,
            createdAt: new Date().toISOString(),
        };
        setTasks((current) => [newTask, ...current]);
        setAnnouncement(`Added ${newTask.title}.`);
    };

    const toggleTask = (taskId) => {
        const task = tasks.find((item) => item.id === taskId);
        if (!task) return;
        setTasks((current) => current.map((item) =>
            item.id === taskId ? { ...item, completed: !item.completed } : item,
        ));
        setAnnouncement(task.completed ? `Reopened ${task.title}.` : `Completed ${task.title}.`);
    };

    const deleteTask = (taskId) => {
        const task = tasks.find((item) => item.id === taskId);
        setTasks((current) => current.filter((item) => item.id !== taskId));
        if (editingTask?.id === taskId) setEditingTask(null);
        if (task) setAnnouncement(`Deleted ${task.title}.`);
    };

    const addHabit = ({ name, cadence }) => {
        if (habits.some((habit) => habit.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
            setAnnouncement(`${name} is already in your habits.`);
            return;
        }
        setHabits((current) => [...current, {
            id: createId(),
            name,
            cadence,
            completedDates: [],
        }]);
        setAnnouncement(`Added the ${name} habit.`);
    };

    const toggleHabitDate = (habitId, date) => {
        setHabits((current) => current.map((habit) => {
            if (habit.id !== habitId) return habit;
            const isComplete = habit.completedDates.includes(date);
            return {
                ...habit,
                completedDates: isComplete
                    ? habit.completedDates.filter((completedDate) => completedDate !== date)
                    : [...habit.completedDates, date].sort(),
            };
        }));
    };

    const deleteHabit = (habitId) => {
        const habit = habits.find((item) => item.id === habitId);
        setHabits((current) => current.filter((item) => item.id !== habitId));
        if (habit) setAnnouncement(`Removed the ${habit.name} habit.`);
    };

    const focusTaskForm = () => {
        const form = document.getElementById("task-form");
        form?.scrollIntoView({ behavior: "smooth", block: "center" });
        form?.querySelector('input[name="title"]')?.focus({ preventScroll: true });
    };

    return (
        <div className={styles.appShell} id="home">
            <Header styles={styles} />

            <main className={styles.mainContent}>
                <section className={styles.hero} aria-labelledby="welcome-title">
                    <div className={styles.heroCopy}>
                        <span className={styles.dateLine}><FiClock aria-hidden="true" /> {todayLabel}</span>
                        <h1 id="welcome-title">{getGreeting()},<br /><span>let's make today count.</span></h1>
                        <p>A small, thoughtful place for the work you need to do and the habits you want to keep.</p>
                        <a className={styles.heroLink} href="#tasks">See your plan <span aria-hidden="true">↓</span></a>
                    </div>
                    <div className={styles.progressCard} role="group" aria-label={`${progress}% of tasks completed`}>
                        <div className={styles.progressTop}>
                            <span className={styles.progressIcon}><FiTarget aria-hidden="true" /></span>
                            <span>This little list</span>
                        </div>
                        <div className={styles.progressValue}>{progress}<span>%</span></div>
                        <div className={styles.progressTrack} role="progressbar" aria-label="Task completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow={progress}>
                            <span style={{ width: `${progress}%` }} />
                        </div>
                        <p>{taskCounts.completed} of {taskCounts.total} tasks finished</p>
                    </div>
                    <div className={styles.heroDecor} aria-hidden="true"><span /><span /><span /></div>
                </section>

                <section className={styles.metrics} aria-label="Today's overview">
                    <article className={styles.metricCard}>
                        <span className={`${styles.metricIcon} ${styles.metricIconTasks}`}><FiList aria-hidden="true" /></span>
                        <div><span>Tasks on your list</span><strong>{taskCounts.total}</strong></div>
                    </article>
                    <article className={styles.metricCard}>
                        <span className={`${styles.metricIcon} ${styles.metricIconDone}`}><FiCheckCircle aria-hidden="true" /></span>
                        <div><span>Already done</span><strong>{taskCounts.completed}</strong></div>
                    </article>
                    <article className={styles.metricCard}>
                        <span className={`${styles.metricIcon} ${styles.metricIconHabits}`}><FiTarget aria-hidden="true" /></span>
                        <div><span>Habits in motion</span><strong>{habits.length}</strong></div>
                    </article>
                </section>

                <section className={styles.taskSection} id="tasks" aria-labelledby="tasks-title">
                    <div className={styles.sectionHeading}>
                        <div>
                            <span className={styles.eyebrow}>A GOOD PLAN IS A KIND ONE</span>
                            <h2 id="tasks-title">Your task list</h2>
                            <p>Keep the next step clear, then give yourself credit for doing it.</p>
                        </div>
                        <span className={styles.openCount}>{taskCounts.open} open</span>
                    </div>

                    <TaskForm
                        key={editingTask?.id ?? "new-task"}
                        styles={styles}
                        editingTask={editingTask}
                        onSave={saveTask}
                        onCancelEdit={() => setEditingTask(null)}
                    />

                    <TaskFilters
                        styles={styles}
                        filters={filters}
                        counts={taskCounts}
                        onChange={setFilters}
                        onClear={() => setFilters(emptyFilters)}
                    />

                    <div className={styles.listHeading}>
                        <h3>Tasks <span>{visibleTasks.length}</span></h3>
                        <span>Sorted by {filters.sortBy === "due" ? "due date" : filters.sortBy === "recent" ? "recently added" : "priority"}</span>
                    </div>
                    <TaskList
                        styles={styles}
                        tasks={visibleTasks}
                        allTaskCount={tasks.length}
                        onToggle={toggleTask}
                        onEdit={setEditingTask}
                        onDelete={deleteTask}
                        onAddFirstTask={focusTaskForm}
                    />
                </section>

                <HabitTracker
                    styles={styles}
                    habits={habits}
                    onAdd={addHabit}
                    onToggleDate={toggleHabitDate}
                    onDelete={deleteHabit}
                />

                <ProjectGuide styles={styles} />
                <p className={styles.liveAnnouncement} role="status" aria-live="polite">{announcement}</p>
                <Footer />
            </main>
        </div>
    );
};

export default Home;
