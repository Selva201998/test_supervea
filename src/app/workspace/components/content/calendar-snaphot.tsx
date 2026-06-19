// app/workspace/components/content/calendar-snapshot.tsx
"use client";

interface Event {
    time: string;
    title: string;
}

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
            <h3 className="mb-1 font-medium">Upcoming Events</h3>
            <p className="mb-3 text-gray-500 text-xs">{calendar.label}</p>

            <ul className="space-y-2 text-sm">
                {calendar.events.map((event, i) => (
                    <li className="flex gap-2" key={i}>
                        <span className="text-gray-400">{event.time}</span>
                        <span>{event.title}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
