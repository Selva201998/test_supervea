"use client";

import { useEffect, useState } from "react";
import Sidebar from "./components/sidebar";
import Topbar from "./components/topbar";
import WorkspaceContent from "./components/content/workspace-content";
import AIComposer from "./components/ai/ai-composer";
import { UIBlock, CalendarActionBlock } from "./components/ai/schema";

import { Menu } from "lucide-react";

export default function WorkspacePage() {
  const [blocks, setBlocks] = useState<UIBlock[]>([]);
  const [loading, setLoading] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  /* =========================
     FETCH SCREEN AI
  ========================= */

  useEffect(() => {
    fetchScreenAI();
  }, []);

  async function fetchScreenAI() {
    setLoading(true);

    const res = await fetch("/api/ai/calendar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        view: "workspace",
      }),
    });

    const data = await res.json();

    setBlocks(data.blocks ?? []);

    setLoading(false);
  }

  /* =========================
     HANDLE MUTATION
  ========================= */

  async function handleMutation(block: CalendarActionBlock) {
    console.log("Apply mutation:", block);

    await fetchScreenAI();
  }

  /* =========================
     HANDLE COMPOSER SEND
  ========================= */

  async function handleSend(message: string) {
    console.log("User input:", message);

    await fetchScreenAI();
  }

  return (
    <div className="h-screen flex flex-col">
      <Topbar />

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex flex-1 min-h-0 w-full overflow-hidden">
        <aside
          className={`
        fixed lg:static z-50
        w-64 max-w-[80%] h-full bg-white border-r
        transform transition-transform duration-200
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
      `}
        >
          <Sidebar />
        </aside>

        <main className="flex-1 min-w-0 flex flex-col bg-gray-50 overflow-hidden">
          <div className="lg:hidden px-3 pt-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded hover:bg-gray-200"
            >
              <Menu size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overflow-x-hidden px-3 sm:px-4 md:px-6 py-4 sm:py-6">
            <WorkspaceContent />
          </div>

          <div className="border-t bg-white px-3 sm:px-4 md:px-6 py-3 sm:py-4">
            <AIComposer onSend={handleSend} />
          </div>
        </main>
      </div>
    </div>
  );
}
