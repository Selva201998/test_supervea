"use client";

import { useEffect, useState } from "react";
import type { UIBlock } from "../../components/ai/schema";

export function useCalendarAI(setBlocks: (blocks: UIBlock[]) => void) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchAI() {
            try {
                const res = await fetch("/api/ai/calendar", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        view: "calendar",
                        date: new Date().toISOString(),
                    }),
                });

                const data = await res.json();

                if (Array.isArray(data.blocks)) {
                    setBlocks(data.blocks);
                }
            } catch (err) {
                console.error("Calendar AI error", err);
            } finally {
                setLoading(false);
            }
        }

        fetchAI();
    }, [setBlocks]);

    return { loading };
}
