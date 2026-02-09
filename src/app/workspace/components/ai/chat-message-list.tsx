// app/workspace/components/ai/chat-message-list.tsx
"use client";

import ChatMessageBubble from "./chat-message-bubble";
import ChatThinking from "./chat-thinking";
import { ChatMessage } from "./model/chat-message";
import { useAutoScroll } from "./hooks/use-auto-scroll";

export default function ChatMessageList({
  messages,
}: {
  messages: ChatMessage[];
}) {
  const containerRef = useAutoScroll<HTMLDivElement>([messages.length]);

  return (
    <div
      ref={containerRef}
      className="flex flex-col gap-3 px-4 py-3 overflow-y-auto"
    >
      {messages.map((message) =>
        message.status === "thinking" ? (
          <ChatThinking key={message.id} />
        ) : (
          <ChatMessageBubble key={message.id} message={message} />
        ),
      )}
    </div>
  );
}
