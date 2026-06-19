"use client";

import type { CalendarActionBlock } from "../../schema/calendar-action.schema";

export default function AICalendarAction({
    block,
    onExecute,
}: {
    block: CalendarActionBlock;
    onExecute?: (block: CalendarActionBlock) => void;
}) {
    return (
        <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h4 className="mb-1 font-semibold text-sm">{block.data.title}</h4>

            <p className="mb-3 text-gray-600 text-sm">{block.data.description}</p>

            <button
                className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
                onClick={() => onExecute?.(block)}
            >
                Apply Change
            </button>
        </div>
    );
}
