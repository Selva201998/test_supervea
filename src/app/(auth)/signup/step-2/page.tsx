// app/(auth)/signup/step-2/page.tsx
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

const TOOLS = [
  "Google Calendar",
  "Microsoft Outlook",
  "Email (Gmail or Outlook)",
  "Travel and Itinerary Management",
];

const TONES = [
  "Formal and Concise",
  "Analytical and Strategic",
  "Supportive and Collaborative",
];

export default function Step2Page() {
  const router = useRouter();
  const tone = useSignupStore((s) => s.tone);
  const connectedTools = useSignupStore((s) => s.connectedTools);
  const setField = useSignupStore((s) => s.setField);
  const toggleTool = useSignupStore((s) => s.toggleTool);

  const [errors, setErrors] = useState<{ tone?: string }>({});

  const validateAndContinue = () => {
    const err: typeof errors = {};
    if (!tone) err.tone = "Choose a communication tone";
    setErrors(err);
    if (Object.keys(err).length === 0) {
      router.push("/signup/step-3");
    }
  };

  return (
    <MaxWidthWrapper className="mb-10 flex w-full items-center justify-center p-4">
      <section className="w-full bg-white rounded-2xl px-8 py-10 shadow">
        <div className="mb-4">
          <h1 className="mx-auto text-balance font-medium text-2xl">
            Set Your Preferences
          </h1>
          <p className="text-sm text-gray-600 mt-2">
            Define how you prefer to interact with your executive assistant.
          </p>
        </div>

        <div className="mb-6 w-64">
          <Select
            value={tone}
            onValueChange={(value) => setField("tone", value)}
          >
            <SelectTrigger className="w-[280px]">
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

        <div className="mb-6 mt-5">
          <label className="block text-lg font-medium mb-1">
            Connect Tools (optional)
          </label>
          <div className="grid gap-2">
            {TOOLS.map((tool) => (
              <div className="flex items-center" key={tool}>
                <Checkbox
                  id={tool}
                  checked={connectedTools.includes(tool)}
                  onCheckedChange={() => toggleTool(tool)}
                />
                <Label htmlFor={tool} className="pl-2 font-normal mt-0.5">
                  <span className="text-sm">{tool}</span>
                </Label>
              </div>
            ))}
          </div>
          <div className="text-sm text-gray-500 mt-2">
            You can connect or update these later from your dashboard.
          </div>
        </div>

        <div className="flex items-center justify-between mt-10">
          <div className="text-sm text-gray-500">Step 2 of 3</div>
          <div className="flex gap-6">
            <Button
              variant="outline"
              onClick={() => router.push("/signup/step-1")}
            >
              Back
            </Button>
            <Button
              className="bg-primary text-white px-4 py-2 rounded"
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
