"use client";

import Sidebar from "./components/sidebar";
import TopBar from "./components/topbar";
import AIPanel from "./components/ai/ai-panel";
import WorkspaceAI from "./workspace-ai";

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen w-screen overflow-hidden bg-gray-100">
      {children}
    </div>
  );
}
