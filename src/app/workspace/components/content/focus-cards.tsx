"use client";

type FocusItem = {
  id: string;
  title: string;
  description: string;
  priority: "High" | "Medium" | "Low";
  tag: string;
};

const priorityStyles: Record<string, string> = {
  High: "bg-red-100 text-red-700",
  Medium: "bg-yellow-100 text-yellow-700",
  Low: "bg-green-100 text-green-700",
};

export default function FocusCards({ items }: { items: FocusItem[] }) {
  return (
    <section className="rounded-xl border bg-white p-5 shadow-sm">
      {/* Header */}
      <div className="mb-4 p-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900">Today’s Focus</h3>
        <span className="text-xs text-gray-500">{items.length} items</span>
      </div>

      {/* Cards */}
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-lg border p-3 transition hover:bg-gray-50"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {item.title}
                </p>
                <p className="text-xs text-gray-600">{item.description}</p>
              </div>

              <span
                className={`ml-2 rounded-full px-2 py-0.5 text-xs font-medium ${priorityStyles[item.priority]}`}
              >
                {item.priority}
              </span>
            </div>

            <div className="mt-2">
              <span className="text-xs text-gray-400">#{item.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
