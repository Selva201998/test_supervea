"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AIComposer from "../components/ai/ai-composer";
import EmailComposeCard from "../components/email/email-compose-card";
import HistorySidebar from "../components/email/history-sidebar";

type ResponseTimeline = "immediate" | "same_day" | "three_days" | "one_week";

type ComposeData = {
  to: string;
  cc?: string;
  bcc?: string;
  subject: string;
  message: string;
  attachments?: File[];
  timeline: ResponseTimeline;
  availabilityStatus?: string;

  attendees?: string;
  requiredAttendees?: string;

  departments?: string;

  meetingRoom?: string;
  roomCapacity?: string;

  resources?: string[];
};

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
    if (!composeData.message && !composeData.subject) return;

    const timeout = setTimeout(() => {
      saveDraft("draft");
    }, 1500);

    return () => clearTimeout(timeout);
  }, [composeData.message, composeData.subject]);

  /* =========================
     LOAD HISTORY
  ========================= */
  useEffect(() => {
    try {
      const stored = localStorage.getItem("emailHistory");
      if (stored) setHistory(JSON.parse(stored));
    } catch {
      setHistory([]);
    }
  }, []);

  /* =========================
     SAVE DRAFT (NO DUPLICATES)
  ========================= */
  function saveDraft(type: "draft" | "history" = "draft") {
    if (!composeData.message && !composeData.subject) return;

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

      composeData.attachments?.forEach((file) =>
        formData.append("attachments", file),
      );

      const res = await fetch("/api/email/send", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Send failed");

      saveDraft("history");
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* HEADER */}
      <div className="h-14 border-b bg-white px-3 sm:px-4 flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <button
            aria-label="Open sidebar"
            className="lg:hidden shrink-0"
            onClick={() => setSidebarOpen(true)}
          >
            ☰
          </button>

          <h1 className="font-semibold text-base sm:text-lg truncate">Email</h1>
        </div>

        <button
          onClick={() => router.push("/workspace")}
          className="text-xs sm:text-sm bg-gray-100 px-2 sm:px-4 py-1.5 sm:py-2 rounded-md hover:bg-gray-200 whitespace-nowrap"
        >
          ← <span className="hidden sm:inline">Workspace</span>
        </button>
      </div>

      {/* MAIN */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* MOBILE OVERLAY */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* MOBILE SIDEBAR */}
        <div
          className={`fixed lg:hidden z-50 top-0 left-0 h-full w-72 bg-white border-r transform transition ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="p-4 border-b flex justify-between">
            <span>Email</span>
            <button onClick={() => setSidebarOpen(false)}>✕</button>
          </div>

          <HistorySidebar
            drafts={history.filter((x) => x.type === "draft")}
            history={history.filter((x) => x.type === "history")}
            setComposeData={(data) => {
              setComposeData(data);
              setSidebarOpen(false);
            }}
            deleteDraft={deleteDraft}
          />
        </div>

        {/* DESKTOP SIDEBAR */}
        <div className="hidden lg:flex w-64 sm:w-72 min-w-[16rem] border-r bg-white shrink-0">
          <HistorySidebar
            drafts={history.filter((x) => x.type === "draft")}
            history={history.filter((x) => x.type === "history")}
            setComposeData={setComposeData}
            deleteDraft={deleteDraft}
          />
        </div>

        {/* MAIN CONTENT */}
        <main className="flex-1 flex flex-col bg-gray-50 min-w-0 overflow-hidden">
          {/* EDITOR */}
          <div className="flex-1 overflow-y-auto px-2 sm:px-6 py-4 sm:py-8 flex justify-center">
            <div className="w-full max-w-5xl mx-auto min-w-0 px-1 sm:px-0">
              <EmailComposeCard
                composeData={composeData}
                setComposeData={setComposeData}
                onSendEmail={handleSendEmail}
              />
            </div>
          </div>

          {/* AI COMPOSER */}
          <div className="bg-white px-2 sm:px-6 py-3 sm:py-4 shrink-0 w-full min-w-0">
            <AIComposer onSend={handleSend} />
          </div>
        </main>
      </div>
    </div>
  );
}
