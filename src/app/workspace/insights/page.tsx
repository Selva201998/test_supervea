"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AIComposer from "../components/ai/ai-composer";

export default function InsightsPage() {
  const router = useRouter();

  const [sidebarOpen, setSidebarOpen] = useState(false);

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
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      {/* Topbar */}
      <div className="h-14 border-b bg-white flex items-center justify-between px-3 sm:px-4">
        <div className="flex items-center gap-3">
          {/* Mobile Menu */}
          <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            ☰
          </button>

          <h1 className="font-semibold text-base sm:text-lg">Insights</h1>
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
            <span className="font-semibold">Insights History</span>

            <button onClick={() => setSidebarOpen(false)}>✕</button>
          </div>

          <div className="p-4 space-y-2 text-sm">
            <div className="p-2 bg-gray-100 rounded">Weekly Overview</div>

            <div className="p-2 bg-gray-100 rounded">Focus Analysis</div>

            <div className="p-2 bg-gray-100 rounded">Meeting Load</div>

            <div className="p-2 bg-gray-100 rounded">Email Activity</div>
          </div>
        </div>

        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-72 border-r bg-white p-4">
          <div className="font-semibold text-sm mb-4">Insights History</div>

          <div className="space-y-2 text-sm">
            <div className="p-2 bg-gray-100 rounded">Weekly Overview</div>

            <div className="p-2 bg-gray-100 rounded">Focus Analysis</div>

            <div className="p-2 bg-gray-100 rounded">Meeting Load</div>

            <div className="p-2 bg-gray-100 rounded">Email Activity</div>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6 space-y-6 sm:space-y-8">
            {/* Banner */}
            <div className="bg-gray-100 rounded-md p-3 text-sm break-words">
              📊 You were{" "}
              <span className="font-semibold">18% more productive</span> this
              week.
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <StatCard value="24" label="Tasks Completed" />
              <StatCard value="32h" label="Focus Hours" />
              <StatCard value="12" label="Meetings" />
              <StatCard value="156" label="Emails Handled" />
            </div>

            {/* Chart */}
            <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 md:p-6">
              <div className="font-semibold mb-4 sm:mb-6">
                Weekly Productivity
              </div>

              <div className="flex items-end justify-between gap-2 h-40 overflow-x-auto">
                {weeklyData.map((d) => (
                  <div
                    key={d.day}
                    className="flex flex-col items-center gap-2 min-w-[32px]"
                  >
                    <div
                      className="w-6 sm:w-8 bg-gray-300 rounded-md transition-all duration-500"
                      style={{ height: `${d.value}px` }}
                    />

                    <div className="text-[10px] sm:text-xs text-gray-500">
                      {d.day}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="space-y-4">
              <div className="font-semibold">AI Recommendations</div>

              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="font-medium break-words">
                  Fewer meetings on Fridays
                </div>

                <div className="text-sm text-gray-500 break-words">
                  Could increase focus time by 25%
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="font-medium break-words">
                  Block focus hours in the morning
                </div>

                <div className="text-sm text-gray-500 break-words">
                  Your productivity peaks before 12PM
                </div>
              </div>
            </div>
          </div>

          {/* Composer */}
          <AIComposer onSend={() => {}} />
        </div>
      </div>
    </div>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 min-w-0">
      <div className="text-lg sm:text-xl font-semibold">{value}</div>

      <div className="text-xs sm:text-sm text-gray-500 break-words">
        {label}
      </div>
    </div>
  );
}
