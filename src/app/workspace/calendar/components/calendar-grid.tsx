import { useState } from "react";

export default function CalendarGrid({
  events,
}: {
  events: {
    id: string;
    time: string;
    title: string;
  }[];
}) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold mb-4">Calendar</h2>

      <div className="space-y-3">
        {events.map((event) => (
          <div key={event.id} className="rounded-md border px-4 py-2 text-sm">
            <span className="font-medium mr-3">{event.time}</span>
            {event.title}
          </div>
        ))}
      </div>
    </div>
  );
}
