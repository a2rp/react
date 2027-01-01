// habitUtils.js - date helpers for habit history and cadence-aware streaks.
const dateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

export const getDateKey = (date) => dateKey(date);

export const getRecentDates = (count = 7, now = new Date()) => {
    return Array.from({ length: count }, (_, index) => {
        const date = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        date.setDate(date.getDate() - (count - 1 - index));
        return date;
    });
};

export const getHabitStreak = (habit, now = new Date()) => {
    const completedDates = new Set(habit.completedDates);
    const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let streak = 0;

    // If today's habit is still open, count from the last due day instead.
    if (!completedDates.has(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1);

    while (streak < 366) {
        const weekday = cursor.getDay();
        const isDueDay = habit.cadence === "daily" || (weekday !== 0 && weekday !== 6);
        if (isDueDay) {
            if (!completedDates.has(dateKey(cursor))) break;
            streak += 1;
        }
        cursor.setDate(cursor.getDate() - 1);
    }

    return streak;
};
