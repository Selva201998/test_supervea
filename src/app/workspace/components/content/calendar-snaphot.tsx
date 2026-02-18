// app/workspace/components/content/calendar-snapshot.tsx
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
  return (
    <div className="rounded-lg border bg-white p-4">
      <h3 className="font-medium mb-1">Upcoming Events</h3>
      <p className="text-xs text-gray-500 mb-3">{calendar.label}</p>

      <ul className="space-y-2 text-sm">
        {calendar.events.map((event, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-gray-400">{event.time}</span>
            <span>{event.title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
