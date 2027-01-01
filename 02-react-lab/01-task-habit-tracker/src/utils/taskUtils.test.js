// taskUtils.test.js - checks the task rules users rely on when filtering and saving.
import assert from "node:assert/strict";
import test from "node:test";
import { filterAndSortTasks, validateTask } from "./taskUtils.js";

const sampleTasks = [
    { id: "a", title: "Read React notes", notes: "state", category: "Learning", priority: "High", dueDate: "2027-01-02", completed: false, createdAt: "2027-01-01T10:00:00Z" },
    { id: "b", title: "Plan groceries", notes: "", category: "Personal", priority: "Low", dueDate: "", completed: true, createdAt: "2027-01-01T11:00:00Z" },
    { id: "c", title: "Write a summary", notes: "React hooks", category: "Learning", priority: "Medium", dueDate: "2027-01-05", completed: false, createdAt: "2027-01-01T12:00:00Z" },
];

const defaultFilters = {
    search: "",
    status: "all",
    category: "all",
    priority: "all",
    dueDate: "all",
    sortBy: "due",
};

test("task validation asks for a title and enforces note length", () => {
    assert.equal(validateTask({ title: "   ", notes: "" }).title, "Add a task name so you know what to do.");
    assert.equal(validateTask({ title: "A task", notes: "x".repeat(281) }).notes, "Keep the note under 280 characters.");
    assert.deepEqual(validateTask({ title: "A task", notes: "A useful note" }), {});
});

test("search, status, and category filters combine together", () => {
    const result = filterAndSortTasks(sampleTasks, {
        ...defaultFilters,
        search: "read react",
        status: "open",
        category: "Learning",
    });
    assert.deepEqual(result.map((task) => task.id), ["a"]);
});

test("priority sorting uses high, medium, then low", () => {
    const result = filterAndSortTasks(sampleTasks, { ...defaultFilters, sortBy: "priority" });
    assert.deepEqual(result.map((task) => task.priority), ["High", "Medium", "Low"]);
});

test("due-date filters distinguish overdue and next-week tasks", () => {
    const today = new Date(2027, 0, 3, 12);
    const overdue = filterAndSortTasks(sampleTasks, { ...defaultFilters, dueDate: "overdue" }, today);
    const upcoming = filterAndSortTasks(sampleTasks, { ...defaultFilters, dueDate: "next-seven-days" }, today);
    assert.deepEqual(overdue.map((task) => task.id), ["a"]);
    assert.deepEqual(upcoming.map((task) => task.id), ["c"]);
});
