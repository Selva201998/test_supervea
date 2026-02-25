"use client";

type EventItem = {
  id: string;
  title: string;
  time: string;
  date: string; // ISO format: "2026-02-24"
};

type Props = {
  events: EventItem[];
  currentDate: Date;
  onPrev: () => void;
  onNext: () => void;
};

export default function MonthlyView({
  events,
  currentDate,
  onPrev,
  onNext,
  onDayClick,
}: {
  events: any[];
  currentDate: Date;
  onPrev: () => void;
  onNext: () => void;
  onDayClick: (date: Date) => void;
}) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  const startDay = firstDayOfMonth.getDay(); // 0 = Sunday
  const totalDays = lastDayOfMonth.getDate();

  const daysArray: (number | null)[] = [];

  // Empty cells before month start
  for (let i = 0; i < startDay; i++) {
    daysArray.push(null);
  }

  // Actual days
  for (let day = 1; day <= totalDays; day++) {
    daysArray.push(day);
  }

  // Dynamic row count
  const totalCells = startDay + totalDays;
  const totalRows = Math.ceil(totalCells / 7);

  const monthName = currentDate.toLocaleString("default", {
    month: "long",
  });

  const today = new Date();

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      {/* Month Header */}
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

      {/* Weekday Header */}
      <div className="grid grid-cols-7 text-sm font-medium border-b border-gray-200 pb-2 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="text-center">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div
        className="grid grid-cols-7 border border-gray-200"
        style={{
          gridTemplateRows: `repeat(${totalRows}, minmax(120px, auto))`,
        }}
      >
        {daysArray.map((day, index) => {
          const isToday =
            day &&
            today.getDate() === day &&
            today.getMonth() === month &&
            today.getFullYear() === year;

          // 🔹 Create full date object
          const fullDate = day !== null ? new Date(year, month, day) : null;

          return (
            <div
              key={index}
              onClick={() => {
                if (fullDate) onDayClick(fullDate);
              }}
              className={`border border-gray-200 p-2 relative transition ${
                day ? "cursor-pointer hover:bg-gray-50" : "bg-white"
              } ${isToday ? "bg-blue-50" : "bg-white"}`}
            >
              {day && (
                <>
                  {/* Day Number */}
                  <div className="text-sm font-medium mb-1">{day}</div>

                  {/* Events */}
                  <div className="space-y-1 text-xs">
                    {events
                      .filter((e) => {
                        const eventDate = new Date(e.date);
                        return (
                          eventDate.getDate() === day &&
                          eventDate.getMonth() === month &&
                          eventDate.getFullYear() === year
                        );
                      })
                      .slice(0, 3)
                      .map((e) => (
                        <div
                          key={e.id}
                          onClick={(ev) => ev.stopPropagation()} // prevent modal open when clicking event
                          className="bg-blue-100 px-1 py-[2px] rounded truncate"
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
  );
}
