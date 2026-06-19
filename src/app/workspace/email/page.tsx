"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AIComposer from "../components/ai/ai-composer";
import EmailComposeCard from "../components/email/email-compose-card";
import HistorySidebar from "../components/email/history-sidebar";

type ResponseTimeline = "immediate" | "same_day" | "three_days" | "one_week";

interface ComposeData {
    attachments?: File[];

    attendees?: string;
    availabilityStatus?: string;
    bcc?: string;
    cc?: string;

    departments?: string;

    meetingRoom?: string;
    message: string;
    requiredAttendees?: string;

    resources?: string[];
    roomCapacity?: string;
    subject: string;
    timeline: ResponseTimeline;
    to: string;
}

type Draft = ComposeData & {
    id: string;
    createdAt: number;
    type: "draft" | "history";
};

export default function EmailPage() {
    const router = useRouter();

    const [composeData, setComposeData] = useState<ComposeData>({
        to: "",
        cc: "",
        bcc: "",
        subject: "",
        message: "",
        attachments: [],
        timeline: "same_day",
    });

    const [history, setHistory] = useState<Draft[]>([]);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    /* =========================
     LOCK BODY SCROLL (MOBILE)
  ========================= */
    useEffect(() => {
        document.body.style.overflow = sidebarOpen ? "hidden" : "";
    }, [sidebarOpen]);

    /* =========================
     AUTO SAVE DRAFT (NO DUPLICATES)
  ========================= */
    useEffect(() => {
        if (!(composeData.message || composeData.subject)) {
            return;
        }

        const timeout = setTimeout(() => {
            saveDraft("draft");
        }, 1500);

        return () => clearTimeout(timeout);
    }, [composeData.message, composeData.subject, saveDraft]);

    /* =========================
     LOAD HISTORY
  ========================= */
    useEffect(() => {
        try {
            const stored = localStorage.getItem("emailHistory");
            if (stored) {
                setHistory(JSON.parse(stored));
            }
        } catch {
            setHistory([]);
        }
    }, []);

    /* =========================
     SAVE DRAFT (NO DUPLICATES)
  ========================= */
    function saveDraft(type: "draft" | "history" = "draft") {
        if (!(composeData.message || composeData.subject)) {
            return;
        }

        setHistory((prev) => {
            const last = prev[0];

            if (
                last &&
                last.type === "draft" &&
                last.message === composeData.message &&
                last.subject === composeData.subject
            ) {
                return prev;
            }

            const newDraft: Draft = {
                ...composeData,
                id: crypto.randomUUID(),
                createdAt: Date.now(),
                type,
            };

            const updated = [newDraft, ...prev].slice(0, 20);

            localStorage.setItem("emailHistory", JSON.stringify(updated));

            return updated;
        });
    }

    /* =========================
     DELETE DRAFT
  ========================= */
    function deleteDraft(id: string) {
        setHistory((prev) => {
            const updated = prev.filter((item) => item.id !== id);
            localStorage.setItem("emailHistory", JSON.stringify(updated));
            return updated;
        });
    }

    /* =========================
     AI GENERATE
  ========================= */
    async function handleSend(prompt: string) {
        try {
            const res = await fetch("/api/ai/email", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: prompt }),
            });

            const data = await res.json();

            if (data?.block?.type === "email") {
                const email = data.block.data;

                const updated = {
                    ...composeData,
                    to: email.to || "",
                    cc: email.cc || "",
                    bcc: email.bcc || "",
                    subject: email.subject || "",
                    message: email.body || "",
                };

                setComposeData(updated);
                saveDraft();
            }
        } catch (error) {
            console.error(error);
        }
    }

    /* =========================
     SEND EMAIL
  ========================= */
    async function handleSendEmail() {
        try {
            const formData = new FormData();

            formData.append("to", composeData.to);
            formData.append("cc", composeData.cc || "");
            formData.append("bcc", composeData.bcc || "");
            formData.append("subject", composeData.subject);
            formData.append("message", composeData.message);

            composeData.attachments?.forEach((file) => formData.append("attachments", file));

            const res = await fetch("/api/email/send", {
                method: "POST",
                body: formData,
            });

            if (!res.ok) {
                throw new Error("Send failed");
            }

            saveDraft("history");
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div className="flex h-screen flex-col overflow-hidden">
            {/* HEADER */}
            <div className="flex h-14 items-center justify-between border-b bg-white px-3 sm:px-4">
                <div className="flex min-w-0 items-center gap-2">
                    <button
                        aria-label="Open sidebar"
                        className="shrink-0 lg:hidden"
                        onClick={() => setSidebarOpen(true)}
                    >
                        ☰
                    </button>

                    <h1 className="truncate font-semibold text-base sm:text-lg">Email</h1>
                </div>

                <button
                    className="whitespace-nowrap rounded-md bg-gray-100 px-2 py-1.5 text-xs hover:bg-gray-200 sm:px-4 sm:py-2 sm:text-sm"
                    onClick={() => router.push("/workspace")}
                >
                    ← <span className="hidden sm:inline">Workspace</span>
                </button>
            </div>

            {/* MAIN */}
            <div className="flex min-h-0 flex-1 overflow-hidden">
                {/* MOBILE OVERLAY */}
                {sidebarOpen && (
                    <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setSidebarOpen(false)} />
                )}

                {/* MOBILE SIDEBAR */}
                <div
                    className={`fixed top-0 left-0 z-50 h-full w-72 transform border-r bg-white transition lg:hidden ${
                        sidebarOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
                >
                    <div className="flex justify-between border-b p-4">
                        <span>Email</span>
                        <button onClick={() => setSidebarOpen(false)}>✕</button>
                    </div>

                    <HistorySidebar
                        deleteDraft={deleteDraft}
                        drafts={history.filter((x) => x.type === "draft")}
                        history={history.filter((x) => x.type === "history")}
                        setComposeData={(data) => {
                            setComposeData(data);
                            setSidebarOpen(false);
                        }}
                    />
                </div>

                {/* DESKTOP SIDEBAR */}
                <div className="hidden w-64 min-w-[16rem] shrink-0 border-r bg-white sm:w-72 lg:flex">
                    <HistorySidebar
                        deleteDraft={deleteDraft}
                        drafts={history.filter((x) => x.type === "draft")}
                        history={history.filter((x) => x.type === "history")}
                        setComposeData={setComposeData}
                    />
                </div>

                {/* MAIN CONTENT */}
                <main className="flex min-w-0 flex-1 flex-col overflow-hidden bg-gray-50">
                    {/* EDITOR */}
                    <div className="flex flex-1 justify-center overflow-y-auto px-2 py-4 sm:px-6 sm:py-8">
                        <div className="mx-auto w-full min-w-0 max-w-5xl px-1 sm:px-0">
                            <EmailComposeCard
                                composeData={composeData}
                                onSendEmail={handleSendEmail}
                                setComposeData={setComposeData}
                            />
                        </div>
                    </div>

                    {/* AI COMPOSER */}
                    <div className="w-full min-w-0 shrink-0 bg-white px-2 py-3 sm:px-6 sm:py-4">
                        <AIComposer onSend={handleSend} />
                    </div>
                </main>
            </div>
        </div>
    );
}
