import type { UIBlock } from "../schema";

export const mockUIBlocks: UIBlock[] = [
    {
        id: "b1",
        type: "summary",
        createdAt: Date.now(),
        data: {
            title: "Today’s Plan",
            content: "Finish the Task List UI and review pending items.",
        },
    },
    {
        id: "b2",
        type: "task_list",
        createdAt: Date.now(),
        data: {
            title: "AI Suggestions",
            tasks: [
                {
                    id: "t-ai-1",
                    title: "Polish empty task states",
                    completed: false,
                    source: "ai",
                },
            ],
        },
    },
];
