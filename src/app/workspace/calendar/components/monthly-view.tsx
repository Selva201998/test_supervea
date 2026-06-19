"use client";

interface EventItem {
    date: string;
    id: string;
    time: string;
    title: string;
}

export default function MonthlyView({
    events,
    currentDate,
    onPrev,
    onNext,
    onDayClick,
    onEventClick,
}: {
    events: any[];
    currentDate: Date;
    onPrev: () => void;
    onNext: () => void;
    onDayClick: (date: Date) => void;
    onEventClick: (event: EventItem) => void;
}) {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);

    const startDay = firstDayOfMonth.getDay();
    const totalDays = lastDayOfMonth.getDate();

    const daysArray: (number | null)[] = [];

    for (let i = 0; i < startDay; i++) {
        daysArray.push(null);
    }

    for (let day = 1; day <= totalDays; day++) {
        daysArray.push(day);
    }

    const totalCells = startDay + totalDays;
    const totalRows = Math.ceil(totalCells / 7);

    const monthName = currentDate.toLocaleString("default", {
        month: "long",
    });

    const today = new Date();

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

            {/* Weekdays */}
            <div className="mb-2 grid grid-cols-7 border-gray-200 border-b pb-2 font-medium text-xs sm:text-sm">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <div className="truncate text-center" key={day}>
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar */}
            <div className="overflow-x-hidden">
                <div
                    className="grid border border-gray-200"
                    style={{
                        gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
                        gridTemplateRows: `repeat(${totalRows}, minmax(90px, auto))`,
                    }}
                >
                    {daysArray.map((day, index) => {
                        const isToday =
                            day &&
                            today.getDate() === day &&
                            today.getMonth() === month &&
                            today.getFullYear() === year;

                        const fullDate = day === null ? null : new Date(year, month, day);

                        return (
                            <div
                                className={`relative min-w-0 border border-gray-200 p-1 transition sm:p-2 ${
                                    day ? "cursor-pointer hover:bg-gray-50" : "bg-white"
                                } ${isToday ? "bg-blue-50" : "bg-white"}`}
                                key={index}
                                onClick={() => {
                                    if (fullDate) {
                                        onDayClick(fullDate);
                                    }
                                }}
                            >
                                {day && (
                                    <>
                                        {/* Day */}
                                        <div className="mb-1 font-medium text-xs sm:text-sm">{day}</div>

                                        {/* Events */}
                                        <div className="min-w-0 space-y-1 text-[10px] sm:text-xs">
                                            {events
                                                .filter((e) => {
                                                    const eventDate = new Date(e.date);
                                                    return (
                                                        eventDate.getDate() === day &&
                                                        eventDate.getMonth() === month &&
                                                        eventDate.getFullYear() === year
                                                    );
                                                })
                                                .slice(0, 2) // reduced for mobile fit
                                                .map((e) => (
                                                    <div
                                                        className="cursor-pointer truncate rounded bg-blue-100 px-1 py-[2px] hover:bg-blue-200"
                                                        key={e.id}
                                                        onClick={(ev) => {
                                                            ev.stopPropagation();

                                                            onEventClick(e);
                                                        }}
                                                    >
                                                        {e.time} {e.title}
                                                    </div>
                                                ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
