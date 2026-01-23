// app/(auth)/signup/step-3/page.tsx
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useSignupStore } from "@/store/signup-store";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import { Label } from "@/components/ui/label";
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

  // Use individual primitive selectors — these are 100% safe with Turbopack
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
      /* const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          goals,
          workFocus,
          tone,
          connectedTools,
          connectedOptionalTools
          workingHours,
          briefingTime,
        }),
      });

      if (!res.ok) throw new Error("Signup failed"); */

      router.push("/signup/success");
      reset();
    } catch (err: any) {
      setError(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MaxWidthWrapper className="mb-10 flex w-full items-center justify-center p-4">
      <section className="bg-white w-full rounded-2xl px-8 py-10 shadow">
        <h1 className="mx-auto text-balance font-medium text-2xl">
          Activate Your Executive Assistant
        </h1>
        <p className="text-md text-gray-600 mb-8">
          Review your configuration and launch Supervea.
        </p>

        <div className="mb-8">
          <h3 className="text-lg font-medium mb-1">Configuration Summary</h3>
          <p className="text-gray-600 text-md mb-4">
            Supervea is now configured to support your professional goals. You
            are moments away from reclaiming valuable time each week.
          </p>
          <ul className="text-base mt-2 space-y-2">
            <li>
              <strong>Full Name:</strong> {name || "—"}
            </li>
            <li>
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
            <li>
              <strong>Work Focus:</strong> {workFocus || "—"}
            </li>
            <li>
              <strong>Tone:</strong> {tone || "—"}
            </li>
            <li>
              <strong>Connected Tools:</strong>{" "}
              {connectedTools.length ? connectedTools.join(", ") : "None"}
            </li>
            <li>
              <strong>Connected Optional Tools:</strong>{" "}
              {connectedOptionalTools && connectedOptionalTools.length
                ? connectedOptionalTools.join(", ")
                : "None Configured"}
            </li>
          </ul>
        </div>

        <div className="w-md mb-4">
          <h3 className="font-medium">Final Setup (optional)</h3>
          <p className="text-gray-600 text-md mb-3">
            Define your standard working hours for optimized scheduling.
          </p>
          <div className="grid grid-cols-2 gap-2 mt-2 mb-5">
            <input
              type="time"
              value={workingHours.start}
              onChange={(e) =>
                setField("workingHours", {
                  ...workingHours,
                  start: e.target.value,
                })
              }
              className="border rounded px-2 py-2"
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
              className="border rounded px-2 py-2"
            />
          </div>

          <div className="mt-6">
            <label className="block-inline flex text-base mb-1">
              Daily Briefing
            </label>
            <p className="text-gray-600 text-md mb-3">
              When would you like to receive your daily summary?
            </p>
            <div>
              <Select
                value={briefingTime}
                onValueChange={(value) => setField("briefingTime", value)}
              >
                <SelectTrigger className="w-[280px]">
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

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <div className="flex justify-between items-center mt-10">
          <div className="text-sm text-gray-500">Step 3 of 3</div>
          <div className="flex gap-6">
            <Button
              variant="outline"
              className="px-4 py-2 border rounded"
              onClick={() => router.push("/signup/step-2")}
            >
              Back
            </Button>
            <Button onClick={handleLaunch} disabled={loading}>
              {loading ? "Launching..." : "Launch Supervea"}
            </Button>
          </div>
        </div>
      </section>
    </MaxWidthWrapper>
  );
}
