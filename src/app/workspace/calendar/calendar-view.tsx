"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import UIRenderer from "../components/ai/renderer/ui-renderer";
import { UIBlock, CalendarActionBlock } from "../components/ai/schema";
import AIComposer from "../components/ai/ai-composer";
import { mutationRegistry } from "../lib/mutation-registry";
import MonthlyView from "./components/monthly-view";
import WeeklyView from "./components/weekly-view";
import DailyView from "./components/daily-view";
import EventModal from "./components/event-modal";

type ViewMode = "month" | "week" | "day";

export default function CalendarView() {
  const router = useRouter();

  const [viewMode, setViewMode] = useState<ViewMode>("month");

  const [blocks, setBlocks] = useState<UIBlock[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [events, setEvents] = useState([
    {
      id: "1",
      title: "Planning",
      time: "09:00",
      date: "2026-02-03",
    },
    {
      id: "2",
      title: "Review",
      time: "15:00",
      date: "2026-02-24",
    },
  ]);

  const [tasks, setTasks] = useState([
    { id: "t1", title: "Prepare weekly report" },
  ]);

  const [newTask, setNewTask] = useState("");

  function addTask() {
    if (!newTask.trim()) return;

    setTasks((prev) => [...prev, { id: crypto.randomUUID(), title: newTask }]);

    setNewTask("");
  }

  function goToPreviousMonth() {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1),
    );
  }

  function goToNextMonth() {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1),
    );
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
    if (block.type !== "calendar_action") return;

    const action = block.data.action;
    const payload = block.data.payload;

    const handler = mutationRegistry[action];

    if (!handler) {
      console.warn("Unknown action:", action);
      return;
    }

    handler(payload, {
      setEvents,
    });
  }

  function handleDayClick(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    const formatted = `${year}-${month}-${day}`;

    setSelectedDate(date);
    setIsModalOpen(true);
  }

  function handleCreateEvent(title: string, time: string) {
    if (!selectedDate) return;

    const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
    const day = String(selectedDate.getDate()).padStart(2, "0");

    const formatted = `${year}-${month}-${day}`;

    setEvents((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title,
        time,
        date: formatted,
      },
    ]);

    setIsModalOpen(false);
  }

  async function handleSend(message: string) {
    console.log("User input:", message);
  }

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* 🔹 Topbar */}
      <div className="h-14 border-b bg-white flex items-center justify-between px-4">
        <button className="lg:hidden mr-3" onClick={() => setSidebarOpen(true)}>
          ☰
        </button>
        <h1 className="font-semibold text-lg">Calendar</h1>

        <button
          onClick={() => router.push("/workspace")}
          className="text-sm bg-gray-100 px-4 py-2 rounded-md hover:bg-gray-200"
        >
          ← Workspace
        </button>
      </div>

      <div className="flex flex-1 min-h-0">
        {/* 🔹 Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* 🔹 Mobile Sidebar Drawer */}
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
            <span className="font-semibold">Calendar Menu</span>

            <button onClick={() => setSidebarOpen(false)}>✕</button>
          </div>

          <div className="p-4 space-y-2 text-sm">
            <div className="p-2 rounded hover:bg-gray-100 cursor-pointer">
              Optimize Schedule
            </div>

            <div className="p-2 rounded hover:bg-gray-100 cursor-pointer">
              Weekly Planning
            </div>

            <div className="p-2 rounded hover:bg-gray-100 cursor-pointer">
              Review Tasks
            </div>
          </div>
        </div>

        {/* 🔹 Left History Panel */}
        <aside className="hidden xl:block w-72 border-r bg-white p-4">
          <div className="font-semibold text-sm mb-4">Calendar History</div>

          <div className="space-y-2 text-sm">
            <div className="p-2 bg-gray-100 rounded">Optimize Schedule</div>

            <div className="p-2 bg-gray-100 rounded">Weekly Planning</div>

            <div className="p-2 bg-gray-100 rounded">Review Tasks</div>
          </div>
        </aside>

        {/* 🔹 Main Calendar Section */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* 🔹 View Switcher */}
            <div className="flex gap-3">
              {["month", "week", "day"].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode as ViewMode)}
                  className={`px-4 py-2 text-sm rounded-md ${
                    viewMode === mode ? "bg-black text-white" : "bg-gray-100"
                  }`}
                >
                  {mode.toUpperCase()}
                </button>
              ))}
            </div>

            {/* 🔹 Calendar Grid */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              {viewMode === "month" && (
                <MonthlyView
                  events={events}
                  currentDate={currentDate}
                  onPrev={goToPreviousMonth}
                  onNext={goToNextMonth}
                  onDayClick={handleDayClick}
                />
              )}

              {viewMode === "week" && (
                <WeeklyView
                  events={events}
                  currentDate={currentDate}
                  onPrev={goToPreviousWeek}
                  onNext={goToNextWeek}
                  onDayClick={handleDayClick}
                />
              )}

              {viewMode === "day" && (
                <DailyView
                  events={events}
                  currentDate={currentDate}
                  onPrev={goToPreviousDay}
                  onNext={goToNextDay}
                  onDayClick={handleDayClick}
                />
              )}
            </div>

            {/* 🔹 Task Section */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex justify-between mb-4">
                <h2 className="font-semibold">Tasks</h2>
              </div>

              <div className="space-y-2">
                {tasks.map((task) => (
                  <div key={task.id} className="p-3 border rounded-md text-sm">
                    {task.title}
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-2 mt-4">
                <input
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Add new task..."
                  className="flex-1 min-w-0 border px-3 py-2 rounded-md text-sm"
                />
                <button
                  onClick={addTask}
                  className="w-full sm:w-auto sm:mt-0 mt-1 bg-black text-white px-4 py-2 rounded-md text-sm"
                >
                  Add
                </button>
              </div>
            </div>

            {/* 🔹 AI Blocks */}
            {blocks.length > 0 && (
              <UIRenderer blocks={blocks} onMutation={handleMutation} />
            )}
          </div>

          {/* 🔹 Composer */}
          <AIComposer onSend={handleSend} />
        </div>
      </div>
      {isModalOpen && selectedDate && (
        <EventModal
          date={selectedDate}
          onClose={() => setIsModalOpen(false)}
          onCreate={handleCreateEvent}
        />
      )}
    </div>
  );
}
