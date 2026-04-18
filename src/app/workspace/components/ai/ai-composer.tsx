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
    <div className="border-t bg-white p-4">
      <div className="flex items-end gap-3 rounded-xl border bg-gray-50 p-3 shadow-sm">
        {/* Attach */}
        <button className="p-2 hover:bg-gray-200 rounded-md">
          <Paperclip size={18} />
        </button>

        {/* Mention */}
        <button className="p-2 hover:bg-gray-200 rounded-md">
          <AtSign size={18} />
        </button>

        {/* Text Input */}
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message..."
          className="flex-1 p-1 resize-none bg-transparent outline-none text-sm"
          rows={1}
        />

        {/* Mic */}
        <button className="p-2 hover:bg-gray-200 rounded-md">
          <Mic size={18} />
        </button>

        {/* Send */}
        <button
          onClick={handleSend}
          className="rounded-md bg-black p-2 text-white hover:bg-gray-800"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
