"use client";

interface TaskForm {
    date: string;
    priority: "low" | "medium" | "high";
    time: string;
    title: string;
}

interface Props {
    onSelectTemplate: (template: TaskForm) => void;
    templates: TaskForm[];
}

export default function TaskHistorySidebar({ templates, onSelectTemplate }: Props) {
    return (
        <aside className="h-full w-full border-r bg-white lg:w-72">
            <div className="border-b px-4 py-4 font-semibold">Task History</div>

            <div className="space-y-2 p-3">
                {templates.map((template) => (
                    <button
                        className="w-full rounded-lg bg-gray-100 p-3 text-left transition hover:bg-gray-200"
                        key={template.title}
                        onClick={() => onSelectTemplate(template)}
                    >
                        {template.title}
                    </button>
                ))}
            </div>
        </aside>
    );
}
