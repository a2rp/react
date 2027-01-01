// habitUtils.test.js - checks local-date history and cadence-aware habit streaks.
import assert from "node:assert/strict";
import test from "node:test";
import { getDateKey, getHabitStreak, getRecentDates } from "./habitUtils.js";

test("recent dates are ordered from six days ago through today", () => {
    const dates = getRecentDates(7, new Date(2027, 0, 7, 14));
    assert.equal(getDateKey(dates[0]), "2027-01-01");
    assert.equal(getDateKey(dates[6]), "2027-01-07");
});

test("daily streak counts consecutive days and allows an unchecked today", () => {
    const habit = { cadence: "daily", completedDates: ["2027-01-05", "2027-01-06"] };
    assert.equal(getHabitStreak(habit, new Date(2027, 0, 7, 14)), 2);
});

test("weekday streak skips a weekend", () => {
    const habit = {
        cadence: "weekdays",
        completedDates: ["2027-01-08", "2027-01-11"],
    };
    assert.equal(getHabitStreak(habit, new Date(2027, 0, 11, 14)), 2);
});
