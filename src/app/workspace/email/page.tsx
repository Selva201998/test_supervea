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
};

type Draft = ComposeData & {
  id: string;
  createdAt: number;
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

  /* =========================
     LOAD HISTORY FROM STORAGE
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
     SAVE DRAFT TO HISTORY
  ========================= */

  function saveDraft() {
    if (!composeData.message) return;

    const newDraft: Draft = {
      ...composeData,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };

    setHistory((prevHistory) => {
      const updatedHistory = [newDraft, ...prevHistory].slice(0, 20);

      localStorage.setItem("emailHistory", JSON.stringify(updatedHistory));

      return updatedHistory;
    });
  }

  /* =========================
     LOAD DRAFT INTO EDITOR
  ========================= */

  function loadDraft(draft: Draft) {
    setComposeData(draft);
  }

  /* =========================
     AI EMAIL GENERATION
  ========================= */

  async function handleSend(prompt: string) {
    try {
      const res = await fetch("/api/ai/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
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

        saveDraft(); // auto-save AI result
      }
    } catch (error) {
      console.error("AI email generation failed:", error);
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

      composeData.attachments?.forEach((file) => {
        formData.append("attachments", file);
      });

      const res = await fetch("/api/email/send", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Email send failed");
      }

      console.log("Email sent successfully");

      saveDraft();
    } catch (error) {
      console.error("Send email error:", error);
    }
  }

  return (
    <div className="h-screen flex flex-col">
      {/* HEADER */}
      <div className="h-14 border-b bg-white flex items-center justify-between px-4">
        <h1 className="font-semibold text-lg">Email</h1>

        <button
          onClick={() => router.push("/workspace")}
          className="text-sm bg-gray-100 px-4 py-2 rounded-md hover:bg-gray-200"
        >
          ← Workspace
        </button>
      </div>

      {/* MAIN WORKSPACE */}
      <div className="flex flex-1 min-h-0">
        {/* LEFT HISTORY PANEL */}
        <aside className="w-72 border-r bg-white shrink-0 flex flex-col">
          <HistorySidebar setComposeData={setComposeData} />
        </aside>

        {/* RIGHT COMPOSE AREA */}
        <main className="flex-1 flex flex-col bg-gray-50">
          {/* EDITOR AREA */}
          <div className="flex-1 overflow-y-auto px-6 py-8 flex justify-center items-start">
            <div className="w-full max-w-5xl">
              <EmailComposeCard
                composeData={composeData}
                setComposeData={setComposeData}
                onSendEmail={handleSendEmail}
              />
            </div>
          </div>

          {/* AI COMPOSER */}
          <div className="bg-white px-6 py-4 shrink-0">
            <AIComposer onSend={handleSend} />
          </div>
        </main>
      </div>
    </div>
  );
}
