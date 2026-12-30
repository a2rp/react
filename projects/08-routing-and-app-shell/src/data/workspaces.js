// workspaces.js — provides small in-memory records for the routing and filter examples.
export const workspaces = [
    {
        slug: "neighborhood-garden",
        name: "Neighborhood Garden",
        category: "Community space",
        summary: "Coordinate volunteers, shared tools, and the weekly garden rota.",
        coordinator: "Mina Patel",
        members: 18,
        status: "Active",
        nextStep: "Confirm Saturday watering coverage",
        activity: [
            {
                id: "garden-01",
                title: "Watering rota confirmed",
                owner: "Mina Patel",
                date: "Today · 10:20 AM",
                status: "Done",
            },
            {
                id: "garden-02",
                title: "Saturday volunteer coverage",
                owner: "Jon Bell",
                date: "Today · 9:05 AM",
                status: "In progress",
            },
            {
                id: "garden-03",
                title: "Replace the west gate latch",
                owner: "Ari Morgan",
                date: "Yesterday · 4:40 PM",
                status: "Open",
            },
        ],
    },
    {
        slug: "river-cleanup",
        name: "River Cleanup",
        category: "Volunteer group",
        summary: "Plan a monthly cleanup and keep supplies ready for each team.",
        coordinator: "Dev Singh",
        members: 24,
        status: "Planning",
        nextStep: "Publish the next cleanup date",
        activity: [
            {
                id: "river-01",
                title: "Safety kit inventory",
                owner: "Dev Singh",
                date: "Today · 11:15 AM",
                status: "In progress",
            },
            {
                id: "river-02",
                title: "Reserve the north meeting point",
                owner: "Leah Wong",
                date: "Yesterday · 2:10 PM",
                status: "Open",
            },
            {
                id: "river-03",
                title: "Share last month's notes",
                owner: "Tariq Ali",
                date: "Monday · 3:30 PM",
                status: "Done",
            },
        ],
    },
    {
        slug: "community-kitchen",
        name: "Community Kitchen",
        category: "Local program",
        summary: "Organize meal prep shifts and track the next supply run.",
        coordinator: "Ruth Kim",
        members: 12,
        status: "Active",
        nextStep: "Assign two prep volunteers for Friday",
        activity: [
            {
                id: "kitchen-01",
                title: "Friday prep shift",
                owner: "Ruth Kim",
                date: "Today · 8:40 AM",
                status: "Open",
            },
            {
                id: "kitchen-02",
                title: "Dry goods delivery logged",
                owner: "Sam Ortega",
                date: "Yesterday · 5:12 PM",
                status: "Done",
            },
        ],
    },
];

export const getWorkspace = (slug) =>
    workspaces.find((workspace) => workspace.slug === slug);
