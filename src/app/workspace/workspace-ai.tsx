"use client";

export default function WorkspaceAI() {
  return (
    <aside className="flex-[0_0_360px] border-l bg-white flex flex-col">
      {/* Header */}
      <div className="h-14 px-4 border-b flex items-center justify-between">
        <span className="font-medium">AI Assistant</span>
        <button className="text-sm bg-black text-white px-3 py-1 rounded">
          Run AI
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-green-50">Messages</div>

      {/* Input */}
      <div className="border-t p-3 flex gap-2">
        <input
          className="flex-1 border rounded px-3 py-2 text-sm"
          placeholder="Type your message..."
        />
        <button className="px-4 py-2 bg-black text-white rounded">Send</button>
      </div>
    </aside>
  );
}
