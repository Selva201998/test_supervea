"use client";

import { CalendarActionBlock } from "../../schema/calendar-action.schema";

export default function AICalendarAction({
  block,
  onExecute,
}: {
  block: CalendarActionBlock;
  onExecute?: (block: CalendarActionBlock) => void;
}) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <h4 className="text-sm font-semibold mb-1">{block.data.title}</h4>

      <p className="text-sm text-gray-600 mb-3">{block.data.description}</p>

      <button
        onClick={() => onExecute?.(block)}
        className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
      >
        Apply Change
      </button>
    </div>
  );
}
