import { NextResponse } from "next/server";

export async function POST() {
    // Simulate AI delay
    await new Promise((r) => setTimeout(r, 1200));

    return NextResponse.json({
        type: "workspace_summary",
        title: "Today's Overview",
        items: [
            { label: "Meetings", value: 3 },
            { label: "Emails", value: 12 },
            { label: "Tasks Due", value: 5 },
        ],
    });
}
