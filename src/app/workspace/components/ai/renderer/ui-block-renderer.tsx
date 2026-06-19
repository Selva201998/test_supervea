"use client";

import FocusCards from "../../content/focus-cards";

import TaskListView from "../../content/task-list";
import type { UIBlock } from "../schema";

export function UIBlockRenderer({ block }: { block: UIBlock }) {
    switch (block.type) {
        case "task_list":
            return <TaskListView tasks={block.data.tasks} />;

        case "focus_list":
            return <FocusCards items={block.data.items} />;

        case "summary":
            return (
                <div className="rounded-lg border bg-white p-4 text-sm">
                    {block.data.title && <h4 className="mb-1 font-medium">{block.data.title}</h4>}
                    <p>{block.data.content}</p>
                </div>
            );

        case "info":
            return <div className="text-gray-600 text-sm">{block.data.message}</div>;

        case "error":
            return <div className="rounded-lg bg-red-50 p-3 text-red-700 text-sm">{block.data.message}</div>;

        default:
            return null;
    }
}
