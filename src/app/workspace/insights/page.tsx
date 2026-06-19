"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import AIComposer from "../components/ai/ai-composer";

const INSIGHTS = ["Weekly Overview", "Focus Analysis", "Meeting Load", "Email Activity"] as const;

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
                📊 You were <span className="font-semibold">18% more productive</span> this week.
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
                🎯 Your focus time improved by <span className="font-semibold">22%</span>.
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
                📅 Meetings consumed <span className="font-semibold">12 hours</span> this week.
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
                ✉️ You handled <span className="font-semibold">156 emails</span> this week.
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

    const [selectedInsight, setSelectedInsight] = useState<InsightType>("Weekly Overview");

    // ✅ Dynamic active content
    const activeInsight = INSIGHT_CONTENT[selectedInsight];

    const _weeklyData = [
        { day: "Mon", value: 40 },
        { day: "Tue", value: 60 },
        { day: "Wed", value: 95 },
        { day: "Thu", value: 70 },
        { day: "Fri", value: 85 },
        { day: "Sat", value: 55 },
        { day: "Sun", value: 75 },
    ];

    return (
        <div className="flex h-screen flex-col overflow-hidden bg-gray-50">
            {/* Topbar */}
            <div className="flex h-14 items-center justify-between border-b bg-white px-3 sm:px-4">
                <div className="flex items-center gap-3">
                    {/* Mobile Menu */}
                    <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
                        ☰
                    </button>

                    <h1 className="font-semibold text-base sm:text-lg">Insights</h1>
                </div>

                <button
                    className="whitespace-nowrap rounded-md bg-gray-100 px-3 py-2 text-xs hover:bg-gray-200 sm:px-4 sm:text-sm"
                    onClick={() => router.push("/workspace")}
                >
                    ← Workspace
                </button>
            </div>

            <div className="flex flex-1 overflow-hidden">
                {/* Mobile Overlay */}
                {sidebarOpen && (
                    <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setSidebarOpen(false)} />
                )}

                {/* Mobile Sidebar */}
                <div
                    className={`fixed top-0 left-0 z-50 h-full w-64 transform border-r bg-white transition-transform duration-200 lg:hidden ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}
                >
                    <div className="flex items-center justify-between border-b p-4">
                        <span className="font-semibold">Insights History</span>

                        <button onClick={() => setSidebarOpen(false)}>✕</button>
                    </div>

                    {/* Mobile History */}
                    <div className="space-y-2 p-4 text-sm">
                        {INSIGHTS.map((item) => (
                            <button
                                className={`w-full rounded p-2 text-left transition ${
                                    selectedInsight === item ? "bg-black text-white" : "bg-gray-100 hover:bg-gray-200"
                                }`}
                                key={item}
                                onClick={() => {
                                    setSelectedInsight(item);

                                    setSidebarOpen(false);
                                }}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Desktop Sidebar */}
                <aside className="hidden w-72 border-r bg-white p-4 lg:block">
                    <div className="mb-4 font-semibold text-sm">Insights History</div>

                    <div className="space-y-2 text-sm">
                        {INSIGHTS.map((item) => (
                            <button
                                className={`w-full rounded p-2 text-left transition ${
                                    selectedInsight === item ? "bg-black text-white" : "bg-gray-100 hover:bg-gray-200"
                                }`}
                                key={item}
                                onClick={() => setSelectedInsight(item)}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </aside>

                {/* Main */}
                <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
                    <div className="flex-1 space-y-6 overflow-y-auto p-3 sm:space-y-8 sm:p-4 md:p-6">
                        {/* Banner */}
                        <div className="break-words rounded-md bg-gray-100 p-3 text-sm">{activeInsight.banner}</div>

                        {/* Stats */}
                        <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                            {activeInsight.stats.map((stat) => (
                                <StatCard key={stat.label} label={stat.label} value={stat.value} />
                            ))}
                        </div>

                        {/* Chart */}
                        <div className="rounded-lg bg-white p-3 shadow-sm sm:p-4 md:p-6">
                            <div className="mb-4 font-semibold sm:mb-6">{selectedInsight}</div>

                            <div className="flex h-40 items-end justify-between gap-2 overflow-x-auto">
                                {activeInsight.chartData.map((d, index) => (
                                    <div className="flex min-w-[32px] flex-col items-center gap-2" key={d.day}>
                                        <div
                                            className="w-6 rounded-md bg-gray-300 transition-all duration-700 ease-out hover:bg-gray-400 sm:w-8"
                                            style={{
                                                height: `${d.value}px`,
                                                transitionDelay: `${index * 60}ms`,
                                            }}
                                        />

                                        <div className="text-[10px] text-gray-500 sm:text-xs">{d.day}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recommendations */}
                        <div className="space-y-4">
                            <div className="font-semibold">AI Recommendations</div>

                            {activeInsight.recommendations.map((recommendation) => (
                                <div className="rounded-lg bg-white p-4 shadow-sm" key={recommendation.title}>
                                    <div className="break-words font-medium">{recommendation.title}</div>

                                    <div className="break-words text-gray-500 text-sm">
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
        <div className="min-w-0 rounded-lg bg-white p-3 shadow-sm sm:p-4">
            <div className="font-semibold text-lg sm:text-xl">{value}</div>

            <div className="break-words text-gray-500 text-xs sm:text-sm">{label}</div>
        </div>
    );
}
