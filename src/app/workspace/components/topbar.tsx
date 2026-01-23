export default function TopBar() {
  return (
    <header className="h-12 flex items-center justify-between px-4 border-b bg-white">
      <span className="font-semibold text-sm">Supervea</span>

      <div className="flex items-center gap-3 text-sm text-gray-600">
        <span>Workspace</span>
        <div className="h-6 w-6 rounded-full bg-gray-200" />
      </div>
    </header>
  );
}
