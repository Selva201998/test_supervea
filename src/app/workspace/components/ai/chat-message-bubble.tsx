"use client";

import { ChatMessage } from "./model/chat-message";

export default function ChatMessageBubble({
  message,
}: {
  message: ChatMessage;
}) {
  const isUser = message.role === "user";

  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[70%] rounded-lg px-3 py-2 text-sm leading-relaxed
          ${isUser ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-900"}`}
      >
        {message.content}
      </div>
    </div>
  );
}
