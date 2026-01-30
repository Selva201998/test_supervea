// app/workspace/components/content/task-list.tsx
"use client";

type Task = {
  id: string;
  title: string;
  done: boolean;
};

export default function TaskList({ tasks }: { tasks: Task[] }) {
  return (
    <div className="rounded-lg border bg-white p-4 col-span-2">
      <h3 className="font-medium mb-3">Tasks</h3>

      <ul className="space-y-2">
        {tasks.map((task) => (
          <li key={task.id} className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={task.done} readOnly />
            <span className={task.done ? "line-through text-gray-400" : ""}>
              {task.title}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
