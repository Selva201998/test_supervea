"use client";

import { useState } from "react";

export default function AIPanel() {
  const [message, setMessage] = useState("");

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="h-14 flex items-center justify-between border-b px-4">
        <h3 className="font-medium">AI Assistant</h3>
        <button className="rounded bg-black px-3 py-1 text-sm text-white">
          Run AI
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-green-50 p-4 text-sm">
        <p className="text-gray-700">Messages will appear here</p>
      </div>

      {/* Typing Panel (BOTTOM, HORIZONTAL) */}
      <div className="border-t p-3 flex gap-2">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 rounded border px-3 py-2 text-sm outline-none"
        />
        <button className="rounded bg-black px-4 py-2 text-sm text-white">
          Send
        </button>
      </div>
    </div>
  );
}
