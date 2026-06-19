"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useProductivityStore } from "@/store/productivity-store";
import AIComposer from "../components/ai/ai-composer";
import UIRenderer from "../components/ai/renderer/ui-renderer";
import type { UIBlock } from "../components/ai/schema";
import { mutationRegistry } from "../lib/mutation-registry";
import DailyView from "./components/daily-view";
import EventDetailsDialog from "./components/event-details-dialog";
import EventModal from "./components/event-modal";
import MonthlyView from "./components/monthly-view";
import WeeklyView from "./components/weekly-view";

type ViewMode = "month" | "week" | "day";

export default function CalendarView() {
    const router = useRouter();

    const [viewMode, setViewMode] = useState<ViewMode>("month");

    const [blocks, _setBlocks] = useState<UIBlock[]>([]);
    const [_loading, _setLoading] = useState(false);
    const [currentDate, setCurrentDate] = useState(new Date());

    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<any | null>(null);

    const [isEventDialogOpen, setIsEventDialogOpen] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const { events, tasks, addEvent, addTask, toggleTask, updateEvent } = useProductivityStore();

    const recentEvents = [...events]
        .sort((a, b) => {
            const aDate = new Date(`${a.date}T${a.time}`).getTime();

            const bDate = new Date(`${b.date}T${b.time}`).getTime();

            return bDate - aDate;
        })
        .slice(0, 8);

    const [newTask, setNewTask] = useState("");

    function handleAddTask() {
        if (!newTask.trim()) {
            return;
        }

        addTask({
            id: crypto.randomUUID(),
            title: newTask,
            completed: false,
        });

        setNewTask("");
    }

    function goToPreviousMonth() {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    }

    function goToNextMonth() {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    }

    function goToPreviousWeek() {
        setCurrentDate((prev) => {
            const newDate = new Date(prev);
            newDate.setDate(prev.getDate() - 7);
            return newDate;
        });
    }

    function goToNextWeek() {
        setCurrentDate((prev) => {
            const newDate = new Date(prev);
            newDate.setDate(prev.getDate() + 7);
            return newDate;
        });
    }

    function goToPreviousDay() {
        setCurrentDate((prev) => {
            const newDate = new Date(prev);
            newDate.setDate(prev.getDate() - 1);
            return newDate;
        });
    }

    function goToNextDay() {
        setCurrentDate((prev) => {
            const newDate = new Date(prev);
            newDate.setDate(prev.getDate() + 1);
            return newDate;
        });
    }

    function handleMutation(block: UIBlock) {
        if (block.type !== "calendar_action") {
            return;
        }

        const action = block.data.action;
        const payload = block.data.payload;

        const handler = mutationRegistry[action];

        if (!handler) {
            console.warn("Unknown action:", action);
            return;
        }

        handler(payload, {
            addEvent,
            addTask,
            toggleTask,
            updateEvent,
        });
    }

    function handleDayClick(date: Date) {
        setSelectedDate(date);
        setIsModalOpen(true);
    }

    function handleCreateEvent(title: string, time: string) {
        if (!selectedDate) {
            return;
        }

        const year = selectedDate.getFullYear();

        const month = String(selectedDate.getMonth() + 1).padStart(2, "0");

        const day = String(selectedDate.getDate()).padStart(2, "0");

        const formatted = `${year}-${month}-${day}`;

        addEvent({
            id: crypto.randomUUID(),
            title,
            time,
            date: formatted,
        });

        setIsModalOpen(false);
    }

    async function handleSend(message: string) {
        console.log("User input:", message);
    }

    return (
        <div className="flex h-full flex-col bg-gray-50">
            {/* 🔹 Topbar */}
            <div className="flex h-14 items-center justify-between border-b bg-white px-4">
                <button className="mr-3 lg:hidden" onClick={() => setSidebarOpen(true)}>
                    ☰
                </button>
                <h1 className="font-semibold text-lg">Calendar</h1>

                <button
                    className="rounded-md bg-gray-100 px-4 py-2 text-sm hover:bg-gray-200"
                    onClick={() => router.push("/workspace")}
                >
                    ← Workspace
                </button>
            </div>

            <div className="flex min-h-0 flex-1">
                {/* 🔹 Mobile Sidebar Overlay */}
                {sidebarOpen && (
                    <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setSidebarOpen(false)} />
                )}

                {/* 🔹 Mobile Sidebar Drawer */}
                <div
                    className={`fixed top-0 left-0 z-50 h-full w-64 transform border-r bg-white transition-transform duration-200 lg:hidden ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}
                >
                    <div className="flex items-center justify-between border-b p-4">
                        <span className="font-semibold">Calendar Menu</span>

                        <button onClick={() => setSidebarOpen(false)}>✕</button>
                    </div>

                    <div className="space-y-2 p-4 text-sm">
                        {recentEvents.length > 0 ? (
                            recentEvents.map((event) => (
                                <button
                                    className="w-full rounded bg-gray-100 p-3 text-left transition hover:bg-gray-200"
                                    key={event.id}
                                    onClick={() => {
                                        setSelectedEvent(event);
                                        setIsEventDialogOpen(true);

                                        setSidebarOpen(false);
                                    }}
                                >
                                    <div className="truncate font-medium">{event.title}</div>

                                    <div className="mt-1 text-gray-500 text-xs">
                                        {event.date} • {event.time}
                                    </div>
                                </button>
                            ))
                        ) : (
                            <div className="text-gray-400 text-sm">No recent events</div>
                        )}
                    </div>
                </div>

                {/* 🔹 Left History Panel */}
                <aside className="hidden w-72 border-r bg-white p-4 xl:block">
                    <div className="mb-4 font-semibold text-sm">Calendar History</div>

                    <div className="space-y-2 text-sm">
                        {recentEvents.length > 0 ? (
                            recentEvents.map((event) => (
                                <button
                                    className="w-full rounded bg-gray-100 p-3 text-left transition hover:bg-gray-200"
                                    key={event.id}
                                    onClick={() => {
                                        setSelectedEvent(event);
                                        setIsEventDialogOpen(true);
                                    }}
                                >
                                    <div className="truncate font-medium">{event.title}</div>

                                    <div className="mt-1 text-gray-500 text-xs">
                                        {event.date} • {event.time}
                                    </div>
                                </button>
                            ))
                        ) : (
                            <div className="text-gray-400 text-sm">No recent events</div>
                        )}
                    </div>
                </aside>

                {/* 🔹 Main Calendar Section */}
                <div className="flex flex-1 flex-col overflow-hidden">
                    <div className="flex-1 space-y-8 overflow-y-auto p-6">
                        {/* 🔹 View Switcher */}
                        <div className="flex gap-3">
                            {["month", "week", "day"].map((mode) => (
                                <button
                                    className={`rounded-md px-4 py-2 text-sm ${
                                        viewMode === mode ? "bg-black text-white" : "bg-gray-100"
                                    }`}
                                    key={mode}
                                    onClick={() => setViewMode(mode as ViewMode)}
                                >
                                    {mode.toUpperCase()}
                                </button>
                            ))}
                        </div>

                        {/* 🔹 Calendar Grid */}
                        <div className="rounded-lg bg-white p-6 shadow-sm">
                            {viewMode === "month" && (
                                <MonthlyView
                                    currentDate={currentDate}
                                    events={events}
                                    onDayClick={handleDayClick}
                                    onEventClick={(event) => {
                                        setSelectedEvent(event);
                                        setIsEventDialogOpen(true);
                                    }}
                                    onNext={goToNextMonth}
                                    onPrev={goToPreviousMonth}
                                />
                            )}

                            {viewMode === "week" && (
                                <WeeklyView
                                    currentDate={currentDate}
                                    events={events}
                                    onDayClick={handleDayClick}
                                    onEventClick={(event) => {
                                        setSelectedEvent(event);
                                        setIsEventDialogOpen(true);
                                    }}
                                    onNext={goToNextWeek}
                                    onPrev={goToPreviousWeek}
                                />
                            )}

                            {viewMode === "day" && (
                                <DailyView
                                    currentDate={currentDate}
                                    events={events}
                                    onDayClick={handleDayClick}
                                    onEventClick={(event) => {
                                        setSelectedEvent(event);
                                        setIsEventDialogOpen(true);
                                    }}
                                    onNext={goToNextDay}
                                    onPrev={goToPreviousDay}
                                />
                            )}
                        </div>

                        {/* 🔹 Task Section */}
                        <div className="rounded-lg bg-white p-6 shadow-sm">
                            <div className="mb-4 flex justify-between">
                                <h2 className="font-semibold">Tasks</h2>
                            </div>

                            <div className="space-y-2">
                                {tasks.map((task) => (
                                    <div className="rounded-md border p-3 text-sm" key={task.id}>
                                        {task.title}
                                    </div>
                                ))}
                            </div>

                            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                                <input
                                    className="min-w-0 flex-1 rounded-md border px-3 py-2 text-sm"
                                    onChange={(e) => setNewTask(e.target.value)}
                                    placeholder="Add new task..."
                                    value={newTask}
                                />
                                <button
                                    className="mt-1 w-full rounded-md bg-black px-4 py-2 text-sm text-white sm:mt-0 sm:w-auto"
                                    onClick={handleAddTask}
                                >
                                    Add
                                </button>
                            </div>
                        </div>

                        {/* 🔹 AI Blocks */}
                        {blocks.length > 0 && <UIRenderer blocks={blocks} onMutation={handleMutation} />}
                    </div>

                    {/* 🔹 Composer */}
                    <AIComposer onSend={handleSend} />
                </div>
            </div>
            {isModalOpen && selectedDate && (
                <EventModal date={selectedDate} onClose={() => setIsModalOpen(false)} onCreate={handleCreateEvent} />
            )}
            <EventDetailsDialog
                event={selectedEvent}
                onClose={() => setIsEventDialogOpen(false)}
                open={isEventDialogOpen}
            />
        </div>
    );
}
