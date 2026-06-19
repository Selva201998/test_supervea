import { NextResponse } from "next/server";

export async function POST() {
    return NextResponse.json({
        blocks: [
            {
                id: "b1",
                type: "summary",
                createdAt: Date.now(),
                data: {
                    title: "Calendar Insight",
                    content: "You have 3 meetings today.",
                },
            },
            {
                id: "b2",
                type: "calendar_action",
                createdAt: Date.now(),
                data: {
                    title: "Reschedule Final Review",
                    description: "Move it from 15:00 to 14:00.",
                    action: "reschedule_event",
                    payload: {
                        eventId: "ev_3",
                        newTime: "14:00",
                    },
                },
            },
        ],
    });
}
