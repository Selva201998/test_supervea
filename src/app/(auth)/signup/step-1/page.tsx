"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSignupStore } from "@/store/signup-store";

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
        if (goals.includes(g)) {
            removeGoal(g);
        } else {
            addGoal(g);
        }
    };

    const highlightReclaimText = (text: string) => {
        const reclaim = /reclaim\s*1[-–]3\s*hours?\/week/i;
        const match = text.match(reclaim);

        if (!match) {
            return text;
        }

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

        if (!name.trim()) {
            err.name = "Name is required";
        }

        if (!goals.length) {
            err.goals = "Select at least one primary goal";
        }

        if (!workFocus.trim()) {
            err.workFocus = "Select your work focus";
        }

        setErrors(err);

        if (Object.keys(err).length === 0) {
            router.push("/signup/step-2");
        }
    };

    return (
        <MaxWidthWrapper className="mb-10 flex w-full items-center justify-center p-3 sm:p-4">
            <section className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white px-4 py-6 shadow sm:px-6 sm:py-8 md:px-8 md:py-10">
                {/* Header */}
                <div className="mb-8 sm:mb-10">
                    <h1 className="mx-auto text-balance break-words text-center font-medium text-3xl leading-tight sm:text-4xl md:text-5xl">
                        Welcome to Supervea
                    </h1>

                    <p className="mt-3 break-words px-2 text-center text-base text-gray-600 sm:text-lg md:text-2xl">
                        Your AI Workflow Intelligence Platform that Understands You.
                    </p>

                    <p className="mt-6 break-words px-1 text-center text-gray-600 text-sm leading-6 sm:mt-8 sm:px-4 sm:text-base md:px-8">
                        Supervea turns intent into intelligent execution, helping you streamline workflows, automate
                        operations, and coordinate work across your tools, teams, and AI systems. Let’s begin by
                        defining your objectives so Supervea can deliver measurable results.
                    </p>
                </div>

                {/* Name */}
                <div className="mb-8 w-full max-w-sm">
                    <label className="mb-3 block font-medium text-base sm:text-lg">Full Name</label>

                    <input
                        className="w-full min-w-0 rounded-xl border border-border bg-muted/30 px-3 py-2.5 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 sm:text-md"
                        maxLength={50}
                        onChange={(e) => setField("name", e.target.value.replace(/[^a-zA-Z\s'-]/g, ""))}
                        placeholder="Your name"
                        value={name}
                    />

                    <div className="mt-1 flex items-center justify-between">
                        {errors.name ? <p className="text-red-500 text-sm">{errors.name}</p> : <div />}

                        <p className="text-gray-500 text-xs">{name.length}/50</p>
                    </div>
                </div>

                {/* Goals */}
                <div className="mb-8 sm:mb-10">
                    <label className="mb-1 block font-medium text-base sm:text-lg">
                        Primary Goals <span className="text-gray-600 text-sm">(choose one or more)</span>
                    </label>

                    <p className="mb-4 break-words text-gray-600 text-sm sm:text-md">
                        What is your main productivity objective and the time you would like to reclaim each week?
                    </p>

                    <div className="grid gap-3">
                        {GOALS.map((g) => (
                            <div className="flex min-w-0 items-start" key={g}>
                                <Checkbox checked={goals.includes(g)} id={g} onCheckedChange={() => toggleGoal(g)} />

                                <Label className="min-w-0 cursor-pointer pl-3 font-normal leading-6" htmlFor={g}>
                                    <span className="break-words text-sm sm:text-base">{highlightReclaimText(g)}</span>
                                </Label>
                            </div>
                        ))}
                    </div>

                    {errors.goals && <p className="mt-2 text-red-500 text-sm">{errors.goals}</p>}
                </div>

                {/* Work Focus */}
                <div className="mb-6 w-full max-w-md">
                    <label className="mb-1 block font-medium text-base sm:text-lg">Work Focus</label>

                    <p className="mb-4 text-gray-600 text-sm sm:text-md">Which area best describes your role?</p>

                    <Select onValueChange={(value) => setField("workFocus", value)} value={workFocus}>
                        <SelectTrigger className="w-full sm:w-[240px]">
                            <SelectValue placeholder="Select a focus" />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="Business Operations">Business Operations</SelectItem>

                            <SelectItem value="Entrepreneurship">Entrepreneurship</SelectItem>

                            <SelectItem value="Project Management">Project Management</SelectItem>

                            <SelectItem value="Executive Management">Executive Management</SelectItem>

                            <SelectItem value="Consulting">Consulting</SelectItem>

                            <SelectItem value="Sales">Sales</SelectItem>

                            <SelectItem value="Marketing">Marketing</SelectItem>

                            <SelectItem value="Finance">Finance</SelectItem>

                            <SelectItem value="IT">IT</SelectItem>

                            <SelectItem value="Executive Assistant">Executive Assistant</SelectItem>

                            <SelectItem value="Chief of Staff">Chief of Staff</SelectItem>

                            <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                    </Select>

                    {errors.workFocus && <p className="mt-1 text-red-500 text-sm">{errors.workFocus}</p>}
                </div>

                {/* Footer */}
                <div className="mt-8 flex flex-col gap-4 sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-gray-500 text-sm">Step 1 of 3</div>

                    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
                        <Button
                            className="w-full sm:w-auto"
                            onClick={() => {
                                router.push("/workspace");
                            }}
                            variant="outline"
                        >
                            Personalise Later
                        </Button>

                        <Button className="w-full sm:w-auto" onClick={validateAndContinue}>
                            Continue to Preferences
                        </Button>
                    </div>
                </div>
            </section>
        </MaxWidthWrapper>
    );
}
