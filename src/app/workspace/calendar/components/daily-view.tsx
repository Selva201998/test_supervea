"use client";

interface EventItem {
    date: string;
    id: string;
    time: string;
    title: string;
}

interface Props {
    currentDate: Date;
    events: EventItem[];
    onDayClick: (date: Date) => void;
    onEventClick: (event: EventItem) => void;
    onNext: () => void;
    onPrev: () => void;
}

export default function DailyView({ events, currentDate, onPrev, onNext, onDayClick, onEventClick }: Props) {
    const today = new Date();

    const isToday =
        today.getDate() === currentDate.getDate() &&
        today.getMonth() === currentDate.getMonth() &&
        today.getFullYear() === currentDate.getFullYear();

    const monthName = currentDate.toLocaleString("default", {
        month: "long",
    });

    const year = currentDate.getFullYear();

    const hours = Array.from({ length: 24 }).map((_, i) => i);

    const dayEvents = events.filter((e) => {
        const eventDate = new Date(e.date);
        return (
            eventDate.getDate() === currentDate.getDate() &&
            eventDate.getMonth() === currentDate.getMonth() &&
            eventDate.getFullYear() === currentDate.getFullYear()
        );
    });

    return (
        <div className="max-w-full overflow-hidden rounded-lg bg-white p-3 shadow-sm sm:p-4 md:p-6">
            {/* Header */}
            <div className="mb-4 flex items-center justify-center gap-2 sm:mb-6 sm:justify-between sm:gap-4">
                <button
                    className="shrink-0 rounded-md bg-gray-100 px-2 py-1 transition hover:bg-gray-200 sm:px-3"
                    onClick={onPrev}
                >
                    ←
                </button>

                <div className="whitespace-nowrap font-semibold text-base sm:text-lg md:text-xl">
                    {monthName} {year}
                </div>

                <button
                    className="shrink-0 rounded-md bg-gray-100 px-2 py-1 transition hover:bg-gray-200 sm:px-3"
                    onClick={onNext}
                >
                    →
                </button>
            </div>

            {/* Day Title */}
            <div
                className={`mb-3 cursor-pointer rounded-md border border-gray-200 p-3 transition hover:bg-gray-50 sm:mb-4 sm:p-4 ${
                    isToday ? "bg-blue-50" : "bg-white"
                }`}
                onClick={() => onDayClick(currentDate)}
            >
                <div className="break-words font-semibold text-base sm:text-lg">
                    {currentDate.toLocaleString("default", {
                        weekday: "long",
                    })}{" "}
                    {currentDate.getDate()}
                </div>
            </div>

            {/* Time Grid */}
            <div className="max-h-[500px] overflow-y-auto rounded-md border border-gray-200 [scrollbar-gutter:stable] sm:max-h-[600px]">
                {hours.map((hour) => {
                    const hourLabel = `${hour.toString().padStart(2, "0")}:00`;

                    const hourEvents = dayEvents.filter((e) => e.time.startsWith(hour.toString().padStart(2, "0")));

                    return (
                        <div className="flex min-w-0 border-gray-200 border-t" key={hour}>
                            {/* Time Column */}
                            <div className="w-14 shrink-0 border-gray-200 border-r px-1 py-2 text-[10px] text-gray-500 sm:w-20 sm:px-3 sm:text-xs">
                                {hourLabel}
                            </div>

                            {/* Slot */}
                            <div
                                className="min-h-[50px] min-w-0 flex-1 cursor-pointer p-2 transition hover:bg-gray-50 sm:min-h-[60px] sm:p-3"
                                onClick={() => {
                                    const newDate = new Date(currentDate);
                                    newDate.setHours(hour);
                                    onDayClick(newDate);
                                }}
                            >
                                {hourEvents.map((event) => (
                                    <div
                                        className="mb-1 truncate rounded bg-blue-100 px-2 py-1 text-[10px] sm:text-xs"
                                        key={event.id}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onEventClick(event);
                                        }}
                                    >
                                        <span className="font-medium">{event.time}</span> {event.title}
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
