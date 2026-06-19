// app/workspace/components/content/mock-data.ts

export const focusCards = [
    {
        id: "focus-1",
        title: "Deep Work",
        description: "Finish Workspace Core UI (Phase 1)",
        priority: "High",
        tag: "Work",
    },
    {
        id: "focus-2",
        title: "Health",
        description: "10k steps + mobility stretch",
        priority: "Medium",
        tag: "Personal",
    },
];

export const tasks = [
    { id: "task-1", title: "Define workspace UX", done: true },
    { id: "task-2", title: "Create static mock data", done: true },
    { id: "task-3", title: "Build core UI", done: false },
];

export const calendar = {
    label: "Mon, Jan 26",
    events: [
        { time: "09:00", title: "Planning" },
        { time: "11:00", title: "Coding session" },
        { time: "15:00", title: "Review & cleanup" },
    ],
};
