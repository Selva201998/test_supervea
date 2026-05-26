"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useProductivityStore } from "@/store/productivity-store";

import TaskHistorySidebar from "../components/task/task-history-sidebar";
import AIComposer from "../components/ai/ai-composer";

type TaskForm = {
  title: string;
  priority: "low" | "medium" | "high";
  date: string;
  time: string;
};

const TASK_TEMPLATES: TaskForm[] = [
  {
    title: "Weekly Planning",
    priority: "high",
    date: "",
    time: "",
  },
  {
    title: "Prioritize Tasks",
    priority: "medium",
    date: "",
    time: "",
  },
  {
    title: "Clean Backlog",
    priority: "low",
    date: "",
    time: "",
  },
];

export default function TasksPage() {
  const router = useRouter();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [inputMode, setInputMode] = useState<"default" | "historyPreview">(
    "default",
  );

  const [previousForm, setPreviousForm] = useState<TaskForm | null>(null);

  const [taskForm, setTaskForm] = useState<TaskForm>({
    title: "",
    priority: "medium",
    date: "",
    time: "",
  });

  // ✅ Zustand Store
  const { tasks, addTask, toggleTask, deleteTask } = useProductivityStore();

  const [activeTab, setActiveTab] = useState<
    "today" | "upcoming" | "completed"
  >("today");

  const today = new Date().toISOString().slice(0, 10);

  const filteredTasks = tasks.filter((task) => {
    if (activeTab === "completed") return task.completed;

    if (activeTab === "today")
      return (!task.date || task.date === today) && !task.completed;

    if (activeTab === "upcoming")
      return task.date && task.date > today && !task.completed;

    return true;
  });

  // ✅ Add Task
  function handleAddTask() {
    if (!taskForm.title.trim()) return;

    addTask({
      id: crypto.randomUUID(),
      title: taskForm.title,
      completed: false,
      priority: taskForm.priority,
      date: taskForm.date,
      time: taskForm.time,
    });

    // Reset form
    setTaskForm({
      title: "",
      priority: "medium",
      date: "",
      time: "",
    });
  }

  function openHistoryTemplate(template: TaskForm) {
    setPreviousForm(taskForm);

    setTaskForm(template);

    setInputMode("historyPreview");
  }

  function restorePreviousForm() {
    if (previousForm) setTaskForm(previousForm);

    setInputMode("default");
  }

  async function handleSend(message: string) {
    console.log("AI prompt:", message);
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* HEADER */}
      <div className="h-14 border-b bg-white flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          {/* MOBILE MENU */}
          <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            ☰
          </button>

          <h1 className="font-semibold text-lg">Tasks</h1>
        </div>

        <button
          onClick={() => router.push("/workspace")}
          className="text-sm bg-gray-100 px-4 py-2 rounded-md hover:bg-gray-200"
        >
          ← Workspace
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* MOBILE OVERLAY */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* MOBILE SIDEBAR */}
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
            <span className="font-semibold">Task History</span>

            <button onClick={() => setSidebarOpen(false)}>✕</button>
          </div>

          <TaskHistorySidebar
            templates={TASK_TEMPLATES}
            onSelectTemplate={(template) => {
              openHistoryTemplate(template);

              setSidebarOpen(false);
            }}
          />
        </div>

        {/* DESKTOP SIDEBAR */}
        <div className="hidden lg:block">
          <TaskHistorySidebar
            templates={TASK_TEMPLATES}
            onSelectTemplate={openHistoryTemplate}
          />
        </div>

        {/* MAIN */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* TABS */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              {["today", "upcoming", "completed"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`flex-1 py-2 text-sm rounded-md capitalize ${
                    activeTab === tab ? "bg-black text-white" : "text-gray-600"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* AI Banner */}
            <div className="bg-gray-100 rounded-md p-3 text-sm">
              💡 AI suggests 3 focus tasks today.
            </div>

            {/* INPUT AREA */}
            {inputMode === "default" && (
              <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
                <input
                  value={taskForm.title}
                  onChange={(e) =>
                    setTaskForm({
                      ...taskForm,
                      title: e.target.value,
                    })
                  }
                  placeholder="Task title"
                  className="border px-3 py-2 rounded-md text-sm md:col-span-2"
                />

                <input
                  type="date"
                  value={taskForm.date}
                  onChange={(e) =>
                    setTaskForm({
                      ...taskForm,
                      date: e.target.value,
                    })
                  }
                  className="border px-3 py-2 rounded-md text-sm"
                />

                <input
                  type="time"
                  value={taskForm.time}
                  onChange={(e) =>
                    setTaskForm({
                      ...taskForm,
                      time: e.target.value,
                    })
                  }
                  className="border px-3 py-2 rounded-md text-sm"
                />

                <select
                  value={taskForm.priority}
                  onChange={(e) =>
                    setTaskForm({
                      ...taskForm,
                      priority: e.target.value as any,
                    })
                  }
                  className="border px-3 py-2 rounded-md text-sm"
                >
                  <option value="low">Low</option>

                  <option value="medium">Medium</option>

                  <option value="high">High</option>
                </select>

                <button
                  onClick={handleAddTask}
                  className="bg-black text-white px-4 py-2 rounded-md text-sm"
                >
                  Add
                </button>
              </div>
            )}

            {/* HISTORY PREVIEW */}
            {inputMode === "historyPreview" && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="text-lg font-semibold mb-4">
                  {taskForm.title}
                </div>

                <div className="space-y-2 text-gray-600 text-sm">
                  Priority: <b>{taskForm.priority}</b>
                  <br />
                  Date: {taskForm.date || "Not set"}
                  <br />
                  Time: {taskForm.time || "Not set"}
                </div>

                <button
                  onClick={restorePreviousForm}
                  className="mt-6 px-4 py-2 bg-black text-white rounded"
                >
                  Back to Tasks
                </button>
              </div>
            )}

            {/* TASK TABLE */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="border rounded-md overflow-hidden">
                {/* HEADER */}
                <div className="grid grid-cols-6 text-xs font-semibold text-gray-500 border-b p-3 bg-gray-50">
                  <div />

                  <div>Task</div>

                  <div>Time</div>

                  <div>Date</div>

                  <div>Priority</div>

                  <div />
                </div>

                {/* ROWS */}
                {filteredTasks.map((task) => (
                  <div
                    key={task.id}
                    className="grid grid-cols-6 items-center border-b p-3 text-sm hover:bg-gray-50"
                  >
                    {/* TOGGLE */}
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`w-5 h-5 rounded-full border ${
                        task.completed
                          ? "bg-black border-black"
                          : "border-gray-400"
                      }`}
                    />

                    {/* TITLE */}
                    <div
                      className={
                        task.completed ? "line-through text-gray-400" : ""
                      }
                    >
                      {task.title}
                    </div>

                    {/* TIME */}
                    <div className="text-gray-600">{task.time || "-"}</div>

                    {/* DATE */}
                    <div className="text-gray-600">{task.date || "-"}</div>

                    {/* PRIORITY */}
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

                    {/* DELETE */}
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-xs text-red-500"
                    >
                      Delete
                    </button>
                  </div>
                ))}

                {/* EMPTY */}
                {filteredTasks.length === 0 && (
                  <div className="p-4 text-sm text-gray-400">No tasks.</div>
                )}
              </div>
            </div>

            {/* PROGRESS */}
            <div className="mt-6 bg-gray-100 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-500">Progress Today</div>

              <div className="text-lg font-semibold">
                {tasks.filter((t) => t.completed).length} out of {tasks.length}{" "}
                tasks done
              </div>
            </div>
          </div>

          {/* AI */}
          <AIComposer onSend={handleSend} />
        </div>
      </div>
    </div>
  );
}
