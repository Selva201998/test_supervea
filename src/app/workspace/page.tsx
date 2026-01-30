"use client";

import Sidebar from "./components/sidebar";
import Topbar from "./components/topbar";
import AIChat from "./components/ai/ai-chat";
import WorkspaceContent from "./components/content/workspace-content";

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

            <div className="flex-1 overflow-y-auto p-6">
              <WorkspaceContent />
            </div>
          </div>

          {/* AI Assistant (ChatGPT style) */}
          <AIChat />
        </main>
      </div>
    </div>
  );
}
