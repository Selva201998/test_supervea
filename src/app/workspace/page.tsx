"use client";

import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import AIComposer from "./components/ai/ai-composer";
import type { CalendarActionBlock, UIBlock } from "./components/ai/schema";
import WorkspaceContent from "./components/content/workspace-content";
import Sidebar from "./components/sidebar";
import Topbar from "./components/topbar";

export default function WorkspacePage() {
    const [_blocks, setBlocks] = useState<UIBlock[]>([]);
    const [_loading, setLoading] = useState(false);

    const [sidebarOpen, setSidebarOpen] = useState(false);

    /* =========================
     FETCH SCREEN AI
  ========================= */

    useEffect(() => {
        fetchScreenAI();
    }, [fetchScreenAI]);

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

    async function _handleMutation(block: CalendarActionBlock) {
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
        <div className="flex h-screen flex-col">
            <Topbar />

            {sidebarOpen && (
                <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setSidebarOpen(false)} />
            )}

            <div className="flex min-h-0 w-full flex-1 overflow-hidden">
                <aside
                    className={`fixed z-50 h-full w-64 max-w-[80%] transform border-r bg-white transition-transform duration-200 lg:static ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}lg:translate-x-0`}
                >
                    <Sidebar />
                </aside>

                <main className="flex min-w-0 flex-1 flex-col overflow-hidden bg-gray-50">
                    <div className="px-3 pt-3 lg:hidden">
                        <button className="rounded p-2 hover:bg-gray-200" onClick={() => setSidebarOpen(true)}>
                            <Menu size={20} />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-4 sm:px-4 sm:py-6 md:px-6">
                        <WorkspaceContent />
                    </div>

                    <div className="border-t bg-white px-3 py-3 sm:px-4 sm:py-4 md:px-6">
                        <AIComposer onSend={handleSend} />
                    </div>
                </main>
            </div>
        </div>
    );
}
