"use client";

import { useState } from "react";

type Message = {
  role: "user" | "ai";
  content: string;
};

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: input },
      { role: "ai", content: "Thinking..." },
    ]);

    setInput("");
  };

  return (
    <div className="border-t bg-white">
      {/* Messages */}
      <div className="max-h-[260px] overflow-y-auto px-6 py-4 space-y-3 text-sm">
        {messages.length === 0 && (
          <p className="text-gray-400">
            Ask the AI to analyze your workspace or suggest actions.
          </p>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex ${
              m.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`rounded-lg px-4 py-2 max-w-[70%] ${
                m.role === "user"
                  ? "bg-black text-white"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex items-center gap-3 border-t px-6 py-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 rounded border px-4 py-2 text-sm outline-none"
        />
        <button
          onClick={sendMessage}
          className="rounded bg-black px-4 py-2 text-sm text-white"
        >
          Send
        </button>
      </div>
    </div>
  );
}
