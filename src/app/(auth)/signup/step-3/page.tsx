"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSignupStore } from "@/store/signup-store";

export default function Step3Page() {
    const router = useRouter();

    const name = useSignupStore((s) => s.name);
    const goals = useSignupStore((s) => s.goals);
    const workFocus = useSignupStore((s) => s.workFocus);
    const tone = useSignupStore((s) => s.tone);

    const connectedTools = useSignupStore((s) => s.connectedTools);

    const connectedOptionalTools = useSignupStore((s) => s.connectedOptionalTools);

    const workingHours = useSignupStore((s) => s.workingHours);

    const briefingTime = useSignupStore((s) => s.briefingTime);

    const setField = useSignupStore((s) => s.setField);
    const reset = useSignupStore((s) => s.reset);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState<string | null>(null);

    const RECLAIM_REGEX = /reclaim\s*\d+\s*(?:[-–]\s*\d+)?\s*hours?\/week/i;

    function highlightReclaim(text: string) {
        const match = text.match(RECLAIM_REGEX);

        if (!match || match.index === undefined) {
            return text;
        }

        return (
            <>
                {text.slice(0, match.index)}

                <span className="text-gray-400">{match[0]}</span>

                {text.slice(match.index + match[0].length)}
            </>
        );
    }

    const handleLaunch = async () => {
        setError(null);
        setLoading(true);

        try {
            router.push("/signup/success");

            reset();
        } catch (err: any) {
            setError(err?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <MaxWidthWrapper className="mb-10 flex w-full items-center justify-center p-3 sm:p-4">
            <section className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white px-4 py-6 shadow sm:px-6 sm:py-8 md:px-8 md:py-10">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="break-words font-medium text-2xl sm:text-3xl">
                        Activate Your Workflow Intelligence
                    </h1>

                    <p className="mt-2 break-words text-gray-600 text-sm sm:text-md">
                        Review your configuration and launch Supervea.
                    </p>
                </div>

                {/* Summary */}
                <div className="mb-8">
                    <h3 className="mb-2 font-medium text-lg">Configuration Summary</h3>

                    <p className="mb-4 break-words text-gray-600 text-sm leading-6 sm:text-md">
                        Supervea is now configured to support your professional goals. You are moments away from
                        reclaiming valuable time each week.
                    </p>

                    <ul className="mt-2 space-y-3 break-words text-sm sm:text-base">
                        <li className="break-words">
                            <strong>Full Name:</strong> {name || "—"}
                        </li>

                        <li className="break-words">
                            <strong>Primary Goals:</strong>{" "}
                            {goals.length ? (
                                <span>
                                    {goals.map((goal, index) => (
                                        <span key={goal}>
                                            {highlightReclaim(goal)}

                                            {index < goals.length - 1 && ", "}
                                        </span>
                                    ))}
                                </span>
                            ) : (
                                "—"
                            )}
                        </li>

                        <li className="break-words">
                            <strong>Work Focus:</strong> {workFocus || "—"}
                        </li>

                        <li className="break-words">
                            <strong>Tone:</strong> {tone || "—"}
                        </li>

                        <li className="break-words">
                            <strong>Connected Tools:</strong>{" "}
                            {connectedTools.length ? connectedTools.join(", ") : "None"}
                        </li>

                        <li className="break-words">
                            <strong>Connected Optional Tools:</strong>{" "}
                            {connectedOptionalTools?.length ? connectedOptionalTools.join(", ") : "None Configured"}
                        </li>
                    </ul>
                </div>

                {/* Final Setup */}
                <div className="mb-4 w-full max-w-md">
                    <h3 className="font-medium text-base sm:text-lg">Final Setup (optional)</h3>

                    <p className="mb-4 break-words text-gray-600 text-sm sm:text-md">
                        Define your standard working hours for optimized scheduling.
                    </p>

                    {/* Working Hours */}
                    <div className="mt-2 mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                            className="w-full min-w-0 rounded border px-3 py-2"
                            onChange={(e) =>
                                setField("workingHours", {
                                    ...workingHours,
                                    start: e.target.value,
                                })
                            }
                            type="time"
                            value={workingHours.start}
                        />

                        <input
                            className="w-full min-w-0 rounded border px-3 py-2"
                            onChange={(e) =>
                                setField("workingHours", {
                                    ...workingHours,
                                    end: e.target.value,
                                })
                            }
                            type="time"
                            value={workingHours.end}
                        />
                    </div>

                    {/* Briefing */}
                    <div className="mt-6">
                        <label className="mb-1 flex font-medium text-base">Daily Briefing</label>

                        <p className="mb-4 break-words text-gray-600 text-sm sm:text-md">
                            When would you like to receive your daily summary?
                        </p>

                        <div className="w-full">
                            <Select onValueChange={(value) => setField("briefingTime", value)} value={briefingTime}>
                                <SelectTrigger className="w-full sm:w-[280px]">
                                    <SelectValue placeholder="Select a focus" />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectItem value="08:00">Morning (8 AM)</SelectItem>

                                    <SelectItem value="12:00">Mid-day (12 PM)</SelectItem>

                                    <SelectItem value="17:00">Evening (5 PM)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>

                {/* Error */}
                {error && <p className="mb-2 break-words text-red-500 text-sm">{error}</p>}

                {/* Footer */}
                <div className="mt-8 flex flex-col gap-4 sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-gray-500 text-sm">Step 3 of 3</div>

                    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
                        <Button
                            className="w-full rounded border px-4 py-2 sm:w-auto"
                            onClick={() => router.push("/signup/step-2")}
                            variant="outline"
                        >
                            Back
                        </Button>

                        <Button className="w-full sm:w-auto" disabled={loading} onClick={handleLaunch}>
                            {loading ? "Launching..." : "Launch Supervea"}
                        </Button>
                    </div>
                </div>
            </section>
        </MaxWidthWrapper>
    );
}
