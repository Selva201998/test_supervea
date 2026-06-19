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
            <h2 className="mb-4 font-semibold text-lg">Calendar</h2>

            <div className="space-y-3">
                {events.map((event) => (
                    <div className="rounded-md border px-4 py-2 text-sm" key={event.id}>
                        <span className="mr-3 font-medium">{event.time}</span>
                        {event.title}
                    </div>
                ))}
            </div>
        </div>
    );
}
