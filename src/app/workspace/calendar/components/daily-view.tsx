"use client";

type EventItem = {
  id: string;
  title: string;
  time: string; // "HH:mm"
  date: string; // "YYYY-MM-DD"
};

type Props = {
  events: EventItem[];
  currentDate: Date;
  onPrev: () => void;
  onNext: () => void;
  onDayClick: (date: Date) => void;
};

export default function DailyView({
  events,
  currentDate,
  onPrev,
  onNext,
  onDayClick,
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
    <div className="bg-white rounded-lg shadow-sm p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={onPrev}
          className="px-3 py-1 rounded-md bg-gray-100 hover:bg-gray-200 transition"
        >
          ←
        </button>

        <div className="text-xl font-semibold">
          {monthName} {year}
        </div>

        <button
          onClick={onNext}
          className="px-3 py-1 rounded-md bg-gray-100 hover:bg-gray-200 transition"
        >
          →
        </button>
      </div>

      {/* Day Title */}
      <div
        onClick={() => onDayClick(currentDate)}
        className={`border border-gray-200 p-4 mb-4 rounded-md cursor-pointer hover:bg-gray-50 transition ${
          isToday ? "bg-blue-50" : "bg-white"
        }`}
      >
        <div className="text-lg font-semibold">
          {currentDate.toLocaleString("default", {
            weekday: "long",
          })}{" "}
          {currentDate.getDate()}
        </div>
      </div>

      {/* Time Grid */}
      <div className="border border-gray-200 rounded-md overflow-y-auto max-h-[600px]">
        {hours.map((hour) => {
          const hourLabel = `${hour.toString().padStart(2, "0")}:00`;

          const hourEvents = dayEvents.filter((e) =>
            e.time.startsWith(hour.toString().padStart(2, "0")),
          );

          return (
            <div key={hour} className="flex border-t border-gray-200">
              {/* Time Column */}
              <div className="w-20 p-3 text-xs text-gray-500 border-r border-gray-200">
                {hourLabel}
              </div>

              {/* Time Slot */}
              <div
                onClick={() => {
                  const newDate = new Date(currentDate);
                  newDate.setHours(hour);
                  onDayClick(newDate);
                }}
                className="flex-1 p-3 min-h-[60px] hover:bg-gray-50 cursor-pointer transition"
              >
                {hourEvents.map((event) => (
                  <div
                    key={event.id}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-blue-100 px-2 py-1 rounded text-xs mb-1"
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
