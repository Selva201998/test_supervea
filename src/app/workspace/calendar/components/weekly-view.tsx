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

export default function WeeklyView({
  events,
  currentDate,
  onPrev,
  onNext,
  onDayClick,
}: Props) {
  const today = new Date();

  // Start of week (Sunday)
  const startOfWeek = new Date(currentDate);
  startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());

  const weekDays = Array.from({ length: 7 }).map((_, i) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);
    return date;
  });

  const hours = Array.from({ length: 24 }).map((_, i) => i);

  const monthName = currentDate.toLocaleString("default", {
    month: "long",
  });

  const year = currentDate.getFullYear();

  return (
    <div className="bg-white rounded-xl shadow-sm pt-6 px-6 pb-4">
      {/* Top Header */}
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

      {/* Calendar Wrapper */}
      <div className="border border-gray-200 rounded-md overflow-hidden">
        {/* Header (NOT scrollable) */}
        <div
          className="grid border-b border-gray-200 bg-white pr-[17px]"
          style={{ gridTemplateColumns: "80px repeat(7, 1fr)" }}
        >
          <div className="border-r border-gray-200 bg-gray-50" />

          {weekDays.map((date, index) => {
            const isToday =
              today.getDate() === date.getDate() &&
              today.getMonth() === date.getMonth() &&
              today.getFullYear() === date.getFullYear();

            return (
              <div
                key={index}
                className="flex flex-col items-center py-3 border-r border-gray-200 last:border-r-0"
              >
                <div className="text-[11px] uppercase tracking-wide text-gray-500">
                  {date.toLocaleString("default", { weekday: "short" })}
                </div>

                <div
                  className={`mt-1 text-lg font-semibold ${
                    isToday
                      ? "bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center"
                      : "text-gray-800"
                  }`}
                >
                  {date.getDate()}
                </div>
              </div>
            );
          })}
        </div>

        {/* Scrollable Grid */}
        <div className="h-[600px] overflow-y-scroll">
          {hours.map((hour) => (
            <div
              key={hour}
              className="grid border-t border-gray-200"
              style={{ gridTemplateColumns: "80px repeat(7, 1fr)" }}
            >
              <div className="h-[60px] px-2 pt-2 text-xs text-gray-400 border-r border-gray-200 bg-gray-50">
                {hour.toString().padStart(2, "0")}:00
              </div>

              {weekDays.map((date, index) => (
                <div
                  key={index}
                  className="h-[60px] border-r border-gray-200 last:border-r-0"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
