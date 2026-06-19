"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useProductivityStore } from "@/store/productivity-store";
import AIComposer from "../components/ai/ai-composer";
import TaskHistorySidebar from "../components/task/task-history-sidebar";

interface TaskForm {
    date: string;
    priority: "low" | "medium" | "high";
    time: string;
    title: string;
}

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

    const [inputMode, setInputMode] = useState<"default" | "historyPreview">("default");

    const [previousForm, setPreviousForm] = useState<TaskForm | null>(null);

    const [taskForm, setTaskForm] = useState<TaskForm>({
        title: "",
        priority: "medium",
        date: "",
        time: "",
    });

    // ✅ Zustand Store
    const { tasks, addTask, toggleTask, deleteTask } = useProductivityStore();

    const [activeTab, setActiveTab] = useState<"today" | "upcoming" | "completed">("today");

    const today = new Date().toISOString().slice(0, 10);

    const filteredTasks = tasks.filter((task) => {
        if (activeTab === "completed") {
            return task.completed;
        }

        if (activeTab === "today") {
            return (!task.date || task.date === today) && !task.completed;
        }

        if (activeTab === "upcoming") {
            return task.date && task.date > today && !task.completed;
        }

        return true;
    });

    // ✅ Add Task
    function handleAddTask() {
        if (!taskForm.title.trim()) {
            return;
        }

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
        if (previousForm) {
            setTaskForm(previousForm);
        }

        setInputMode("default");
    }

    async function handleSend(message: string) {
        console.log("AI prompt:", message);
    }

    return (
        <div className="flex h-screen flex-col bg-gray-50">
            {/* HEADER */}
            <div className="flex h-14 items-center justify-between border-b bg-white px-6">
                <div className="flex items-center gap-3">
                    {/* MOBILE MENU */}
                    <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
                        ☰
                    </button>

                    <h1 className="font-semibold text-lg">Tasks</h1>
                </div>

                <button
                    className="rounded-md bg-gray-100 px-4 py-2 text-sm hover:bg-gray-200"
                    onClick={() => router.push("/workspace")}
                >
                    ← Workspace
                </button>
            </div>

            <div className="flex flex-1 overflow-hidden">
                {/* MOBILE OVERLAY */}
                {sidebarOpen && (
                    <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setSidebarOpen(false)} />
                )}

                {/* MOBILE SIDEBAR */}
                <div
                    className={`fixed top-0 left-0 z-50 h-full w-64 transform border-r bg-white transition-transform duration-200 lg:hidden ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}
                >
                    <div className="flex items-center justify-between border-b p-4">
                        <span className="font-semibold">Task History</span>

                        <button onClick={() => setSidebarOpen(false)}>✕</button>
                    </div>

                    <TaskHistorySidebar
                        onSelectTemplate={(template) => {
                            openHistoryTemplate(template);

                            setSidebarOpen(false);
                        }}
                        templates={TASK_TEMPLATES}
                    />
                </div>

                {/* DESKTOP SIDEBAR */}
                <div className="hidden lg:block">
                    <TaskHistorySidebar onSelectTemplate={openHistoryTemplate} templates={TASK_TEMPLATES} />
                </div>

                {/* MAIN */}
                <div className="flex flex-1 flex-col overflow-hidden">
                    <div className="flex-1 space-y-6 overflow-y-auto p-6">
                        {/* TABS */}
                        <div className="flex rounded-lg bg-gray-100 p-1">
                            {["today", "upcoming", "completed"].map((tab) => (
                                <button
                                    className={`flex-1 rounded-md py-2 text-sm capitalize ${
                                        activeTab === tab ? "bg-black text-white" : "text-gray-600"
                                    }`}
                                    key={tab}
                                    onClick={() => setActiveTab(tab as any)}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {/* AI Banner */}
                        <div className="rounded-md bg-gray-100 p-3 text-sm">💡 AI suggests 3 focus tasks today.</div>

                        {/* INPUT AREA */}
                        {inputMode === "default" && (
                            <div className="grid grid-cols-1 gap-2 md:grid-cols-5">
                                <input
                                    className="rounded-md border px-3 py-2 text-sm md:col-span-2"
                                    onChange={(e) =>
                                        setTaskForm({
                                            ...taskForm,
                                            title: e.target.value,
                                        })
                                    }
                                    placeholder="Task title"
                                    value={taskForm.title}
                                />

                                <input
                                    className="rounded-md border px-3 py-2 text-sm"
                                    onChange={(e) =>
                                        setTaskForm({
                                            ...taskForm,
                                            date: e.target.value,
                                        })
                                    }
                                    type="date"
                                    value={taskForm.date}
                                />

                                <input
                                    className="rounded-md border px-3 py-2 text-sm"
                                    onChange={(e) =>
                                        setTaskForm({
                                            ...taskForm,
                                            time: e.target.value,
                                        })
                                    }
                                    type="time"
                                    value={taskForm.time}
                                />

                                <select
                                    className="rounded-md border px-3 py-2 text-sm"
                                    onChange={(e) =>
                                        setTaskForm({
                                            ...taskForm,
                                            priority: e.target.value as any,
                                        })
                                    }
                                    value={taskForm.priority}
                                >
                                    <option value="low">Low</option>

                                    <option value="medium">Medium</option>

                                    <option value="high">High</option>
                                </select>

                                <button
                                    className="rounded-md bg-black px-4 py-2 text-sm text-white"
                                    onClick={handleAddTask}
                                >
                                    Add
                                </button>
                            </div>
                        )}

                        {/* HISTORY PREVIEW */}
                        {inputMode === "historyPreview" && (
                            <div className="rounded-lg bg-white p-6 shadow-sm">
                                <div className="mb-4 font-semibold text-lg">{taskForm.title}</div>

                                <div className="space-y-2 text-gray-600 text-sm">
                                    Priority: <b>{taskForm.priority}</b>
                                    <br />
                                    Date: {taskForm.date || "Not set"}
                                    <br />
                                    Time: {taskForm.time || "Not set"}
                                </div>

                                <button
                                    className="mt-6 rounded bg-black px-4 py-2 text-white"
                                    onClick={restorePreviousForm}
                                >
                                    Back to Tasks
                                </button>
                            </div>
                        )}

                        {/* TASK TABLE */}
                        <div className="rounded-lg bg-white p-6 shadow-sm">
                            <div className="overflow-hidden rounded-md border">
                                {/* HEADER */}
                                <div className="grid grid-cols-6 border-b bg-gray-50 p-3 font-semibold text-gray-500 text-xs">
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
                                        className="grid grid-cols-6 items-center border-b p-3 text-sm hover:bg-gray-50"
                                        key={task.id}
                                    >
                                        {/* TOGGLE */}
                                        <button
                                            className={`h-5 w-5 rounded-full border ${
                                                task.completed ? "border-black bg-black" : "border-gray-400"
                                            }`}
                                            onClick={() => toggleTask(task.id)}
                                        />

                                        {/* TITLE */}
                                        <div className={task.completed ? "text-gray-400 line-through" : ""}>
                                            {task.title}
                                        </div>

                                        {/* TIME */}
                                        <div className="text-gray-600">{task.time || "-"}</div>

                                        {/* DATE */}
                                        <div className="text-gray-600">{task.date || "-"}</div>

                                        {/* PRIORITY */}
                                        <div>
                                            <span
                                                className={`rounded px-2 py-1 text-xs ${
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
                                        <button className="text-red-500 text-xs" onClick={() => deleteTask(task.id)}>
                                            Delete
                                        </button>
                                    </div>
                                ))}

                                {/* EMPTY */}
                                {filteredTasks.length === 0 && (
                                    <div className="p-4 text-gray-400 text-sm">No tasks.</div>
                                )}
                            </div>
                        </div>

                        {/* PROGRESS */}
                        <div className="mt-6 rounded-lg bg-gray-100 p-4 text-center">
                            <div className="text-gray-500 text-sm">Progress Today</div>

                            <div className="font-semibold text-lg">
                                {tasks.filter((t) => t.completed).length} out of {tasks.length} tasks done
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
