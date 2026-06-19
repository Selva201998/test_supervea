"use client";

import type { ChatMessage } from "./model/chat-message";
import UIRenderer from "./renderer/ui-renderer";

export default function ChatMessageBubble({ message }: { message: ChatMessage }) {
    const isUser = message.role === "user";

    console.log("Rendering blocks:", message.blocks);

    return (
        <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
            <div className="flex max-w-[70%] flex-col">
                <div
                    className={`rounded-lg px-3 py-2 text-sm leading-relaxed ${isUser ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-900"}`}
                >
                    {message.content}
                </div>

                {!isUser && message.blocks && (
                    <div className="mt-3 space-y-3">
                        <UIRenderer blocks={message.blocks} />
                    </div>
                )}
            </div>
        </div>
    );
}
