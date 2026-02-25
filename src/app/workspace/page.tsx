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
    <div className="h-full flex flex-col">
      {/* Topbar */}
      <Topbar />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 border-r bg-white">
          <Sidebar />
        </aside>

        {/* Workspace */}
        <main className="flex-1 flex flex-col bg-gray-50">
          {/* Scroll Area */}
          <div className="flex-1 overflow-y-auto p-6">
            <h1 className="text-2xl font-semibold mb-6">Workspace</h1>

            <WorkspaceContent />

            {/* 🔹 Screen AI Suggestions */}
            {/* {loading && (
              <div className="mt-6 text-sm text-gray-500">
                Analyzing workspace...
              </div>
            )}

            {blocks.length > 0 && (
              <div className="mt-6">
                <UIRenderer blocks={blocks} onMutation={handleMutation} />
              </div>
            )} */}
          </div>

          {/* Bottom Composer */}
          <AIComposer onSend={handleSend} />
        </main>
      </div>
    </div>
  );
}
