"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import UIRenderer from "../components/ai/renderer/ui-renderer";
import { UIBlock } from "../components/ai/schema";
import AIComposer from "../components/ai/ai-composer";

export default function EmailPage() {
  const router = useRouter();

  const [blocks, setBlocks] = useState<UIBlock[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleSend(message: string) {
    setLoading(true);

    try {
      const res = await fetch("/api/ai/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();

      if (data?.block) {
        setBlocks((prev) => [...prev, data.block]);
      }
    } catch (err) {
      console.error("Email AI error:", err);
    }

    setLoading(false);
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Topbar */}
      <div className="h-14 border-b bg-white flex items-center justify-between px-6">
        <h1 className="font-semibold text-lg">Email Assistant</h1>

        <button
          onClick={() => router.push("/workspace")}
          className="text-sm bg-gray-100 px-4 py-2 rounded-md hover:bg-gray-200"
        >
          ← Workspace
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-72 border-r bg-white p-4">
          <div className="font-semibold text-sm mb-4">Email History</div>

          <div className="space-y-2 text-sm">
            <div className="p-2 bg-gray-100 rounded">Vacation request</div>

            <div className="p-2 bg-gray-100 rounded">Follow-up email</div>

            <div className="p-2 bg-gray-100 rounded">Meeting invitation</div>
          </div>
        </aside>

        {/* Main Section */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* Intro Card */}
            {blocks.length === 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="font-semibold mb-2">Write Emails with AI</h2>

                <p className="text-sm text-gray-600">
                  Describe the email you want to write. The AI will generate a
                  structured email you can edit and send.
                </p>

                <div className="mt-4 text-sm text-gray-500">
                  Example prompts:
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>
                      Write a professional follow-up email after an interview
                    </li>
                    <li>Draft a vacation leave request to my manager</li>
                    <li>Send a meeting invitation for next Monday</li>
                  </ul>
                </div>
              </div>
            )}

            {/* AI Generated Blocks */}
            {blocks.length > 0 && <UIRenderer blocks={blocks} />}
          </div>

          {/* AI Composer */}
          <AIComposer onSend={handleSend} />
        </div>
      </div>
    </div>
  );
}
