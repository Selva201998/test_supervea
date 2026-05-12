"use client";

type EventItem = {
  id: string;
  title: string;
  time: string;
  date: string;
};

type Props = {
  events: EventItem[];
  currentDate: Date;
  onPrev: () => void;
  onNext: () => void;
  onDayClick: (date: Date) => void;
  onEventClick: (event: EventItem) => void;
};

export default function DailyView({
  events,
  currentDate,
  onPrev,
  onNext,
  onDayClick,
  onEventClick,
}: Props) {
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
    <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 md:p-6 max-w-full overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-center sm:justify-between gap-2 sm:gap-4 mb-4 sm:mb-6">
        <button
          onClick={onPrev}
          className="shrink-0 px-2 sm:px-3 py-1 rounded-md bg-gray-100 hover:bg-gray-200 transition"
        >
          ←
        </button>

        <div className="text-base sm:text-lg md:text-xl font-semibold whitespace-nowrap">
          {monthName} {year}
        </div>

        <button
          onClick={onNext}
          className="shrink-0 px-2 sm:px-3 py-1 rounded-md bg-gray-100 hover:bg-gray-200 transition"
        >
          →
        </button>
      </div>

      {/* Day Title */}
      <div
        onClick={() => onDayClick(currentDate)}
        className={`border border-gray-200 p-3 sm:p-4 mb-3 sm:mb-4 rounded-md cursor-pointer hover:bg-gray-50 transition ${
          isToday ? "bg-blue-50" : "bg-white"
        }`}
      >
        <div className="text-base sm:text-lg font-semibold break-words">
          {currentDate.toLocaleString("default", {
            weekday: "long",
          })}{" "}
          {currentDate.getDate()}
        </div>
      </div>

      {/* Time Grid */}
      <div className="border border-gray-200 rounded-md overflow-y-auto max-h-[500px] sm:max-h-[600px] [scrollbar-gutter:stable]">
        {hours.map((hour) => {
          const hourLabel = `${hour.toString().padStart(2, "0")}:00`;

          const hourEvents = dayEvents.filter((e) =>
            e.time.startsWith(hour.toString().padStart(2, "0")),
          );

          return (
            <div key={hour} className="flex border-t border-gray-200 min-w-0">
              {/* Time Column */}
              <div className="w-14 sm:w-20 px-1 sm:px-3 py-2 text-[10px] sm:text-xs text-gray-500 border-r border-gray-200 shrink-0">
                {hourLabel}
              </div>

              {/* Slot */}
              <div
                onClick={() => {
                  const newDate = new Date(currentDate);
                  newDate.setHours(hour);
                  onDayClick(newDate);
                }}
                className="flex-1 p-2 sm:p-3 min-h-[50px] sm:min-h-[60px] hover:bg-gray-50 cursor-pointer transition min-w-0"
              >
                {hourEvents.map((event) => (
                  <div
                    key={event.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEventClick(event);
                    }}
                    className="bg-blue-100 px-2 py-1 rounded text-[10px] sm:text-xs mb-1 truncate"
                  >
                    <span className="font-medium">{event.time}</span>{" "}
                    {event.title}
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
