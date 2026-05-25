"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useSignupStore } from "@/store/signup-store";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export default function Step3Page() {
  const router = useRouter();

  const name = useSignupStore((s) => s.name);
  const goals = useSignupStore((s) => s.goals);
  const workFocus = useSignupStore((s) => s.workFocus);
  const tone = useSignupStore((s) => s.tone);

  const connectedTools = useSignupStore((s) => s.connectedTools);

  const connectedOptionalTools = useSignupStore(
    (s) => s.connectedOptionalTools,
  );

  const workingHours = useSignupStore((s) => s.workingHours);

  const briefingTime = useSignupStore((s) => s.briefingTime);

  const setField = useSignupStore((s) => s.setField);
  const reset = useSignupStore((s) => s.reset);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const RECLAIM_REGEX = /reclaim\s*\d+\s*(?:[\-–]\s*\d+)?\s*hours?\/week/i;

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
      <section className="w-full max-w-4xl bg-white rounded-2xl px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-10 shadow overflow-hidden">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-medium break-words">
            Activate Your Workflow Intelligence
          </h1>

          <p className="text-sm sm:text-md text-gray-600 mt-2 break-words">
            Review your configuration and launch Supervea.
          </p>
        </div>

        {/* Summary */}
        <div className="mb-8">
          <h3 className="text-lg font-medium mb-2">Configuration Summary</h3>

          <p className="text-gray-600 text-sm sm:text-md mb-4 break-words leading-6">
            Supervea is now configured to support your professional goals. You
            are moments away from reclaiming valuable time each week.
          </p>

          <ul className="text-sm sm:text-base mt-2 space-y-3 break-words">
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
              {connectedOptionalTools && connectedOptionalTools.length
                ? connectedOptionalTools.join(", ")
                : "None Configured"}
            </li>
          </ul>
        </div>

        {/* Final Setup */}
        <div className="w-full max-w-md mb-4">
          <h3 className="font-medium text-base sm:text-lg">
            Final Setup (optional)
          </h3>

          <p className="text-gray-600 text-sm sm:text-md mb-4 break-words">
            Define your standard working hours for optimized scheduling.
          </p>

          {/* Working Hours */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 mb-6">
            <input
              type="time"
              value={workingHours.start}
              onChange={(e) =>
                setField("workingHours", {
                  ...workingHours,
                  start: e.target.value,
                })
              }
              className="border rounded px-3 py-2 w-full min-w-0"
            />

            <input
              type="time"
              value={workingHours.end}
              onChange={(e) =>
                setField("workingHours", {
                  ...workingHours,
                  end: e.target.value,
                })
              }
              className="border rounded px-3 py-2 w-full min-w-0"
            />
          </div>

          {/* Briefing */}
          <div className="mt-6">
            <label className="flex text-base mb-1 font-medium">
              Daily Briefing
            </label>

            <p className="text-gray-600 text-sm sm:text-md mb-4 break-words">
              When would you like to receive your daily summary?
            </p>

            <div className="w-full">
              <Select
                value={briefingTime}
                onValueChange={(value) => setField("briefingTime", value)}
              >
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
        {error && (
          <p className="text-red-500 text-sm mb-2 break-words">{error}</p>
        )}

        {/* Footer */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mt-8 sm:mt-10">
          <div className="text-sm text-gray-500">Step 3 of 3</div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
            <Button
              variant="outline"
              className="w-full sm:w-auto px-4 py-2 border rounded"
              onClick={() => router.push("/signup/step-2")}
            >
              Back
            </Button>

            <Button
              className="w-full sm:w-auto"
              onClick={handleLaunch}
              disabled={loading}
            >
              {loading ? "Launching..." : "Launch Supervea"}
            </Button>
          </div>
        </div>
      </section>
    </MaxWidthWrapper>
  );
}
