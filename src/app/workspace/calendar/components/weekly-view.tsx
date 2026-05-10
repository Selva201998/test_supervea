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
};

export default function WeeklyView({
  events,
  currentDate,
  onPrev,
  onNext,
  onDayClick,
}: Props) {
  const today = new Date();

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

  // ✅ SINGLE SOURCE OF TRUTH (CRITICAL)
  const gridTemplate = "60px repeat(7, 120px)";

  return (
    <div className="bg-white rounded-xl shadow-sm pt-4 px-3 sm:px-4 md:px-6 pb-4">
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

      {/* Calendar */}
      <div className="border border-gray-200 rounded-md overflow-hidden">
        {/* ✅ Horizontal Scroll */}
        <div className="overflow-x-auto">
          <div className="min-w-max">
            {/* Vertical Scroll */}
            <div className="overflow-y-auto h-[500px] sm:h-[600px]">
              {/* Header Row */}
              <div
                className="grid border-b border-gray-200 bg-white sticky top-0 z-10"
                style={{ gridTemplateColumns: gridTemplate }}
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
                      className="flex flex-col items-center py-2 sm:py-3 border-r border-gray-200 last:border-r-0"
                    >
                      <div className="text-[10px] sm:text-[11px] uppercase tracking-wide text-gray-500">
                        {date.toLocaleString("default", {
                          weekday: "short",
                        })}
                      </div>

                      <div
                        className={`mt-1 text-sm sm:text-lg font-semibold ${
                          isToday
                            ? "bg-blue-600 text-white w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center"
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
                  key={hour}
                  className="grid border-t border-gray-200"
                  style={{ gridTemplateColumns: gridTemplate }}
                >
                  {/* Time */}
                  <div className="h-[50px] sm:h-[60px] px-1 sm:px-2 pt-1 sm:pt-2 text-[10px] sm:text-xs text-gray-400 border-r border-gray-200 bg-gray-50">
                    {hour.toString().padStart(2, "0")}:00
                  </div>

                  {/* Slots */}
                  {weekDays.map((_, index) => (
                    <div
                      key={index}
                      className="h-[50px] sm:h-[60px] border-r border-gray-200 last:border-r-0"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
