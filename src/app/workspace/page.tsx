"use client";

import { useEffect, useState } from "react";
import Sidebar from "./components/sidebar";
import Topbar from "./components/topbar";
import WorkspaceContent from "./components/content/workspace-content";
import AIComposer from "./components/ai/ai-composer";
import UIRenderer from "./components/ai/renderer/ui-renderer";
import { UIBlock, CalendarActionBlock } from "./components/ai/schema";

export default function WorkspacePage() {
  const [blocks, setBlocks] = useState<UIBlock[]>([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch screen AI suggestions
  useEffect(() => {
    fetchScreenAI();
  }, []);

  async function fetchScreenAI() {
    setLoading(true);

    const res = await fetch("/api/ai/calendar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ view: "workspace" }),
    });

    const data = await res.json();
    setBlocks(data.blocks ?? []);
    setLoading(false);
  }

  // 🔹 Handle AI mutation
  async function handleMutation(block: CalendarActionBlock) {
    console.log("Apply mutation:", block);

    // Later: call backend mutation endpoint
    // For now just refetch suggestions
    await fetchScreenAI();
  }

  // 🔹 Composer send
  async function handleSend(message: string) {
    console.log("User input:", message);

    // Later: call /api/ai/screen
    // For now refetch suggestions
    await fetchScreenAI();
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Topbar */}
      <Topbar />

      {/* Layout row */}
      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <aside className="w-64 border-r bg-white shrink-0">
          <Sidebar />
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 flex flex-col bg-gray-50">
          {/* Scroll area */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <WorkspaceContent />
          </div>

          {/* Composer */}
          <div className="border-t bg-white px-6 py-4">
            <AIComposer onSend={handleSend} />
          </div>
        </main>
      </div>
    </div>
  );
}
