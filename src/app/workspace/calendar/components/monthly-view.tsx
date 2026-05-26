"use client";

type EventItem = {
  id: string;
  title: string;
  time: string;
  date: string;
};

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

      {/* Weekdays */}
      <div className="grid grid-cols-7 text-xs sm:text-sm font-medium border-b border-gray-200 pb-2 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="text-center truncate">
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

            const fullDate = day !== null ? new Date(year, month, day) : null;

            return (
              <div
                key={index}
                onClick={() => {
                  if (fullDate) onDayClick(fullDate);
                }}
                className={`border border-gray-200 p-1 sm:p-2 relative transition min-w-0 ${
                  day ? "cursor-pointer hover:bg-gray-50" : "bg-white"
                } ${isToday ? "bg-blue-50" : "bg-white"}`}
              >
                {day && (
                  <>
                    {/* Day */}
                    <div className="text-xs sm:text-sm font-medium mb-1">
                      {day}
                    </div>

                    {/* Events */}
                    <div className="space-y-1 text-[10px] sm:text-xs min-w-0">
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
                            key={e.id}
                            onClick={(ev) => {
                              ev.stopPropagation();

                              onEventClick(e);
                            }}
                            className="bg-blue-100 px-1 py-[2px] rounded truncate cursor-pointer hover:bg-blue-200"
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
