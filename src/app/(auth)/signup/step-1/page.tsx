// app/(auth)/signup/step-1/page.tsx
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import { useSignupStore } from "@/store/signup-store";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const GOALS = [
  "Reduce administrative workload and blockers – reclaim 1-3 hours/week",
  "Improve meeting and calendar efficiency – reclaim 1-3 hours/week",
  "Optimize email and communication management – reclaim 1-3 hours/week",
  "Enhance strategic planning and decision support – reclaim 1-3 hours/week",
  "Streamline travel, meal planning and logistics coordination – reclaim 1–3 hours/week",
  "Proactively track and monitor cross functional KPIs, goals and performance – reclaim 1–3 hours/week",
];

export default function Step1Page() {
  const router = useRouter();
  const name = useSignupStore((s) => s.name);
  const goals = useSignupStore((s) => s.goals);
  const workFocus = useSignupStore((s) => s.workFocus);
  const setField = useSignupStore((s) => s.setField);
  const addGoal = useSignupStore((s) => s.addGoal);
  const removeGoal = useSignupStore((s) => s.removeGoal);

  const [errors, setErrors] = useState<{
    name?: string;
    goals?: string;
    workFocus?: string;
  }>({});

  const toggleGoal = (g: string) => {
    if (goals.includes(g)) removeGoal(g);
    else addGoal(g);
  };

  const highlightReclaimText = (text: string) => {
    const reclaim = /reclaim\s*1[\-–]3\s*hours?\/week/i;
    const match = text.match(reclaim);

    if (!match) return text;

    return (
      <>
        {text.substring(0, match.index)}
        <span className="text-gray-600">{match[0]}</span>
        {text.substring((match.index ?? 0) + match[0].length)}
      </>
    );
  };

  const validateAndContinue = () => {
    const err: typeof errors = {};
    if (!name.trim()) err.name = "Name is required";
    if (!goals.length) err.goals = "Select at least one primary goal";
    if (!workFocus.trim()) err.workFocus = "Select your work focus";
    setErrors(err);
    if (Object.keys(err).length === 0) {
      router.push("/signup/step-2");
    }
  };

  return (
    <MaxWidthWrapper className="mb-10 flex w-full items-center justify-center p-4">
      <section className="bg-white rounded-2xl px-8 py-10 shadow">
        <div className="mb-10">
          <h1 className="mx-auto text-balance font-medium text-5xl leading-12 text-center">
            Welcome to Supervea - Your Virtual Executive Assistant that
            Understands You.
          </h1>
          <p className="text-gray-600 mt-8 text-center px-8">
            Supervea is your intelligent executive assistant, designed to manage
            your administrative workload, strategic planning, and day-to-day
            coordination. Let’s begin by defining your objectives so Supervea
            can deliver measurable results.
          </p>
        </div>

        <div className="mb-8 w-64">
          <label className="block text-lg font-medium mb-3">Full Name</label>
          <input
            value={name}
            onChange={(e) => setField("name", e.target.value)}
            className="w-full rounded-xl border border-border bg-muted/30 px-4 py-3 pr-4 text-foreground text-md focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="Your name"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        <div className="mb-10">
          <label className="block text-lg font-medium mb-1">
            Primary Goals{" "}
            <span className="text-gray-600 text-sm"> (choose one or more)</span>
          </label>
          <p className="text-gray-600 text-md mb-3">
            What is your main productivity objective and the time you would like
            to reclaim each week?
          </p>
          <div className="grid gap-2">
            {GOALS.map((g) => (
              <div className="flex items-center" key={g}>
                <Checkbox
                  id={g}
                  checked={goals.includes(g)}
                  onCheckedChange={() => toggleGoal(g)}
                />
                <Label htmlFor={g} className="pl-3 font-normal mt-0.5">
                  <span className="text-base">{highlightReclaimText(g)}</span>
                </Label>
              </div>
            ))}
          </div>
          {errors.goals && (
            <p className="text-red-500 text-sm mt-1">{errors.goals}</p>
          )}
        </div>

        <div className="mb-6 w-90">
          <label className="block text-lg font-medium mb-1">Work Focus </label>
          <p className="text-gray-600 text-md mb-4">
            Which area best describes your role?
          </p>
          <Select
            value={workFocus}
            onValueChange={(value) => setField("workFocus", value)}
          >
            <SelectTrigger className="w-[240px]">
              <SelectValue placeholder="Select a focus" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Business Operations">
                Business Operations
              </SelectItem>
              <SelectItem value="Entrepreneurship">Entrepreneurship</SelectItem>
              <SelectItem value="Project Management">
                Project Management
              </SelectItem>
              <SelectItem value="Executive Management">
                Executive Management
              </SelectItem>
              <SelectItem value="Consulting">Consulting</SelectItem>
              <SelectItem value="Sales">Sales</SelectItem>
              <SelectItem value="Marketing">Marketing</SelectItem>
              <SelectItem value="Finance">Finance</SelectItem>
              <SelectItem value="IT">IT</SelectItem>
              <SelectItem value="Executive Assistant">
                Executive Assistant
              </SelectItem>
              <SelectItem value="Chief of Staff">Chief of Staff</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>

          {errors.workFocus && (
            <p className="text-red-500 text-sm mt-1">{errors.workFocus}</p>
          )}
        </div>

        <div className="flex items-center justify-between mt-10">
          <div className="text-sm text-gray-500">Step 1 of 3</div>
          <div className="flex gap-6">
            <Button
              variant="outline"
              onClick={() => {
                // allow skipping personalization now
                router.push("/workspace");
              }}
            >
              Personalise Later
            </Button>
            <Button onClick={validateAndContinue}>
              Continue to Preferences
            </Button>
          </div>
        </div>
      </section>
    </MaxWidthWrapper>
  );
}
