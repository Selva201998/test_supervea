"use client";

type Event = {
  time: string;
  title: string;
};

export default function CalendarSnapshot({
  calendar,
}: {
  calendar: {
    label: string;
    events: Event[];
  };
}) {
  const hasEvents = calendar.events.length > 0;

  return (
    <section className="rounded-xl border bg-white p-5 shadow-sm">
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-900">Calendar</h3>
        <p className="text-xs text-gray-500">{calendar.label}</p>
      </div>

      {/* Empty State */}
      {!hasEvents && (
        <div className="py-10 text-center">
          <p className="text-sm font-medium text-gray-700">No events today</p>
          <p className="mt-1 text-xs text-gray-500">Your schedule is clear</p>
        </div>
      )}

      {/* Events */}
      {hasEvents && (
        <ul className="max-h-48 space-y-2 overflow-y-auto pr-1 text-sm">
          {calendar.events.map((event, i) => (
            <li
              key={i}
              className="flex items-start gap-3 rounded-lg border px-3 py-2 hover:bg-gray-50"
            >
              <span className="w-14 shrink-0 text-xs text-gray-400">
                {event.time}
              </span>
              <span className="text-gray-800">{event.title}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
