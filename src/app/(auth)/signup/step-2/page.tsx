"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
import { MultiSelect } from "@/components/multi-select";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSignupStore } from "@/store/signup-store";

const TOOLS = ["Google Calendar", "Microsoft Outlook", "Email (Gmail)", "Travel and Itinerary Management"];

const TONES = ["Formal and Concise", "Analytical and Strategic", "Supportive and Collaborative"];

const groupedOptions = [
    {
        heading: "Communication and Collaboration",
        options: [
            { value: "Slack", label: "Slack" },
            { value: "Microsoft Teams", label: "Microsoft Teams" },
            { value: "ClickUp", label: "ClickUp" },
            { value: "Jira", label: "Jira" },
        ],
    },
    {
        heading: "CRM",
        options: [
            { value: "Pipedrive", label: "Pipedrive" },
            { value: "HubSpot", label: "HubSpot" },
            { value: "Salesforce", label: "Salesforce" },
            { value: "Attio", label: "Attio" },
        ],
    },
    {
        heading: "E-Commerce",
        options: [{ value: "Shopify", label: "Shopify" }],
    },
    {
        heading: "Accounting and BI",
        options: [
            { value: "QuickBooks", label: "QuickBooks" },
            { value: "Xero", label: "Xero" },
            { value: "PowerBI", label: "PowerBI" },
            { value: "Tableau", label: "Tableau" },
        ],
    },
    {
        heading: "ERP and Workforce",
        options: [
            { value: "Workday", label: "Workday" },
            { value: "Ramp", label: "Ramp" },
        ],
    },
];

export default function Step2Page() {
    const router = useRouter();

    const tone = useSignupStore((s) => s.tone);
    const connectedTools = useSignupStore((s) => s.connectedTools);

    const setField = useSignupStore((s) => s.setField);
    const toggleTool = useSignupStore((s) => s.toggleTool);

    const value = useSignupStore((s) => s.connectedOptionalTools);
    const setValue = useSignupStore((s) => s.setConnectedOptionalTools);

    const [errors, setErrors] = useState<{
        tone?: string;
    }>({});

    const validateAndContinue = () => {
        const err: typeof errors = {};

        if (!tone) {
            err.tone = "Choose a communication tone";
        }

        setErrors(err);

        if (Object.keys(err).length === 0) {
            router.push("/signup/step-3");
        }
    };

    return (
        <MaxWidthWrapper className="mb-10 flex w-full items-center justify-center p-3 sm:p-4">
            <section className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white px-4 py-6 shadow sm:px-6 sm:py-8 md:px-8 md:py-10">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="break-words font-medium text-2xl sm:text-3xl">Set Your Preferences</h1>

                    <p className="mt-2 break-words text-gray-600 text-sm sm:text-md">
                        Define how you prefer to interact with Supervea.
                    </p>
                </div>

                {/* Tone */}
                <div className="mb-6 w-full max-w-md">
                    <label className="mb-3 block font-medium text-base sm:text-lg">Communication Tone</label>

                    <Select onValueChange={(value) => setField("tone", value)} value={tone}>
                        <SelectTrigger className="w-full sm:w-[330px]">
                            <SelectValue placeholder="Select a focus" />
                        </SelectTrigger>

                        <SelectContent>
                            {TONES.map((t) => (
                                <SelectItem key={t} value={t}>
                                    {t}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {errors.tone && <p className="mt-1 text-red-500 text-sm">{errors.tone}</p>}
                </div>

                {/* Connect Tools */}
                <div className="mt-5 mb-6">
                    <label className="mb-1 block font-medium text-base sm:text-lg">Connect Tools (optional)</label>

                    <p className="mb-4 break-words text-gray-600 text-sm sm:text-md">
                        Define how you prefer to interact with Supervea. You can connect essential tools now or complete
                        these configurations later in your dashboard.
                    </p>

                    <div className="grid gap-3">
                        {TOOLS.map((tool) => (
                            <div className="flex min-w-0 items-start" key={tool}>
                                <Checkbox
                                    checked={connectedTools.includes(tool)}
                                    id={tool}
                                    onCheckedChange={() => toggleTool(tool)}
                                />

                                <Label className="min-w-0 cursor-pointer pl-3 font-normal leading-6" htmlFor={tool}>
                                    <span className="break-words text-sm sm:text-md">{tool}</span>
                                </Label>
                            </div>
                        ))}
                    </div>

                    <div className="mt-3 break-words text-gray-600 text-sm sm:text-md">
                        You can connect or update these later from your dashboard.
                    </div>

                    {/* Additional Tools */}
                    <div className="mt-6 w-full max-w-md space-y-6">
                        <div>
                            <label className="mb-3 block font-medium text-base sm:text-lg">
                                Additional Tools (optional)
                            </label>

                            <div className="w-full min-w-0">
                                <MultiSelect groups={groupedOptions} onChange={setValue} value={value} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-8 flex flex-col gap-4 sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-gray-500 text-sm">Step 2 of 3</div>

                    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
                        <Button
                            className="w-full sm:w-auto"
                            onClick={() => router.push("/signup/step-1")}
                            variant="outline"
                        >
                            Back
                        </Button>

                        <Button
                            className="w-full rounded bg-primary px-4 py-2 text-white sm:w-auto"
                            onClick={validateAndContinue}
                        >
                            Continue to Activation
                        </Button>
                    </div>
                </div>
            </section>
        </MaxWidthWrapper>
    );
}
