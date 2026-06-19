// app/workspace/components/content/task-list.tsx
"use client";

interface Task {
    done: boolean;
    id: string;
    title: string;
}

export default function TaskList({ tasks }: { tasks: Task[] }) {
    return (
        <div className="col-span-2 rounded-lg border bg-white p-4">
            <h3 className="mb-3 font-medium">Tasks</h3>

            <ul className="space-y-2">
                {tasks.map((task) => (
                    <li className="flex items-center gap-2 text-sm" key={task.id}>
                        <input checked={task.done} readOnly type="checkbox" />
                        <span className={task.done ? "text-gray-400 line-through" : ""}>{task.title}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
