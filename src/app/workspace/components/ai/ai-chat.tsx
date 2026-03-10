"use client";

import { useState } from "react";
import ChatMessageList from "./chat-message-list";
import { ChatMessage } from "./model/chat-message";
import {
  createUserMessage,
  createThinkingMessage,
} from "./utils/message-factory";

export default function AIChat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isThinking, setIsThinking] = useState(false);

  async function send() {
    if (!input.trim() || isThinking) return;

    const userMessage = createUserMessage(input);
    const thinkingMessage = createThinkingMessage();

    setMessages((prev) => [...prev, userMessage, thinkingMessage]);
    setInput("");
    setIsThinking(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      });

      const data = await res.json();

      setMessages((prev) =>
        prev.map((m) =>
          m.status === "thinking"
            ? {
                ...m,
                content: data.message?.content ?? "No response",
                status: "complete",
                blocks: data.blocks ?? [],
              }
            : m,
        ),
      );
    } catch (err) {
      console.error("AI chat error:", err);

      setMessages((prev) =>
        prev.map((m) =>
          m.status === "thinking"
            ? {
                ...m,
                content: "Something went wrong.",
                status: "complete",
              }
            : m,
        ),
      );
    } finally {
      setIsThinking(false);
    }
  }

  return (
    <div className="border-t bg-white h-72 flex flex-col rounded-t-lg shadow-sm">
      {/* Message Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <ChatMessageList messages={messages} />
      </div>

      {/* Composer */}
      <div className="border-t p-3">
        <div className="flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            placeholder="Ask AI..."
            disabled={isThinking}
            rows={1}
            className="flex-1 resize-none rounded-md border px-3 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={send}
            disabled={!input.trim() || isThinking}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white
                       hover:bg-blue-700 disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
