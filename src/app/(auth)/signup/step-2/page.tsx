"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useSignupStore } from "@/store/signup-store";
import { MaxWidthWrapper } from "@/components/common/max-width-wrapper";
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
import { MultiSelect } from "@/components/multi-select";

const TOOLS = [
  "Google Calendar",
  "Microsoft Outlook",
  "Email (Gmail)",
  "Travel and Itinerary Management",
];

const TONES = [
  "Formal and Concise",
  "Analytical and Strategic",
  "Supportive and Collaborative",
];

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

    if (!tone) err.tone = "Choose a communication tone";

    setErrors(err);

    if (Object.keys(err).length === 0) {
      router.push("/signup/step-3");
    }
  };

  return (
    <MaxWidthWrapper className="mb-10 flex w-full items-center justify-center p-3 sm:p-4">
      <section className="w-full max-w-4xl bg-white rounded-2xl px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-10 shadow overflow-hidden">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-medium break-words">
            Set Your Preferences
          </h1>

          <p className="text-sm sm:text-md text-gray-600 mt-2 break-words">
            Define how you prefer to interact with your executive assistant.
          </p>
        </div>

        {/* Tone */}
        <div className="mb-6 w-full max-w-md">
          <label className="block text-base sm:text-lg font-medium mb-3">
            Communication Tone
          </label>

          <Select
            value={tone}
            onValueChange={(value) => setField("tone", value)}
          >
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

          {errors.tone && (
            <p className="text-red-500 text-sm mt-1">{errors.tone}</p>
          )}
        </div>

        {/* Connect Tools */}
        <div className="mb-6 mt-5">
          <label className="block text-base sm:text-lg font-medium mb-1">
            Connect Tools (optional)
          </label>

          <p className="text-gray-600 text-sm sm:text-md mb-4 break-words">
            Define how you prefer to interact with your executive assistant. You
            can connect essential tools now or complete these configurations
            later in your dashboard.
          </p>

          <div className="grid gap-3">
            {TOOLS.map((tool) => (
              <div className="flex items-start min-w-0" key={tool}>
                <Checkbox
                  id={tool}
                  checked={connectedTools.includes(tool)}
                  onCheckedChange={() => toggleTool(tool)}
                />

                <Label
                  htmlFor={tool}
                  className="pl-3 font-normal leading-6 cursor-pointer min-w-0"
                >
                  <span className="text-sm sm:text-md break-words">{tool}</span>
                </Label>
              </div>
            ))}
          </div>

          <div className="text-sm sm:text-md text-gray-600 mt-3 break-words">
            You can connect or update these later from your dashboard.
          </div>

          {/* Additional Tools */}
          <div className="space-y-6 w-full max-w-md mt-6">
            <div>
              <label className="block text-base sm:text-lg font-medium mb-3">
                Additional Tools (optional)
              </label>

              <div className="w-full min-w-0">
                <MultiSelect
                  groups={groupedOptions}
                  value={value}
                  onChange={setValue}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-8 sm:mt-10">
          <div className="text-sm text-gray-500">Step 2 of 3</div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
            <Button
              variant="outline"
              className="w-full sm:w-auto"
              onClick={() => router.push("/signup/step-1")}
            >
              Back
            </Button>

            <Button
              className="w-full sm:w-auto bg-primary text-white px-4 py-2 rounded"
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
