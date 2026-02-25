export default function WeeklyView({ events }: any) {
  return (
    <div className="grid grid-cols-7 text-sm font-medium border-b border-gray-200">
      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
        <div key={day} className="border p-3 min-h-[120px]">
          <div className="font-medium mb-2">{day}</div>
          {events.map((e: any) => (
            <div key={e.id} className="text-xs">
              {e.time} {e.title}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
