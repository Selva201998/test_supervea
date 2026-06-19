import type { ChatMessage } from "../model/chat-message";

export const mockMessages: ChatMessage[] = [
    {
        id: "m1",
        role: "user",
        content: "What should I focus on today?",
        createdAt: Date.now() - 1000 * 60 * 5,
    },
    {
        id: "m2",
        role: "assistant",
        content: "Based on your workspace, your top priorities are finishing the core UI and reviewing tasks.",
        createdAt: Date.now() - 1000 * 60 * 4,
    },
];
