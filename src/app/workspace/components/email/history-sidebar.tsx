"use client";

import { Trash2 } from "lucide-react";

type ResponseTimeline = "immediate" | "same_day" | "three_days" | "one_week";

type ComposeData = {
  to: string;
  cc?: string;
  bcc?: string;
  subject: string;
  message: string;
  timeline: ResponseTimeline;
};

type Draft = ComposeData & {
  id: string;
  createdAt: number;
  type: "draft" | "history";
};

/*
STATIC HISTORY (fallback)
*/

const STATIC_HISTORY: Draft[] = [
  {
    id: "static-1",
    to: "manager@company.com",
    subject: "Vacation request",
    message:
      "Hi Manager,\n\nI would like to request vacation leave next week.\n\nBest regards",
    timeline: "same_day",
    createdAt: Date.now() - 1000000,
    type: "history",
  },
  {
    id: "static-2",
    to: "team@company.com",
    subject: "Project update",
    message:
      "Hello team,\n\nHere is the latest update on the Supervea project.\n\nThanks",
    timeline: "three_days",
    createdAt: Date.now() - 2000000,
    type: "history",
  },
  {
    id: "static-3",
    to: "client@company.com",
    subject: "Meeting confirmation",
    message:
      "Dear client,\n\nConfirming our meeting scheduled tomorrow.\n\nRegards",
    timeline: "immediate",
    createdAt: Date.now() - 3000000,
    type: "history",
  },
];

/* =========================
   HELPERS
========================= */

function stripHtml(html: string) {
  return html.replace(/<[^>]+>/g, "");
}

export default function HistorySidebar({
  drafts,
  history,
  setComposeData,
  deleteDraft,
}: {
  drafts: Draft[];
  history: Draft[];
  setComposeData: React.Dispatch<React.SetStateAction<ComposeData>>;
  deleteDraft: (id: string) => void;
}) {
  /*
  Choose history source:
  */

  const mergedHistory = history.length > 0 ? history : STATIC_HISTORY;

  function timelineBadge(timeline: ResponseTimeline) {
    return (
      <span
        className={`text-xs px-2 py-1 rounded shrink-0 ${
          timeline === "immediate"
            ? "bg-red-100 text-red-600"
            : timeline === "same_day"
              ? "bg-yellow-100 text-yellow-700"
              : timeline === "three_days"
                ? "bg-blue-100 text-blue-700"
                : "bg-gray-200 text-gray-700"
        }`}
      >
        {timeline.replace("_", " ")}
      </span>
    );
  }

  function renderEmailItem(item: Draft, isDraft = false) {
    return (
      <div
        key={item.id}
        className="flex justify-between items-start px-4 py-3 min-w-0 border-b last:border-none hover:bg-gray-50 group"
      >
        {/* CLICKABLE CONTENT */}
        <div
          onClick={() =>
            setComposeData({
              to: item.to,
              cc: item.cc || "",
              bcc: item.bcc || "",
              subject: item.subject,
              message: item.message,
              timeline: item.timeline,
            })
          }
          className="flex-1 min-w-0 cursor-pointer"
        >
          {/* SUBJECT + BADGE */}
          <div className="flex justify-between items-center gap-2">
            <div className="text-sm font-medium truncate min-w-0 flex-1">
              {item.subject || "Untitled email"}
              {isDraft && (
                <span className="text-[10px] text-blue-500 ml-1">(Draft)</span>
              )}
            </div>

            {timelineBadge(item.timeline)}
          </div>

          {/* MESSAGE PREVIEW */}
          <div className="text-xs text-gray-500 w-full min-w-0 overflow-hidden text-ellipsis whitespace-nowrap">
            {stripHtml(item.message).slice(0, 80)}
          </div>

          {/* DATE */}
          <div className="text-[10px] text-gray-400 mt-1">
            {new Date(item.createdAt).toLocaleString()}
          </div>
        </div>

        {/* DELETE BUTTON (ONLY DRAFT) */}
        {isDraft && (
          <button
            onClick={(e) => {
              e.stopPropagation(); // 🚨 prevent parent click
              deleteDraft(item.id);
            }}
            className="ml-2 p-1 text-red-500 opacity-0 group-hover:opacity-100 transition hover:bg-red-100 rounded shrink-0"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full w-full min-w-0">
      {/* CONTENT */}
      <div className="flex-1 overflow-y-auto">
        {/* DRAFTS */}
        {drafts.length > 0 && (
          <>
            <div className="px-4 py-2 text-md font-semibold">Drafts</div>
            {drafts.map((item) => renderEmailItem(item, true))}
          </>
        )}

        {/* HISTORY */}
        <div className="px-4 py-2 text-md font-semibold">History</div>
        {mergedHistory.map((item) => renderEmailItem(item))}

        {/* EMPTY STATE */}
        {drafts.length === 0 && history.length === 0 && (
          <div className="p-4 text-sm text-gray-400">No emails yet</div>
        )}
      </div>
    </div>
  );
}
