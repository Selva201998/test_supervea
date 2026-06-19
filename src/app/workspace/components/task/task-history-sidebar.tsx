"use client";

type TaskForm = {
  title: string;
  priority: "low" | "medium" | "high";
  date: string;
  time: string;
};

type Props = {
  templates: TaskForm[];
  onSelectTemplate: (template: TaskForm) => void;
};

export default function TaskHistorySidebar({
  templates,
  onSelectTemplate,
}: Props) {
  return (
    <aside className="w-full lg:w-72 border-r bg-white h-full">
      <div className="px-4 py-4 font-semibold border-b">Task History</div>

      <div className="p-3 space-y-2">
        {templates.map((template) => (
          <button
            key={template.title}
            onClick={() => onSelectTemplate(template)}
            className="w-full text-left p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
          >
            {template.title}
          </button>
        ))}
      </div>
    </aside>
  );
}
