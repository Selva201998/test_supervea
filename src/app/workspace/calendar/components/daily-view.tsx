export default function DailyView({ events }: any) {
  return (
    <div className="space-y-2 text-sm">
      {events.map((e: any) => (
        <div key={e.id} className="border p-3 rounded-md">
          {e.time} — {e.title}
        </div>
      ))}
    </div>
  );
}
