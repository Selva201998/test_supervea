"use client";

import { useRef, useState } from "react";

type ComposeData = {
  to: string;
  cc?: string;
  bcc?: string;
  subject: string;
  message: string;
};

type RewriteType = "shorter" | "formal" | "grammar";

type Props = {
  composeData: ComposeData;
  setComposeData: React.Dispatch<React.SetStateAction<ComposeData>>;
  onSendEmail: () => void;
};

export default function EmailComposeCard({
  composeData,
  setComposeData,
  onSendEmail,
}: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [showCc, setShowCc] = useState(false);
  const [showBcc, setShowBcc] = useState(false);
  const [loadingRewrite, setLoadingRewrite] = useState(false);

  /* =========================
     REWRITE MESSAGE FUNCTION
  ========================= */

  async function rewriteMessage(type: RewriteType) {
    if (!composeData.message) return;

    try {
      setLoadingRewrite(true);

      const res = await fetch("/api/ai/email/rewrite", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: composeData.message,
          type,
        }),
      });

      const data = await res.json();

      setComposeData({
        ...composeData,
        message: data.message,
      });
    } catch (error) {
      console.error("Rewrite failed:", error);
    } finally {
      setLoadingRewrite(false);
    }
  }

  return (
    <div className="w-full max-w-2xl bg-white rounded-xl shadow-sm border">
      {/* HEADER */}
      <div className="px-6 py-4 border-b font-semibold">Compose Email</div>

      {/* CONTENT */}
      <div className="px-6 py-5 space-y-4">
        {/* TO FIELD */}
        <div className="flex items-center gap-3">
          <label className="text-sm w-16 text-gray-500">To</label>

          <input
            value={composeData.to}
            onChange={(e) =>
              setComposeData({
                ...composeData,
                to: e.target.value,
              })
            }
            placeholder="recipient@example.com"
            className="flex-1 border rounded-md px-3 py-2 text-sm"
          />

          <div className="flex gap-3 text-xs text-gray-500">
            <button
              onClick={() => setShowCc(!showCc)}
              className="hover:text-black"
            >
              Cc
            </button>

            <button
              onClick={() => setShowBcc(!showBcc)}
              className="hover:text-black"
            >
              Bcc
            </button>
          </div>
        </div>

        {/* CC */}
        {showCc && (
          <div className="flex items-center gap-3">
            <label className="text-sm w-16 text-gray-500">Cc</label>

            <input
              value={composeData.cc || ""}
              onChange={(e) =>
                setComposeData({
                  ...composeData,
                  cc: e.target.value,
                })
              }
              placeholder="cc@example.com"
              className="flex-1 border rounded-md px-3 py-2 text-sm"
            />
          </div>
        )}

        {/* BCC */}
        {showBcc && (
          <div className="flex items-center gap-3">
            <label className="text-sm w-16 text-gray-500">Bcc</label>

            <input
              value={composeData.bcc || ""}
              onChange={(e) =>
                setComposeData({
                  ...composeData,
                  bcc: e.target.value,
                })
              }
              placeholder="bcc@example.com"
              className="flex-1 border rounded-md px-3 py-2 text-sm"
            />
          </div>
        )}

        {/* SUBJECT */}
        <div className="flex items-center gap-3">
          <label className="text-sm w-16 text-gray-500">Subject</label>

          <input
            value={composeData.subject}
            onChange={(e) =>
              setComposeData({
                ...composeData,
                subject: e.target.value,
              })
            }
            placeholder="Vacation request"
            className="flex-1 border rounded-md px-3 py-2 text-sm"
          />
        </div>

        {/* MESSAGE */}
        <textarea
          rows={8}
          value={composeData.message}
          onChange={(e) =>
            setComposeData({
              ...composeData,
              message: e.target.value,
            })
          }
          placeholder="Write your message..."
          className="w-full border rounded-md px-3 py-3 text-sm resize-none"
        />

        {/* AI REWRITE BUTTONS */}
        <div className="flex gap-2 flex-wrap pt-2">
          <button
            onClick={() => rewriteMessage("shorter")}
            className="px-3 py-1 text-xs border rounded-md hover:bg-gray-100"
          >
            Shorter
          </button>

          <button
            onClick={() => rewriteMessage("formal")}
            className="px-3 py-1 text-xs border rounded-md hover:bg-gray-100"
          >
            More formal
          </button>

          <button
            onClick={() => rewriteMessage("grammar")}
            className="px-3 py-1 text-xs border rounded-md hover:bg-gray-100"
          >
            Fix grammar
          </button>
        </div>

        {/* SEND BUTTON */}
        <button
          onClick={onSendEmail}
          className="w-full bg-black text-white py-3 rounded-md text-sm hover:bg-gray-800 mt-2"
        >
          Send Email
        </button>
      </div>
    </div>
  );
}
