// initialTasks.js - small, realistic starter records for the first visit.
export const initialTasks = [
    {
        id: "task-react-basics",
        title: "Review React state basics",
        notes: "Practice a few immutable array updates before building the next feature.",
        category: "Learning",
        priority: "High",
        dueDate: "",
        completed: false,
        createdAt: "2027-01-01T08:00:00.000Z",
    },
    {
        id: "task-plan-week",
        title: "Plan the week",
        notes: "Choose three focused outcomes and leave room for breaks.",
        category: "Personal",
        priority: "Medium",
        dueDate: "",
        completed: false,
        createdAt: "2027-01-01T08:05:00.000Z",
    },
    {
        id: "task-walk",
        title: "Take an evening walk",
        notes: "A short reset after work is enough.",
        category: "Health",
        priority: "Low",
        dueDate: "",
        completed: true,
        createdAt: "2027-01-01T08:10:00.000Z",
    },
];

export const taskCategories = ["Learning", "Work", "Health", "Personal"];
