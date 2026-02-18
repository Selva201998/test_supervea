"use client";

import { useState } from "react";
import ChatMessageList from "./chat-message-list";
import { ChatMessage } from "./model/chat-message";
import {
  createUserMessage,
  createThinkingMessage,
} from "./utils/message-factory";
import { mockUIBlocks } from "./mock/ai-ui-blocks";
import { UIBlockRenderer } from "./renderer/ui-block-renderer";

export default function AIChat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isThinking, setIsThinking] = useState(false);

  const send = () => {
    if (!input.trim() || isThinking) return;

    setMessages((prev) => [
      ...prev,
      createUserMessage(input),
      createThinkingMessage(),
    ]);

    setInput("");
    setIsThinking(true);

    // mock AI response
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) =>
          m.status === "thinking"
            ? {
                ...m,
                content:
                  "Focus on finishing the core UI and reviewing today’s tasks.",
                status: "complete",
              }
            : m,
        ),
      );
      setIsThinking(false);
    }, 1200);
  };

  return (
    <div className="border-t bg-white h-64 flex flex-col rounded-t-lg">
      <div className="flex-1 overflow-hidden flex flex-col gap-4 p-4">
        <ChatMessageList messages={messages} />

        <div className="space-y-3">
          {mockUIBlocks.map((block) => (
            <UIBlockRenderer key={block.id} block={block} />
          ))}
        </div>
      </div>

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
