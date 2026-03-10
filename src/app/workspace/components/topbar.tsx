export default function TopBar() {
  return (
    <header className="h-18 flex items-center justify-between px-4 py-4 border-b bg-white">
      <h1 className="font-bold text-xl md:text-2xl">Supervea</h1>

      <div className="flex items-center gap-3 text-sm text-gray-600">
        <span>Workspace</span>
        <div className="h-6 w-6 rounded-full bg-gray-200" />
      </div>
    </header>
  );
}
