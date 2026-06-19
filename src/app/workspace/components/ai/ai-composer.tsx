"use client";

import { AtSign, Mic, Paperclip, Send } from "lucide-react";
import { useState } from "react";

export default function AIComposer({ onSend }: { onSend: (message: string) => void }) {
    const [input, setInput] = useState("");

    function handleSend() {
        if (!input.trim()) {
            return;
        }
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
        <div className="w-full overflow-hidden border-t bg-white p-2 sm:p-4">
            <div className="flex w-full min-w-0 flex-wrap items-end gap-2 rounded-xl border bg-gray-50 p-2 shadow-sm sm:gap-3 sm:p-3">
                <button className="shrink-0 rounded-md p-2 hover:bg-gray-200">
                    <Paperclip size={18} />
                </button>

                <button className="shrink-0 rounded-md p-2 hover:bg-gray-200">
                    <AtSign size={18} />
                </button>

                <textarea
                    className="w-full min-w-0 flex-1 resize-none bg-transparent p-1 text-sm outline-none sm:w-auto"
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type..."
                    rows={1}
                    value={input}
                />

                <button className="shrink-0 rounded-md p-2 hover:bg-gray-200">
                    <Mic size={18} />
                </button>

                <button className="shrink-0 rounded-md bg-black p-2 text-white hover:bg-gray-800" onClick={handleSend}>
                    <Send size={18} />
                </button>
            </div>
        </div>
    );
}
