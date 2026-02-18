"use client";

import { UIBlock } from "../schema";

import TaskListView from "../../content/task-list";
import FocusCards from "../../content/focus-cards";

export function UIBlockRenderer({ block }: { block: UIBlock }) {
  switch (block.type) {
    case "task_list":
      return <TaskListView tasks={block.data.tasks} />;

    case "focus_list":
      return <FocusCards items={block.data.items} />;

    case "summary":
      return (
        <div className="rounded-lg border bg-white p-4 text-sm">
          {block.data.title && (
            <h4 className="font-medium mb-1">{block.data.title}</h4>
          )}
          <p>{block.data.content}</p>
        </div>
      );

    case "info":
      return <div className="text-sm text-gray-600">{block.data.message}</div>;

    case "error":
      return (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {block.data.message}
        </div>
      );

    default:
      return null;
  }
}
