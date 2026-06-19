"use client";

import { Trash2 } from "lucide-react";

type ResponseTimeline = "immediate" | "same_day" | "three_days" | "one_week";

interface ComposeData {
    bcc?: string;
    cc?: string;
    message: string;
    subject: string;
    timeline: ResponseTimeline;
    to: string;
}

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
        message: "Hi Manager,\n\nI would like to request vacation leave next week.\n\nBest regards",
        timeline: "same_day",
        createdAt: Date.now() - 1_000_000,
        type: "history",
    },
    {
        id: "static-2",
        to: "team@company.com",
        subject: "Project update",
        message: "Hello team,\n\nHere is the latest update on the Supervea project.\n\nThanks",
        timeline: "three_days",
        createdAt: Date.now() - 2_000_000,
        type: "history",
    },
    {
        id: "static-3",
        to: "client@company.com",
        subject: "Meeting confirmation",
        message: "Dear client,\n\nConfirming our meeting scheduled tomorrow.\n\nRegards",
        timeline: "immediate",
        createdAt: Date.now() - 3_000_000,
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
                className={`shrink-0 rounded px-2 py-1 text-xs ${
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
                className="group flex min-w-0 items-start justify-between border-b px-4 py-3 last:border-none hover:bg-gray-50"
                key={item.id}
            >
                {/* CLICKABLE CONTENT */}
                <div
                    className="min-w-0 flex-1 cursor-pointer"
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
                >
                    {/* SUBJECT + BADGE */}
                    <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0 flex-1 truncate font-medium text-sm">
                            {item.subject || "Untitled email"}
                            {isDraft && <span className="ml-1 text-[10px] text-blue-500">(Draft)</span>}
                        </div>

                        {timelineBadge(item.timeline)}
                    </div>

                    {/* MESSAGE PREVIEW */}
                    <div className="w-full min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-gray-500 text-xs">
                        {stripHtml(item.message).slice(0, 80)}
                    </div>

                    {/* DATE */}
                    <div className="mt-1 text-[10px] text-gray-400">{new Date(item.createdAt).toLocaleString()}</div>
                </div>

                {/* DELETE BUTTON (ONLY DRAFT) */}
                {isDraft && (
                    <button
                        className="ml-2 shrink-0 rounded p-1 text-red-500 opacity-0 transition hover:bg-red-100 group-hover:opacity-100"
                        onClick={(e) => {
                            e.stopPropagation(); // 🚨 prevent parent click
                            deleteDraft(item.id);
                        }}
                    >
                        <Trash2 size={16} />
                    </button>
                )}
            </div>
        );
    }

    return (
        <div className="flex h-full w-full min-w-0 flex-col">
            {/* CONTENT */}
            <div className="flex-1 overflow-y-auto">
                {/* DRAFTS */}
                {drafts.length > 0 && (
                    <>
                        <div className="px-4 py-2 font-semibold text-md">Drafts</div>
                        {drafts.map((item) => renderEmailItem(item, true))}
                    </>
                )}

                {/* HISTORY */}
                <div className="px-4 py-2 font-semibold text-md">History</div>
                {mergedHistory.map((item) => renderEmailItem(item))}

                {/* EMPTY STATE */}
                {drafts.length === 0 && history.length === 0 && (
                    <div className="p-4 text-gray-400 text-sm">No emails yet</div>
                )}
            </div>
        </div>
    );
}
