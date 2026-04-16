"use client";

import { useRouter } from "next/navigation";
import AIComposer from "../components/ai/ai-composer";

export default function BriefingPage() {
  const router = useRouter();

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Topbar */}
      <div className="h-14 border-b bg-white flex items-center justify-between px-4">
        <h1 className="font-semibold text-lg">Daily Briefing</h1>

        <button
          onClick={() => router.push("/workspace")}
          className="text-sm bg-gray-100 px-4 py-2 rounded-md hover:bg-gray-200"
        >
          ← Workspace
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-72 border-r bg-white p-4">
          <div className="font-semibold text-sm mb-4">Briefing History</div>

          <div className="space-y-2 text-sm">
            <div className="p-2 bg-gray-100 rounded">Today</div>
            <div className="p-2 bg-gray-100 rounded">Yesterday</div>
            <div className="p-2 bg-gray-100 rounded">Last Week</div>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Header */}
            <div className="text-center">
              <h2 className="text-xl font-semibold">Supervea Daily Briefing</h2>
              <p className="text-sm text-gray-500 mt-1">
                Tuesday, 14 May • Prepared for: Alex Morgan • 8:00 AM
              </p>
            </div>

            {/* Executive Snapshot */}
            <div className="rounded-lg border overflow-hidden bg-white">
              <div className="bg-gray-800 text-white px-4 py-2 text-sm font-semibold">
                Executive Snapshot
              </div>

              <div className="p-4 text-sm text-gray-700 space-y-3">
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

            <div className="grid grid-cols-3 gap-4">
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

            <div className="bg-white rounded-lg border p-4 text-sm space-y-2">
              <div>✔ Finance approval → Delegate to Supervea</div>
              <div>✔ Enterprise follow-up → Delegate</div>
              <div>✔ Product scope decision → Input needed</div>
            </div>

            {/* Meetings */}
            <SectionTitle title="Meetings Today" />

            <div className="bg-white rounded-lg border p-4 space-y-3 text-sm">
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

            <div className="bg-white rounded-lg border p-4 text-sm space-y-1">
              <div>• Finance approvals pending</div>
              <div>• Client feedback outstanding</div>
              <div>• Engineering constraints</div>
            </div>

            {/* KPI + Recommendations */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white border rounded-lg p-4 text-sm">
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

              <div className="bg-white border rounded-lg p-4 text-sm">
                <div className="font-semibold mb-2">
                  Supervea Recommendations
                </div>
                <div>✔ Block 1st hour for budget review</div>
                <div>✔ Delegate emails</div>
                <div>✔ Finalize sprint scope</div>
              </div>

              <div className="bg-white border rounded-lg p-4 text-sm">
                {/* Empty placeholder (same as PDF spacing) */}
              </div>
            </div>

            {/* Footer Highlight */}
            <div className="bg-blue-50 border rounded-lg p-4 text-sm">
              <strong>Momentum Close:</strong> Lock assumptions & decisions to
              ensure performance.
            </div>
          </div>

          {/* AI Chat */}
          <AIComposer onSend={() => {}} />
        </div>
      </div>
    </div>
  );
}

/* ---------------- Components ---------------- */

function SectionTitle({ title }: { title: string }) {
  return <div className="font-semibold text-gray-700">{title}</div>;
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
    <div className="bg-white border rounded-lg p-4 space-y-3">
      <div className="font-semibold text-sm">{title}</div>

      <div className="text-xs text-gray-500">{team}</div>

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
        className={`w-full text-xs py-2 rounded ${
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
