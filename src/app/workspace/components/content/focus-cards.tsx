"use client";

interface FocusItem {
    description: string;
    id: string;
    priority: "High" | "Medium" | "Low";
    tag: string;
    title: string;
}

const priorityStyles: Record<string, string> = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-700",
};

export default function FocusCards({ items }: { items: FocusItem[] }) {
    return (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between p-3">
                <h3 className="font-semibold text-gray-900 text-sm">Today’s Focus</h3>
                <span className="text-gray-500 text-xs">{items.length} items</span>
            </div>

            {/* Cards */}
            <div className="space-y-3">
                {items.map((item) => (
                    <div className="rounded-lg border p-3 transition hover:bg-gray-50" key={item.id}>
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="font-medium text-gray-900 text-sm">{item.title}</p>
                                <p className="text-gray-600 text-xs">{item.description}</p>
                            </div>

                            <span
                                className={`ml-2 rounded-full px-2 py-0.5 font-medium text-xs ${priorityStyles[item.priority]}`}
                            >
                                {item.priority}
                            </span>
                        </div>

                        <div className="mt-2">
                            <span className="text-gray-400 text-xs">#{item.tag}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
