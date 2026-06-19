"use client";

import type { TaskItem } from "../../schema/task-list.schema";

export default function AITaskList({ title, tasks }: { title?: string; tasks: TaskItem[] }) {
    return (
        <div className="rounded-xl border bg-white p-4 shadow-sm">
            {title && <h4 className="mb-3 font-semibold text-gray-900 text-sm">{title}</h4>}

            {tasks.length === 0 ? (
                <p className="text-gray-500 text-sm">No tasks suggested.</p>
            ) : (
                <ul className="space-y-2">
                    {tasks.map((task) => (
                        <li className="flex items-start gap-3 rounded-lg border bg-gray-50 px-3 py-2" key={task.id}>
                            <input checked={task.completed} className="mt-1" readOnly type="checkbox" />

                            <div className="flex flex-col">
                                <span className="text-gray-800 text-sm">{task.title}</span>

                                {task.source === "ai" && <span className="text-blue-500 text-xs">Suggested by AI</span>}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
