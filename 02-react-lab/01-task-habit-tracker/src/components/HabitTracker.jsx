// HabitTracker.jsx - habit creation, cadence, seven-day history, and streak display.
import { useId, useState } from "react";
import { FiCheck, FiPlus, FiTrash2, FiX } from "react-icons/fi";
import { getDateKey, getHabitStreak, getRecentDates } from "../utils/habitUtils.js";

const HabitTracker = ({ styles, habits, onAdd, onToggleDate, onDelete }) => {
    const nameId = useId();
    const cadenceId = useId();
    const [name, setName] = useState("");
    const [cadence, setCadence] = useState("daily");
    const [error, setError] = useState("");
    const [confirmingId, setConfirmingId] = useState(null);
    const recentDates = getRecentDates();
    const todayKey = getDateKey(new Date());

    const handleSubmit = (event) => {
        event.preventDefault();
        const cleanName = name.trim();
        if (!cleanName) {
            setError("Give your habit a short name first.");
            return;
        }
        if (cleanName.length > 48) {
            setError("Keep the habit name under 48 characters.");
            return;
        }
        onAdd({ name: cleanName, cadence });
        setName("");
        setError("");
    };

    return (
        <section className={styles.habitSection} id="habits" aria-labelledby="habits-title">
            <div className={styles.sectionHeading}>
                <div>
                    <span className={styles.eyebrow}>SMALL PROMISES, KEPT OFTEN</span>
                    <h2 id="habits-title">Build a little rhythm</h2>
                    <p>Mark today when you show up. Your recent history and streak update with it.</p>
                </div>
                <span className={styles.habitCount}>{habits.length} {habits.length === 1 ? "habit" : "habits"}</span>
            </div>

            <form className={styles.habitForm} onSubmit={handleSubmit} noValidate>
                    <div className={styles.field}>
                    <label htmlFor={nameId}>New habit</label>
                    <input
                        id={nameId}
                        type="text"
                        value={name}
                        onChange={(event) => { setName(event.target.value); setError(""); }}
                        placeholder="e.g. Read for ten minutes"
                        maxLength={60}
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? `${nameId}-error` : undefined}
                    />
                    {error && <span className={styles.fieldError} id={`${nameId}-error`}>{error}</span>}
                </div>
                <div className={styles.field}>
                    <label htmlFor={cadenceId}>Cadence</label>
                    <select id={cadenceId} value={cadence} onChange={(event) => setCadence(event.target.value)}>
                        <option value="daily">Every day</option>
                        <option value="weekdays">Weekdays</option>
                    </select>
                </div>
                <button className={styles.primaryButton} type="submit"><FiPlus aria-hidden="true" /> Add habit</button>
            </form>

            {habits.length > 0 ? (
                <ul className={styles.habitList} aria-label="Habit tracker">
                    {habits.map((habit) => {
                        const streak = getHabitStreak(habit);
                        return (
                            <li className={styles.habitCard} key={habit.id}>
                                <div className={styles.habitSummary}>
                                    <div>
                                        <h3>{habit.name}</h3>
                                        <p>{habit.cadence === "weekdays" ? "Weekdays" : "Every day"} <span aria-hidden="true">·</span> {streak}-day streak</p>
                                    </div>
                                    {confirmingId === habit.id ? (
                                        <div className={styles.deleteConfirm} role="group" aria-label={`Confirm deleting ${habit.name}`}>
                                            <span>Remove habit?</span>
                                            <button type="button" onClick={() => { onDelete(habit.id); setConfirmingId(null); }}>Remove</button>
                                            <button type="button" aria-label="Cancel remove" onClick={() => setConfirmingId(null)}><FiX aria-hidden="true" /></button>
                                        </div>
                                    ) : (
                                        <button className={styles.iconButton} type="button" aria-label={`Remove ${habit.name}`} onClick={() => setConfirmingId(habit.id)}>
                                            <FiTrash2 aria-hidden="true" />
                                        </button>
                                    )}
                                </div>
                                <div className={styles.historyRow}>
                                    <span className={styles.historyLabel}>Last 7 days</span>
                                    <div className={styles.dayList}>
                                        {recentDates.map((date) => {
                                            const key = getDateKey(date);
                                            const complete = habit.completedDates.includes(key);
                                            const label = new Intl.DateTimeFormat("en", { weekday: "short" }).format(date);
                                            return (
                                                <button
                                                    className={`${styles.dayButton} ${complete ? styles.dayComplete : ""}`}
                                                    type="button"
                                                    key={key}
                                                    aria-label={`${complete ? "Unmark" : "Mark"} ${habit.name} for ${new Intl.DateTimeFormat("en", { dateStyle: "full" }).format(date)}`}
                                                    aria-pressed={complete}
                                                    onClick={() => onToggleDate(habit.id, key)}
                                                >
                                                    <span>{label}</span>
                                                    <span className={styles.dayCheck}>{complete ? <FiCheck aria-hidden="true" /> : date.getDate()}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                                <p className={styles.todayHint}>{habit.completedDates.includes(todayKey) ? "Today's check-in is done. Nice work." : "Tap today to record your check-in."}</p>
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <div className={styles.habitEmpty}>
                    <p>No habits yet. Start with something small enough to repeat.</p>
                </div>
            )}
        </section>
    );
};

export default HabitTracker;
