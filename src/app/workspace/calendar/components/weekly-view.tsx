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

    // Event details dialog
    onEventClick: (event: EventItem) => void;
    onNext: () => void;
    onPrev: () => void;
}

export default function WeeklyView({ events, currentDate, onPrev, onNext, onDayClick, onEventClick }: Props) {
    const today = new Date();

    const startOfWeek = new Date(currentDate);

    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());

    const weekDays = Array.from({
        length: 7,
    }).map((_, i) => {
        const date = new Date(startOfWeek);

        date.setDate(startOfWeek.getDate() + i);

        return date;
    });

    const hours = Array.from({
        length: 24,
    }).map((_, i) => i);

    const monthName = currentDate.toLocaleString("default", {
        month: "long",
    });

    const year = currentDate.getFullYear();

    // ✅ Equal width columns
    const timeColumnWidth = "60px";

    const dayColumnWidth = "140px";

    const gridTemplate = `${timeColumnWidth} repeat(7, ${dayColumnWidth})`;

    return (
        <div className="rounded-xl bg-white px-3 pt-4 pb-4 shadow-sm sm:px-4 md:px-6">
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

            {/* Calendar */}
            <div className="overflow-hidden rounded-md border border-gray-200">
                {/* Horizontal Scroll */}
                <div className="overflow-x-auto">
                    {/* Fixed total width */}
                    <div
                        style={{
                            width: `calc(${timeColumnWidth} + (7 * ${dayColumnWidth}))`,
                        }}
                    >
                        {/* Vertical Scroll */}
                        <div className="h-[500px] overflow-y-auto sm:h-[600px]">
                            {/* Header */}
                            <div
                                className="sticky top-0 z-10 grid border-gray-200 border-b bg-white"
                                style={{
                                    gridTemplateColumns: gridTemplate,
                                }}
                            >
                                {/* Empty Corner */}
                                <div className="border-gray-200 border-r bg-gray-50" />

                                {/* Days */}
                                {weekDays.map((date, index) => {
                                    const isToday =
                                        today.getDate() === date.getDate() &&
                                        today.getMonth() === date.getMonth() &&
                                        today.getFullYear() === date.getFullYear();

                                    return (
                                        <div
                                            className="flex flex-col items-center border-gray-200 border-r py-2 sm:py-3"
                                            key={index}
                                        >
                                            <div className="text-[10px] text-gray-500 uppercase tracking-wide sm:text-[11px]">
                                                {date.toLocaleString("default", {
                                                    weekday: "short",
                                                })}
                                            </div>

                                            <div
                                                className={`mt-1 font-semibold text-sm sm:text-lg ${
                                                    isToday
                                                        ? "flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white sm:h-10 sm:w-10"
                                                        : "text-gray-800"
                                                }`}
                                            >
                                                {date.getDate()}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Time Grid */}
                            {hours.map((hour) => (
                                <div
                                    className="grid border-gray-200 border-t"
                                    key={hour}
                                    style={{
                                        gridTemplateColumns: gridTemplate,
                                    }}
                                >
                                    {/* Time */}
                                    <div className="h-[50px] border-gray-200 border-r bg-gray-50 px-1 pt-1 text-[10px] text-gray-400 sm:h-[60px] sm:px-2 sm:pt-2 sm:text-xs">
                                        {hour.toString().padStart(2, "0")}
                                        :00
                                    </div>

                                    {/* Day Slots */}
                                    {weekDays.map((date, index) => {
                                        const hourLabel = hour.toString().padStart(2, "0");

                                        // Match events
                                        const matchingEvents = events.filter((event) => {
                                            const eventDate = new Date(event.date);

                                            return (
                                                eventDate.getDate() === date.getDate() &&
                                                eventDate.getMonth() === date.getMonth() &&
                                                eventDate.getFullYear() === date.getFullYear() &&
                                                event.time.startsWith(hourLabel)
                                            );
                                        });

                                        return (
                                            <div
                                                className="h-[50px] cursor-pointer overflow-hidden border-gray-200 border-r p-1 hover:bg-gray-50 sm:h-[60px]"
                                                key={index}
                                                onClick={() => onDayClick(date)}
                                            >
                                                <div className="space-y-1">
                                                    {matchingEvents.map((event) => (
                                                        <div
                                                            className="cursor-pointer truncate rounded bg-blue-100 px-1 py-[2px] text-[10px] hover:bg-blue-200 sm:text-xs"
                                                            key={event.id}
                                                            onClick={(e) => {
                                                                e.stopPropagation();

                                                                onEventClick(event);
                                                            }}
                                                        >
                                                            {event.time} {event.title}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
