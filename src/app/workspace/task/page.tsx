"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import UIRenderer from "../components/ai/renderer/ui-renderer";
import { UIBlock } from "../components/ai/schema";
import AIComposer from "../components/ai/ai-composer";
import { mutationRegistry } from "../lib/mutation-registry";

type Task = {
  id: string;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  date?: string;
  time?: string;
};

export default function TasksPage() {
  const router = useRouter();

  const [blocks, setBlocks] = useState<UIBlock[]>([]);

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      title: "Prepare weekly report",
      completed: false,
      priority: "medium",
      date: "2026-03-02",
      time: "10:00",
    },
  ]);

  const [activeTab, setActiveTab] = useState<
    "today" | "upcoming" | "completed"
  >("today");

  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const today = new Date().toISOString().slice(0, 10);

  const filteredTasks = tasks.filter((task) => {
    if (activeTab === "completed") return task.completed;
    if (activeTab === "today")
      return (!task.date || task.date === today) && !task.completed;
    if (activeTab === "upcoming")
      return task.date && task.date > today && !task.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  function addTask() {
    if (!newTask.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title: newTask,
        completed: false,
        priority,
        date,
        time,
      },
    ]);

    setNewTask("");
    setDate("");
    setTime("");
    setPriority("medium");
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function handleMutation(block: UIBlock) {
    if (block.type !== "task_action") return;

    const action = block.data.action;
    const payload = block.data.payload;

    const handler = mutationRegistry[action];

    if (!handler) return;

    handler(payload, { setTasks });
  }

  async function handleSend(message: string) {
    const res = await fetch("/api/ai/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();

    if (data?.block) {
      setBlocks((prev) => [...prev, data.block]);
    }
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Topbar */}
      <div className="h-14 border-b bg-white flex items-center justify-between px-6">
        <h1 className="font-semibold text-lg">Tasks</h1>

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
          <div className="font-semibold text-sm mb-4">Task History</div>

          <div className="space-y-2 text-sm">
            <div className="p-2 bg-gray-100 rounded">Weekly Planning</div>
            <div className="p-2 bg-gray-100 rounded">Prioritize Tasks</div>
            <div className="p-2 bg-gray-100 rounded">Clean Backlog</div>
          </div>
        </aside>

        {/* Main Section */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              {/* Tabs */}
              <div className="flex bg-gray-100 rounded-lg p-1 mb-4">
                {["today", "upcoming", "completed"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`flex-1 py-2 text-sm rounded-md capitalize ${
                      activeTab === tab
                        ? "bg-black text-white"
                        : "text-gray-600"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* AI Banner */}
              <div className="bg-gray-100 rounded-md p-3 text-sm mb-6">
                💡 AI suggests 3 focus tasks today.
              </div>

              {/* Add Task */}
              <div className="grid grid-cols-5 gap-2 mb-6">
                <input
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Task title"
                  className="border px-3 py-2 rounded-md text-sm col-span-2"
                />

                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="border px-3 py-2 rounded-md text-sm"
                />

                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="border px-3 py-2 rounded-md text-sm"
                />

                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="border px-3 py-2 rounded-md text-sm"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>

                <button
                  onClick={addTask}
                  className="w-40 bg-black text-white mt-4 px-2 py-2 rounded-md text-sm"
                >
                  Add
                </button>
              </div>

              {/* Task Table */}
              <div className="border rounded-md overflow-hidden">
                <div className="grid grid-cols-6 text-xs font-semibold text-gray-500 border-b p-3 bg-gray-50">
                  <div></div>
                  <div>Task</div>
                  <div>Time</div>
                  <div>Date</div>
                  <div>Priority</div>
                  <div></div>
                </div>

                {filteredTasks.map((task) => (
                  <div
                    key={task.id}
                    className="grid grid-cols-6 items-center border-b p-3 text-sm hover:bg-gray-50"
                  >
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`w-5 h-5 rounded-full border ${
                        task.completed
                          ? "bg-black border-black"
                          : "border-gray-400"
                      }`}
                    />

                    <div
                      className={`${
                        task.completed ? "line-through text-gray-400" : ""
                      }`}
                    >
                      {task.title}
                    </div>

                    <div className="text-gray-600">
                      {task.time
                        ? new Date(
                            `1970-01-01T${task.time}`,
                          ).toLocaleTimeString([], {
                            hour: "numeric",
                            minute: "2-digit",
                          })
                        : "-"}
                    </div>

                    <div className="text-gray-600">{task.date || "-"}</div>

                    <div>
                      <span
                        className={`px-2 py-1 text-xs rounded ${
                          task.priority === "high"
                            ? "bg-red-100 text-red-600"
                            : task.priority === "medium"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-green-100 text-green-600"
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>

                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-xs text-red-500"
                    >
                      Delete
                    </button>
                  </div>
                ))}

                {filteredTasks.length === 0 && (
                  <div className="p-4 text-sm text-gray-400">No tasks.</div>
                )}
              </div>

              {/* Progress */}
              <div className="mt-6 bg-gray-100 rounded-lg p-4 text-center">
                <div className="text-sm text-gray-500">Progress Today</div>
                <div className="text-lg font-semibold">
                  {completedCount} out of {tasks.length} tasks done
                </div>
              </div>
            </div>

            {/* AI Blocks */}
            {blocks.length > 0 && (
              <UIRenderer blocks={blocks} onMutation={handleMutation} />
            )}
          </div>

          {/* AI Composer */}
          <AIComposer onSend={handleSend} />
        </div>
      </div>
    </div>
  );
}
