"use client";

import { useState } from "react";

export default function AIPanel() {
    const [message, setMessage] = useState("");

    return (
        <div className="flex h-full flex-col">
            {/* Header */}
            <div className="flex h-14 items-center justify-between border-b px-4">
                <h3 className="font-medium">AI Assistant</h3>
                <button className="rounded bg-black px-3 py-1 text-sm text-white">Run AI</button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto bg-green-50 p-4 text-sm">
                <p className="text-gray-700">Messages will appear here</p>
            </div>

            {/* Typing Panel (BOTTOM, HORIZONTAL) */}
            <div className="flex gap-2 border-t p-3">
                <input
                    className="flex-1 rounded border px-3 py-2 text-sm outline-none"
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message..."
                    value={message}
                />
                <button className="rounded bg-black px-4 py-2 text-sm text-white">Send</button>
            </div>
        </div>
    );
}
