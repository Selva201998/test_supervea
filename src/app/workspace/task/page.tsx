"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import TaskHistorySidebar from "../components/task/task-history-sidebar";

type Task = {
  id: string;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  date?: string;
  time?: string;
};

type TaskForm = {
  title: string;
  priority: "low" | "medium" | "high";
  date: string;
  time: string;
};

const TASK_TEMPLATES: TaskForm[] = [
  { title: "Weekly Planning", priority: "high", date: "", time: "" },
  { title: "Prioritize Tasks", priority: "medium", date: "", time: "" },
  { title: "Clean Backlog", priority: "low", date: "", time: "" },
];

export default function TasksPage() {
  const router = useRouter();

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

  const [tasks, setTasks] = useState<Task[]>([]);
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

  function addTask() {
    if (!taskForm.title.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title: taskForm.title,
        completed: false,
        priority: taskForm.priority,
        date: taskForm.date,
        time: taskForm.time,
      },
    ]);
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

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* HEADER */}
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
        {/* SIDEBAR */}
        <TaskHistorySidebar
          templates={TASK_TEMPLATES}
          onSelectTemplate={openHistoryTemplate}
        />

        {/* MAIN WORKSPACE */}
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

          {/* INPUT AREA SWITCH ONLY */}
          {inputMode === "default" && (
            <div className="grid grid-cols-5 gap-2">
              <input
                value={taskForm.title}
                onChange={(e) =>
                  setTaskForm({
                    ...taskForm,
                    title: e.target.value,
                  })
                }
                placeholder="Task title"
                className="border px-3 py-2 rounded-md text-sm col-span-2"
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
                onClick={addTask}
                className="w-40 bg-black text-white mt-4 px-2 py-2 rounded-md text-sm"
              >
                Add
              </button>
            </div>
          )}

          {inputMode === "historyPreview" && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="text-lg font-semibold mb-4">{taskForm.title}</div>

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

          {/* TASK TABLE ALWAYS VISIBLE */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            {/* TASK TABLE */}
            <div className="border rounded-md overflow-hidden">
              {/* HEADER */}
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
                  {/* COMPLETE TOGGLE */}
                  <button
                    onClick={() =>
                      setTasks((prev) =>
                        prev.map((t) =>
                          t.id === task.id
                            ? { ...t, completed: !t.completed }
                            : t,
                        ),
                      )
                    }
                    className={`w-5 h-5 rounded-full border ${
                      task.completed
                        ? "bg-black border-black"
                        : "border-gray-400"
                    }`}
                  />

                  {/* TASK TITLE */}
                  <div
                    className={`${
                      task.completed ? "line-through text-gray-400" : ""
                    }`}
                  >
                    {task.title}
                  </div>

                  {/* TIME */}
                  <div className="text-gray-600">
                    {task.time
                      ? new Date(`1970-01-01T${task.time}`).toLocaleTimeString(
                          [],
                          {
                            hour: "numeric",
                            minute: "2-digit",
                          },
                        )
                      : "-"}
                  </div>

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
                    onClick={() =>
                      setTasks((prev) => prev.filter((t) => t.id !== task.id))
                    }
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
          </div>

          {/* PROGRESS ALWAYS VISIBLE */}
          <div className="mt-6 bg-gray-100 rounded-lg p-4 text-center">
            <div className="text-sm text-gray-500">Progress Today</div>

            <div className="text-lg font-semibold">
              {tasks.filter((t) => t.completed).length} out of {tasks.length}{" "}
              tasks done
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
