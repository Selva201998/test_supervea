export default function TopBar() {
    return (
        <header className="flex h-18 items-center justify-between border-b bg-white px-4 py-4">
            <h1 className="font-bold text-xl md:text-2xl">Supervea</h1>

            <div className="flex items-center gap-3 text-gray-600 text-sm">
                <span>Workspace</span>
                <div className="h-6 w-6 rounded-full bg-gray-200" />
            </div>
        </header>
    );
}
