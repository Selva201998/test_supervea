"use client";

import { useRouter } from "next/navigation";
import AIComposer from "../components/ai/ai-composer";

export default function InsightsPage() {
  const router = useRouter();

  const weeklyData = [
    { day: "Mon", value: 40 },
    { day: "Tue", value: 60 },
    { day: "Wed", value: 95 },
    { day: "Thu", value: 70 },
    { day: "Fri", value: 85 },
    { day: "Sat", value: 55 },
    { day: "Sun", value: 75 },
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Topbar */}
      <div className="h-14 border-b bg-white flex items-center justify-between px-4">
        <h1 className="font-semibold text-lg">Insights</h1>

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
          <div className="font-semibold text-sm mb-4">Insights History</div>

          <div className="space-y-2 text-sm">
            <div className="p-2 bg-gray-100 rounded">Weekly Overview</div>
            <div className="p-2 bg-gray-100 rounded">Focus Analysis</div>
            <div className="p-2 bg-gray-100 rounded">Meeting Load</div>
            <div className="p-2 bg-gray-100 rounded">Email Activity</div>
          </div>
        </aside>

        {/* Main Section */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* Productivity Banner */}
            <div className="bg-gray-100 rounded-md p-3 text-sm">
              📊 You were{" "}
              <span className="font-semibold">18% more productive</span> this
              week.
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4">
              <StatCard value="24" label="Tasks Completed" />
              <StatCard value="32h" label="Focus Hours" />
              <StatCard value="12" label="Meetings" />
              <StatCard value="156" label="Emails Handled" />
            </div>

            {/* Weekly Productivity */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="font-semibold mb-6">Weekly Productivity</div>

              <div className="flex items-end justify-between h-40">
                {weeklyData.map((d) => (
                  <div key={d.day} className="flex flex-col items-center gap-2">
                    <div
                      className="w-8 bg-gray-300 rounded-md transition-all duration-500"
                      style={{ height: `${d.value}px` }}
                    />

                    <div className="text-xs text-gray-500">{d.day}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="space-y-4">
              <div className="font-semibold">AI Recommendations</div>

              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="font-medium">Fewer meetings on Fridays</div>
                <div className="text-sm text-gray-500">
                  Could increase focus time by 25%
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="font-medium">
                  Block focus hours in the morning
                </div>
                <div className="text-sm text-gray-500">
                  Your productivity peaks before 12PM
                </div>
              </div>
            </div>
          </div>

          {/* AI Chat (same as Tasks page) */}
          <AIComposer onSend={() => {}} />
        </div>
      </div>
    </div>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <div className="text-xl font-semibold">{value}</div>
      <div className="text-sm text-gray-500">{label}</div>
    </div>
  );
}
