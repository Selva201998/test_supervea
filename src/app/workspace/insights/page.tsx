"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AIComposer from "../components/ai/ai-composer";

const INSIGHTS = [
  "Weekly Overview",
  "Focus Analysis",
  "Meeting Load",
  "Email Activity",
] as const;

type InsightType = (typeof INSIGHTS)[number];

const INSIGHT_CONTENT: Record<
  InsightType,
  {
    banner: React.ReactNode;

    stats: {
      value: string;
      label: string;
    }[];

    recommendations: {
      title: string;
      description: string;
    }[];

    // ✅ NEW
    chartData: {
      day: string;
      value: number;
    }[];
  }
> = {
  "Weekly Overview": {
    banner: (
      <>
        📊 You were <span className="font-semibold">18% more productive</span>{" "}
        this week.
      </>
    ),

    stats: [
      {
        value: "24",
        label: "Tasks Completed",
      },
      {
        value: "32h",
        label: "Focus Hours",
      },
      {
        value: "12",
        label: "Meetings",
      },
      {
        value: "156",
        label: "Emails Handled",
      },
    ],

    recommendations: [
      {
        title: "Fewer meetings on Fridays",
        description: "Could increase focus time by 25%",
      },
      {
        title: "Block focus hours in the morning",
        description: "Your productivity peaks before 12PM",
      },
    ],

    // ✅ Chart
    chartData: [
      { day: "Mon", value: 40 },
      { day: "Tue", value: 60 },
      { day: "Wed", value: 95 },
      { day: "Thu", value: 70 },
      { day: "Fri", value: 85 },
      { day: "Sat", value: 55 },
      { day: "Sun", value: 75 },
    ],
  },

  "Focus Analysis": {
    banner: (
      <>
        🎯 Your focus time improved by{" "}
        <span className="font-semibold">22%</span>.
      </>
    ),

    stats: [
      {
        value: "18h",
        label: "Deep Work",
      },
      {
        value: "9",
        label: "Focus Blocks",
      },
      {
        value: "3",
        label: "Interruptions",
      },
      {
        value: "88%",
        label: "Focus Score",
      },
    ],

    recommendations: [
      {
        title: "Reduce context switching",
        description: "Batch similar tasks together",
      },
      {
        title: "Schedule deep work earlier",
        description: "Morning sessions perform best",
      },
    ],

    // ✅ Different graph
    chartData: [
      { day: "Mon", value: 20 },
      { day: "Tue", value: 45 },
      { day: "Wed", value: 75 },
      { day: "Thu", value: 95 },
      { day: "Fri", value: 70 },
      { day: "Sat", value: 35 },
      { day: "Sun", value: 25 },
    ],
  },

  "Meeting Load": {
    banner: (
      <>
        📅 Meetings consumed <span className="font-semibold">12 hours</span>{" "}
        this week.
      </>
    ),

    stats: [
      {
        value: "14",
        label: "Meetings",
      },
      {
        value: "12h",
        label: "Meeting Time",
      },
      {
        value: "4",
        label: "1:1 Sessions",
      },
      {
        value: "3",
        label: "Strategy Calls",
      },
    ],

    recommendations: [
      {
        title: "Decline low-priority meetings",
        description: "Protect deep work windows",
      },
      {
        title: "Use async updates",
        description: "Reduce recurring sync calls",
      },
    ],

    chartData: [
      { day: "Mon", value: 85 },
      { day: "Tue", value: 75 },
      { day: "Wed", value: 95 },
      { day: "Thu", value: 60 },
      { day: "Fri", value: 55 },
      { day: "Sat", value: 20 },
      { day: "Sun", value: 10 },
    ],
  },

  "Email Activity": {
    banner: (
      <>
        ✉️ You handled <span className="font-semibold">156 emails</span> this
        week.
      </>
    ),

    stats: [
      {
        value: "156",
        label: "Emails",
      },
      {
        value: "3.2h",
        label: "Inbox Time",
      },
      {
        value: "48",
        label: "Important Threads",
      },
      {
        value: "92%",
        label: "Response Rate",
      },
    ],

    recommendations: [
      {
        title: "Batch email sessions",
        description: "Avoid checking inbox continuously",
      },
      {
        title: "Delegate routine replies",
        description: "AI can draft repetitive responses",
      },
    ],

    chartData: [
      { day: "Mon", value: 90 },
      { day: "Tue", value: 80 },
      { day: "Wed", value: 70 },
      { day: "Thu", value: 85 },
      { day: "Fri", value: 65 },
      { day: "Sat", value: 40 },
      { day: "Sun", value: 30 },
    ],
  },
};

export default function InsightsPage() {
  const router = useRouter();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [selectedInsight, setSelectedInsight] =
    useState<InsightType>("Weekly Overview");

  // ✅ Dynamic active content
  const activeInsight = INSIGHT_CONTENT[selectedInsight];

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

          {/* Mobile History */}
          <div className="p-4 space-y-2 text-sm">
            {INSIGHTS.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setSelectedInsight(item);

                  setSidebarOpen(false);
                }}
                className={`w-full text-left p-2 rounded transition ${
                  selectedInsight === item
                    ? "bg-black text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-72 border-r bg-white p-4">
          <div className="font-semibold text-sm mb-4">Insights History</div>

          <div className="space-y-2 text-sm">
            {INSIGHTS.map((item) => (
              <button
                key={item}
                onClick={() => setSelectedInsight(item)}
                className={`w-full text-left p-2 rounded transition ${
                  selectedInsight === item
                    ? "bg-black text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6 space-y-6 sm:space-y-8">
            {/* Banner */}
            <div className="bg-gray-100 rounded-md p-3 text-sm break-words">
              {activeInsight.banner}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {activeInsight.stats.map((stat) => (
                <StatCard
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                />
              ))}
            </div>

            {/* Chart */}
            <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 md:p-6">
              <div className="font-semibold mb-4 sm:mb-6">
                {selectedInsight}
              </div>

              <div className="flex items-end justify-between gap-2 h-40 overflow-x-auto">
                {activeInsight.chartData.map((d, index) => (
                  <div
                    key={d.day}
                    className="flex flex-col items-center gap-2 min-w-[32px]"
                  >
                    <div
                      className="w-6 sm:w-8 bg-gray-300 rounded-md hover:bg-gray-400 transition-all duration-700 ease-out"
                      style={{
                        height: `${d.value}px`,
                        transitionDelay: `${index * 60}ms`,
                      }}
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

              {activeInsight.recommendations.map((recommendation) => (
                <div
                  key={recommendation.title}
                  className="bg-white rounded-lg shadow-sm p-4"
                >
                  <div className="font-medium break-words">
                    {recommendation.title}
                  </div>

                  <div className="text-sm text-gray-500 break-words">
                    {recommendation.description}
                  </div>
                </div>
              ))}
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
