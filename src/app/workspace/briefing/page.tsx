"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import AIComposer from "../components/ai/ai-composer";

export default function BriefingPage() {
    const router = useRouter();

    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen flex-col overflow-hidden bg-gray-50">
            {/* Topbar */}
            <div className="flex h-14 items-center justify-between border-b bg-white px-3 sm:px-4">
                <div className="flex items-center gap-3">
                    {/* Mobile Menu */}
                    <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
                        ☰
                    </button>

                    <h1 className="font-semibold text-base sm:text-lg">Daily Briefing</h1>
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
                        <span className="font-semibold">Briefing History</span>

                        <button onClick={() => setSidebarOpen(false)}>✕</button>
                    </div>

                    <div className="space-y-2 p-4 text-sm">
                        <div className="rounded bg-gray-100 p-2">Today</div>
                        <div className="rounded bg-gray-100 p-2">Yesterday</div>
                        <div className="rounded bg-gray-100 p-2">Last Week</div>
                    </div>
                </div>

                {/* Desktop Sidebar */}
                <aside className="hidden w-72 border-r bg-white p-4 lg:block">
                    <div className="mb-4 font-semibold text-sm">Briefing History</div>

                    <div className="space-y-2 text-sm">
                        <div className="rounded bg-gray-100 p-2">Today</div>
                        <div className="rounded bg-gray-100 p-2">Yesterday</div>
                        <div className="rounded bg-gray-100 p-2">Last Week</div>
                    </div>
                </aside>

                {/* Main */}
                <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
                    <div className="flex-1 space-y-6 overflow-y-auto p-3 sm:p-4 md:p-6">
                        {/* Header */}
                        <div className="px-2 text-center">
                            <h2 className="break-words font-semibold text-lg sm:text-xl">Supervea Daily Briefing</h2>

                            <p className="mt-1 break-words text-gray-500 text-xs sm:text-sm">
                                Tuesday, 14 May • Prepared for: Alex Morgan • 8:00 AM
                            </p>
                        </div>

                        {/* Executive Snapshot */}
                        <div className="overflow-hidden rounded-lg border bg-white">
                            <div className="bg-gray-800 px-4 py-2 font-semibold text-sm text-white">
                                Executive Snapshot
                            </div>

                            <div className="space-y-3 break-words p-4 text-gray-700 text-sm">
                                <p>
                                    Today is an execution and decision-focused day. Finalizing Q3 budget assumptions and
                                    locking Product sprint scope will reduce delivery and{" "}
                                    <span className="italic">financial risk</span>.
                                </p>

                                <p>
                                    <strong>Sales follow-through</strong> presents near-term upside.
                                </p>
                            </div>
                        </div>

                        {/* Workstreams */}
                        <SectionTitle title="Top High-Impact Workstreams" />

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                            <WorkstreamCard
                                button="Approve Assumptions"
                                progress={78}
                                team="Finance"
                                title="Q3 Budget Planning & Forecast"
                            />

                            <WorkstreamCard
                                button="Go: Feature B"
                                progress={62}
                                team="Product & Engineering"
                                title="Product Strategy & Sprint Scope"
                            />

                            <WorkstreamCard
                                button="Delegate to Supervea"
                                highlight
                                progress={45}
                                team="Sales"
                                title="Enterprise Client Proposal"
                            />
                        </div>

                        {/* Key Actions */}
                        <SectionTitle title="Key Actions & Delegation" />

                        <div className="space-y-2 break-words rounded-lg border bg-white p-4 text-sm">
                            <div>✔ Finance approval → Delegate to Supervea</div>
                            <div>✔ Enterprise follow-up → Delegate</div>
                            <div>✔ Product scope decision → Input needed</div>
                        </div>

                        {/* Meetings */}
                        <SectionTitle title="Meetings Today" />

                        <div className="space-y-3 break-words rounded-lg border bg-white p-4 text-sm">
                            <div>
                                <span className="font-semibold">10:30 AM</span> — Weekly Ops Check-In
                            </div>

                            <div>
                                <span className="font-semibold">2:00 PM</span> — Product Strategy Sync
                            </div>
                        </div>

                        {/* Risks */}
                        <SectionTitle title="Risks & Watchpoints" />

                        <div className="space-y-1 break-words rounded-lg border bg-white p-4 text-sm">
                            <div>• Finance approvals pending</div>
                            <div>• Client feedback outstanding</div>
                            <div>• Engineering constraints</div>
                        </div>

                        {/* KPI */}
                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                            <div className="break-words rounded-lg border bg-white p-4 text-sm">
                                <div className="mb-2 font-semibold">KPI & Goal Pulse</div>

                                <div>
                                    Q3 Readiness: <span className="text-green-600">On Track</span>
                                </div>

                                <div>
                                    Product Health: <span className="text-yellow-600">At Risk</span>
                                </div>

                                <div>
                                    Revenue Pipeline: <span className="text-orange-600">Needs Attention</span>
                                </div>
                            </div>

                            <div className="break-words rounded-lg border bg-white p-4 text-sm">
                                <div className="mb-2 font-semibold">Supervea Recommendations</div>

                                <div>✔ Block 1st hour for budget review</div>
                                <div>✔ Delegate emails</div>
                                <div>✔ Finalize sprint scope</div>
                            </div>

                            <div className="rounded-lg border bg-white p-4 text-sm" />
                        </div>

                        {/* Footer */}
                        <div className="break-words rounded-lg border bg-blue-50 p-4 text-sm">
                            <strong>Momentum Close:</strong> Lock assumptions & decisions to ensure performance.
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
    return <div className="break-words font-semibold text-gray-700">{title}</div>;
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
        <div className="min-w-0 space-y-3 rounded-lg border bg-white p-4">
            <div className="break-words font-semibold text-sm">{title}</div>

            <div className="break-words text-gray-500 text-xs">{team}</div>

            <div>
                <div className="mb-1 text-xs">Progress: {progress}%</div>

                <div className="h-2 w-full rounded bg-gray-200">
                    <div className="h-2 rounded bg-green-500" style={{ width: `${progress}%` }} />
                </div>
            </div>

            <button
                className={`w-full break-words rounded py-2 text-xs ${
                    highlight ? "bg-yellow-400 text-black" : "bg-gray-100 hover:bg-gray-200"
                }`}
            >
                {button}
            </button>
        </div>
    );
}
