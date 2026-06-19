import type { UIBlock } from "../schema";

export type ChatRole = "user" | "assistant";

export type ChatMessageStatus = "thinking" | "complete";

export interface ChatMessage {
    blocks?: UIBlock[];
    content: string;
    createdAt: number;
    id: string;
    role: ChatRole;
    status: ChatMessageStatus;
}
