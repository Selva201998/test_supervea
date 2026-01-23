"use client";

import Sidebar from "./components/sidebar";
import Topbar from "./components/topbar";
import AIChat from "./components/ai/ai-chat";

export default function WorkspacePage() {
  return (
    <div className="h-full flex flex-col">
      {/* Topbar */}
      <Topbar />

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 border-r bg-white">
          <Sidebar />
        </aside>

        {/* Workspace + AI */}
        <main className="flex-1 flex flex-col bg-gray-50">
          {/* Workspace content */}
          <div className="flex-1 overflow-y-auto p-6">
            <h1 className="text-2xl font-semibold mb-6">Workspace</h1>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border bg-white p-4">
                <h3 className="font-medium">Today’s Focus</h3>
                <p className="text-sm text-gray-600">
                  Review meetings, emails, and tasks.
                </p>
              </div>

              <div className="rounded-lg border bg-white p-4">
                <h3 className="font-medium">Upcoming Events</h3>
                <p className="text-sm text-gray-600">No events scheduled.</p>
              </div>
            </div>
          </div>

          {/* AI Assistant (ChatGPT style) */}
          <AIChat />
        </main>
      </div>
    </div>
  );
}
