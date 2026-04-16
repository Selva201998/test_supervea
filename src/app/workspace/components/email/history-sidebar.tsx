"use client";

type ComposeData = {
  to: string;
  cc?: string;
  bcc?: string;
  subject: string;
  message: string;
};

const STATIC_HISTORY: ComposeData[] = [
  {
    to: "manager@company.com",
    subject: "Vacation request",
    message:
      "Hi Manager,\n\nI would like to request vacation leave next week.\n\nBest regards",
  },
  {
    to: "team@company.com",
    subject: "Project update",
    message:
      "Hello team,\n\nHere is the latest update on the Supervea project.\n\nThanks",
  },
  {
    to: "client@company.com",
    subject: "Meeting confirmation",
    message:
      "Dear client,\n\nConfirming our meeting scheduled tomorrow.\n\nRegards",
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
            onClick={() =>
              setComposeData({
                to: email.to,
                subject: email.subject,
                message: email.message,
              })
            }
            className="w-full text-left px-4 py-3 border-b hover:bg-gray-50"
          >
            <div className="text-sm font-medium truncate">{email.subject}</div>

            <div className="text-xs text-gray-500 truncate">
              {email.message.slice(0, 60)}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
