"use client";

export default function WorkspaceAI() {
    return (
        <aside className="flex flex-[0_0_360px] flex-col border-l bg-white">
            {/* Header */}
            <div className="flex h-14 items-center justify-between border-b px-4">
                <span className="font-medium">AI Assistant</span>
                <button className="rounded bg-black px-3 py-1 text-sm text-white">Run AI</button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto bg-green-50 p-4">Messages</div>

            {/* Input */}
            <div className="flex gap-2 border-t p-3">
                <input className="flex-1 rounded border px-3 py-2 text-sm" placeholder="Type your message..." />
                <button className="rounded bg-black px-4 py-2 text-white">Send</button>
            </div>
        </aside>
    );
}
