"use client";

import { useState } from "react";
import { Paperclip, AtSign, Mic, Send } from "lucide-react";

export default function AIComposer({
  onSend,
}: {
  onSend: (message: string) => void;
}) {
  const [input, setInput] = useState("");

  function handleSend() {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="border-t bg-white p-2 sm:p-4 w-full overflow-hidden">
      <div className="flex items-end gap-2 sm:gap-3 flex-wrap w-full min-w-0 rounded-xl border bg-gray-50 p-2 sm:p-3 shadow-sm">
        <button className="p-2 shrink-0 hover:bg-gray-200 rounded-md">
          <Paperclip size={18} />
        </button>

        <button className="p-2 shrink-0 hover:bg-gray-200 rounded-md">
          <AtSign size={18} />
        </button>

        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type..."
          rows={1}
          className="flex-1 min-w-0 w-full sm:w-auto p-1 resize-none bg-transparent outline-none text-sm"
        />

        <button className="p-2 shrink-0 hover:bg-gray-200 rounded-md">
          <Mic size={18} />
        </button>

        <button
          onClick={handleSend}
          className="rounded-md bg-black p-2 text-white hover:bg-gray-800 shrink-0"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
