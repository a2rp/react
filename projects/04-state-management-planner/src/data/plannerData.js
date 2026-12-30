// plannerData.js contains fictional starter tasks for the local demo workspace.
export const initialPlannerState = {
    workspaceName: "Northstar launch",
    cycle: "Sprint 08 · May 12–23",
    members: ["Ashish Ranjan", "Maya Kapoor", "Rohan Das"],
    tasks: [
        {
            id: "task-301",
            title: "Confirm the launch checklist",
            project: "Launch prep",
            assignee: "Ashish Ranjan",
            priority: "High",
            status: "In progress",
            due: "May 16",
        },
        {
            id: "task-302",
            title: "Review the onboarding copy",
            project: "Experience",
            assignee: "Maya Kapoor",
            priority: "Medium",
            status: "Up next",
            due: "May 19",
        },
        {
            id: "task-303",
            title: "Publish the support handoff",
            project: "Operations",
            assignee: "Rohan Das",
            priority: "High",
            status: "Up next",
            due: "May 20",
        },
        {
            id: "task-304",
            title: "Check the mobile release notes",
            project: "Experience",
            assignee: "Maya Kapoor",
            priority: "Low",
            status: "Done",
            due: "May 14",
        },
        {
            id: "task-305",
            title: "Share the partner update",
            project: "Launch prep",
            assignee: "Ashish Ranjan",
            priority: "Medium",
            status: "In progress",
            due: "May 21",
        },
    ],
};

export const taskStatuses = ["Up next", "In progress", "Done"];
