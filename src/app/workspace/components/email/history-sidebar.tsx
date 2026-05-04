"use client";

type ResponseTimeline = "immediate" | "same_day" | "three_days" | "one_week";

type ComposeData = {
  to: string;
  cc?: string;
  bcc?: string;
  subject: string;
  message: string;
  timeline: ResponseTimeline;
};

const STATIC_HISTORY: ComposeData[] = [
  {
    to: "manager@company.com",
    subject: "Vacation request",
    message:
      "Hi Manager,\n\nI would like to request vacation leave next week.\n\nBest regards",
    timeline: "same_day",
  },
  {
    to: "team@company.com",
    subject: "Project update",
    message:
      "Hello team,\n\nHere is the latest update on the Supervea project.\n\nThanks",
    timeline: "three_days",
  },
  {
    to: "client@company.com",
    subject: "Meeting confirmation",
    message:
      "Dear client,\n\nConfirming our meeting scheduled tomorrow.\n\nRegards",
    timeline: "immediate",
  },
];

export default function HistorySidebar({
  setComposeData,
}: {
  setComposeData: React.Dispatch<React.SetStateAction<ComposeData>>;
}) {
  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-4 font-semibold border-b">Email History</div>

      <div className="flex-1 overflow-y-auto">
        {STATIC_HISTORY.map((email, index) => (
          <button
            key={index}
            onClick={() => setComposeData(email)}
            className="w-full text-left px-4 py-3 border-b hover:bg-gray-50"
          >
            <div className="flex justify-between items-center">
              {/* SUBJECT */}

              <div className="text-sm font-medium truncate">
                {email.subject}
              </div>

              {/* TIMELINE BADGE */}

              <span
                className={`text-xs px-2 py-1 rounded ${
                  email.timeline === "immediate"
                    ? "bg-red-100 text-red-600"
                    : email.timeline === "same_day"
                      ? "bg-yellow-100 text-yellow-700"
                      : email.timeline === "three_days"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-gray-200 text-gray-700"
                }`}
              >
                {email.timeline.replace("_", " ")}
              </span>
            </div>

            {/* PREVIEW */}

            <div className="text-xs text-gray-500 truncate">
              {email.message.slice(0, 60)}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
