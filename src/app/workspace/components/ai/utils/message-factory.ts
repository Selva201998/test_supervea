// app/workspace/components/ai/utils/message-factory.ts
import type { ChatMessage } from "../model/chat-message";

export function createUserMessage(content: string): ChatMessage {
    return {
        id: crypto.randomUUID(),
        role: "user",
        content,
        createdAt: Date.now(),
        status: "complete",
    };
}

export function createThinkingMessage(): ChatMessage {
    return {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "",
        createdAt: Date.now(),
        status: "thinking",
    };
}
