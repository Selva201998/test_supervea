"use client";

import { TaskItem } from "../../schema/task-list.schema";

export default function AITaskList({
  title,
  tasks,
}: {
  title?: string;
  tasks: TaskItem[];
}) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      {title && (
        <h4 className="mb-3 text-sm font-semibold text-gray-900">{title}</h4>
      )}

      {tasks.length === 0 ? (
        <p className="text-sm text-gray-500">No tasks suggested.</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-start gap-3 rounded-lg border px-3 py-2 bg-gray-50"
            >
              <input
                type="checkbox"
                checked={task.completed}
                readOnly
                className="mt-1"
              />

              <div className="flex flex-col">
                <span className="text-sm text-gray-800">{task.title}</span>

                {task.source === "ai" && (
                  <span className="text-xs text-blue-500">Suggested by AI</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
