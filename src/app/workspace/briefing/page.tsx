"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AIComposer from "../components/ai/ai-composer";

export default function BriefingPage() {
  const router = useRouter();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      {/* Topbar */}
      <div className="h-14 border-b bg-white flex items-center justify-between px-3 sm:px-4">
        <div className="flex items-center gap-3">
          {/* Mobile Menu */}
          <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            ☰
          </button>

          <h1 className="font-semibold text-base sm:text-lg">Daily Briefing</h1>
        </div>

        <button
          onClick={() => router.push("/workspace")}
          className="text-xs sm:text-sm bg-gray-100 px-3 sm:px-4 py-2 rounded-md hover:bg-gray-200 whitespace-nowrap"
        >
          ← Workspace
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Mobile Sidebar */}
        <div
          className={`
            fixed lg:hidden z-50
            top-0 left-0 h-full w-64
            bg-white border-r
            transform transition-transform duration-200
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          <div className="p-4 border-b flex justify-between items-center">
            <span className="font-semibold">Briefing History</span>

            <button onClick={() => setSidebarOpen(false)}>✕</button>
          </div>

          <div className="p-4 space-y-2 text-sm">
            <div className="p-2 bg-gray-100 rounded">Today</div>
            <div className="p-2 bg-gray-100 rounded">Yesterday</div>
            <div className="p-2 bg-gray-100 rounded">Last Week</div>
          </div>
        </div>

        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-72 border-r bg-white p-4">
          <div className="font-semibold text-sm mb-4">Briefing History</div>

          <div className="space-y-2 text-sm">
            <div className="p-2 bg-gray-100 rounded">Today</div>
            <div className="p-2 bg-gray-100 rounded">Yesterday</div>
            <div className="p-2 bg-gray-100 rounded">Last Week</div>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6 space-y-6">
            {/* Header */}
            <div className="text-center px-2">
              <h2 className="text-lg sm:text-xl font-semibold break-words">
                Supervea Daily Briefing
              </h2>

              <p className="text-xs sm:text-sm text-gray-500 mt-1 break-words">
                Tuesday, 14 May • Prepared for: Alex Morgan • 8:00 AM
              </p>
            </div>

            {/* Executive Snapshot */}
            <div className="rounded-lg border overflow-hidden bg-white">
              <div className="bg-gray-800 text-white px-4 py-2 text-sm font-semibold">
                Executive Snapshot
              </div>

              <div className="p-4 text-sm text-gray-700 space-y-3 break-words">
                <p>
                  Today is an execution and decision-focused day. Finalizing Q3
                  budget assumptions and locking Product sprint scope will
                  reduce delivery and{" "}
                  <span className="italic">financial risk</span>.
                </p>

                <p>
                  <strong>Sales follow-through</strong> presents near-term
                  upside.
                </p>
              </div>
            </div>

            {/* Workstreams */}
            <SectionTitle title="Top High-Impact Workstreams" />

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              <WorkstreamCard
                title="Q3 Budget Planning & Forecast"
                team="Finance"
                progress={78}
                button="Approve Assumptions"
              />

              <WorkstreamCard
                title="Product Strategy & Sprint Scope"
                team="Product & Engineering"
                progress={62}
                button="Go: Feature B"
              />

              <WorkstreamCard
                title="Enterprise Client Proposal"
                team="Sales"
                progress={45}
                button="Delegate to Supervea"
                highlight
              />
            </div>

            {/* Key Actions */}
            <SectionTitle title="Key Actions & Delegation" />

            <div className="bg-white rounded-lg border p-4 text-sm space-y-2 break-words">
              <div>✔ Finance approval → Delegate to Supervea</div>
              <div>✔ Enterprise follow-up → Delegate</div>
              <div>✔ Product scope decision → Input needed</div>
            </div>

            {/* Meetings */}
            <SectionTitle title="Meetings Today" />

            <div className="bg-white rounded-lg border p-4 space-y-3 text-sm break-words">
              <div>
                <span className="font-semibold">10:30 AM</span> — Weekly Ops
                Check-In
              </div>

              <div>
                <span className="font-semibold">2:00 PM</span> — Product
                Strategy Sync
              </div>
            </div>

            {/* Risks */}
            <SectionTitle title="Risks & Watchpoints" />

            <div className="bg-white rounded-lg border p-4 text-sm space-y-1 break-words">
              <div>• Finance approvals pending</div>
              <div>• Client feedback outstanding</div>
              <div>• Engineering constraints</div>
            </div>

            {/* KPI */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="bg-white border rounded-lg p-4 text-sm break-words">
                <div className="font-semibold mb-2">KPI & Goal Pulse</div>

                <div>
                  Q3 Readiness: <span className="text-green-600">On Track</span>
                </div>

                <div>
                  Product Health:{" "}
                  <span className="text-yellow-600">At Risk</span>
                </div>

                <div>
                  Revenue Pipeline:{" "}
                  <span className="text-orange-600">Needs Attention</span>
                </div>
              </div>

              <div className="bg-white border rounded-lg p-4 text-sm break-words">
                <div className="font-semibold mb-2">
                  Supervea Recommendations
                </div>

                <div>✔ Block 1st hour for budget review</div>
                <div>✔ Delegate emails</div>
                <div>✔ Finalize sprint scope</div>
              </div>

              <div className="bg-white border rounded-lg p-4 text-sm" />
            </div>

            {/* Footer */}
            <div className="bg-blue-50 border rounded-lg p-4 text-sm break-words">
              <strong>Momentum Close:</strong> Lock assumptions & decisions to
              ensure performance.
            </div>
          </div>

          {/* Composer */}
          <AIComposer onSend={() => {}} />
        </div>
      </div>
    </div>
  );
}

/* ---------------- Components ---------------- */

function SectionTitle({ title }: { title: string }) {
  return <div className="font-semibold text-gray-700 break-words">{title}</div>;
}

function WorkstreamCard({
  title,
  team,
  progress,
  button,
  highlight,
}: {
  title: string;
  team: string;
  progress: number;
  button: string;
  highlight?: boolean;
}) {
  return (
    <div className="bg-white border rounded-lg p-4 space-y-3 min-w-0">
      <div className="font-semibold text-sm break-words">{title}</div>

      <div className="text-xs text-gray-500 break-words">{team}</div>

      <div>
        <div className="text-xs mb-1">Progress: {progress}%</div>

        <div className="w-full bg-gray-200 h-2 rounded">
          <div
            className="bg-green-500 h-2 rounded"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <button
        className={`w-full text-xs py-2 rounded break-words ${
          highlight
            ? "bg-yellow-400 text-black"
            : "bg-gray-100 hover:bg-gray-200"
        }`}
      >
        {button}
      </button>
    </div>
  );
}
