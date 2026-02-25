import { UIBlock } from "../schema";

export type ChatRole = "user" | "assistant";

export type ChatMessageStatus = "thinking" | "complete";

export type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: number;
  status: ChatMessageStatus;
  blocks?: UIBlock[];
};
