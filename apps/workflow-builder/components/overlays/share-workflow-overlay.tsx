"use client";

import {
  CalendarClock,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Link2,
  Mail,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Overlay } from "./overlay";
import { useOverlay } from "./overlay-provider";
import type { OverlayComponentProps } from "./types";

type ShareWorkflowOverlayProps = OverlayComponentProps<{
  workflowName: string;
}>;

type QuickShareOption = {
  id: "link" | "email" | "image" | "pdf";
  label: string;
  description: string;
  icon: LucideIcon;
};

const WORKFLOW_SUFFIX_REGEX = /\s+Workflow$/i;

const QUICK_SHARE_OPTIONS: QuickShareOption[] = [
  {
    id: "link",
    label: "Copy Link",
    description: "Secure shareable URL",
    icon: Link2,
  },
  {
    id: "email",
    label: "Email PDF",
    description: "Recommended",
    icon: Mail,
  },
  {
    id: "image",
    label: "Export as Image",
    description: "Presentation-ready PNG",
    icon: ImageIcon,
  },
  {
    id: "pdf",
    label: "Export PDF",
    description: "Detailed stakeholder packet",
    icon: FileText,
  },
];

function getDisplayName(workflowName: string) {
  return workflowName.replace(WORKFLOW_SUFFIX_REGEX, "");
}

export function ShareWorkflowOverlay({
  overlayId,
  workflowName,
}: ShareWorkflowOverlayProps) {
  const { closeAll } = useOverlay();
  const displayName = getDisplayName(workflowName || "Workflow");
  const [selectedOption, setSelectedOption] =
    useState<QuickShareOption["id"]>("email");
  const [to, setTo] = useState("");
  const [cc, setCc] = useState("");
  const [subject, setSubject] = useState(`${displayName} Workflow - Supervea`);
  const [message, setMessage] = useState(
    "Hi, here's the new automated workflow for handling customer feedback. It celebrates positive responses and sends helpful replies automatically.",
  );
  const [includeDiagram, setIncludeDiagram] = useState(true);
  const [includeExplanation, setIncludeExplanation] = useState(true);
  const [includePrompts, setIncludePrompts] = useState(true);
  const [includeImpact, setIncludeImpact] = useState(true);
  const [shareWithTeam, setShareWithTeam] = useState(false);
  const [passwordProtect, setPasswordProtect] = useState(false);
  const [expirationDate, setExpirationDate] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Shareable link copied");
    } catch {
      toast.error("Could not copy shareable link");
    }
  };

  const handleQuickOption = async (optionId: QuickShareOption["id"]) => {
    setSelectedOption(optionId);

    if (optionId === "link") {
      await handleCopyLink();
      return;
    }

    if (optionId === "image") {
      toast.success("Image export is ready to connect");
      return;
    }

    if (optionId === "pdf") {
      toast.success("PDF export is ready to connect");
    }
  };

  const handleShareViaEmail = () => {
    const target = to.trim();
    if (!target) {
      toast.error("Add an email recipient first");
      return;
    }

    toast.success("Email PDF settings saved for sharing");
    closeAll();
  };

  return (
    <Overlay
      actions={[
        { label: "Cancel", variant: "outline", onClick: closeAll },
        { label: "Share via Email", onClick: handleShareViaEmail },
      ]}
      className="max-h-[84vh]"
      description="Prepare a non-technical handoff with the canvas, step explanation, prompts, and business impact."
      overlayId={overlayId}
      title={`Share "${displayName}" Workflow`}
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-full bg-slate-950 font-semibold text-white text-xs dark:bg-white dark:text-slate-950">
              1
            </span>
            <h3 className="font-semibold text-sm">Quick Share Options</h3>
          </div>
          <div className="space-y-2">
            {QUICK_SHARE_OPTIONS.map((option) => {
              const Icon = option.icon;
              const isSelected = selectedOption === option.id;

              return (
                <button
                  aria-pressed={isSelected}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg border bg-background px-3 py-2.5 text-left shadow-sm transition-colors hover:bg-muted/60",
                    isSelected && "border-slate-950 bg-muted dark:border-white",
                  )}
                  key={option.id}
                  onClick={async () => {
                    await handleQuickOption(option.id);
                  }}
                  type="button"
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-sm">
                      {option.label}
                    </span>
                    <span className="block text-muted-foreground text-xs">
                      {option.description}
                    </span>
                  </span>
                  {isSelected && (
                    <CheckCircle2
                      aria-hidden="true"
                      className="size-4 text-emerald-600"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-full bg-slate-950 font-semibold text-white text-xs dark:bg-white dark:text-slate-950">
              2
            </span>
            <h3 className="font-semibold text-sm">Email PDF Settings</h3>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="share-to">To</Label>
              <Input
                id="share-to"
                onChange={(event) => setTo(event.target.value)}
                placeholder="email@company.com"
                type="email"
                value={to}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="share-cc">CC</Label>
              <Input
                id="share-cc"
                onChange={(event) => setCc(event.target.value)}
                placeholder="Optional"
                type="email"
                value={cc}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="share-subject">Subject</Label>
            <Input
              id="share-subject"
              onChange={(event) => setSubject(event.target.value)}
              value={subject}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="share-message">Message</Label>
            <textarea
              className="min-h-24 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
              id="share-message"
              onChange={(event) => setMessage(event.target.value)}
              value={message}
            />
          </div>

          <div className="space-y-2">
            <label
              className="flex items-center gap-2 text-sm"
              htmlFor="diagram"
            >
              <Checkbox
                checked={includeDiagram}
                id="diagram"
                onCheckedChange={(checked) =>
                  setIncludeDiagram(checked === true)
                }
              />
              Numbered step diagram
            </label>
            <label
              className="flex items-center gap-2 text-sm"
              htmlFor="explanation"
            >
              <Checkbox
                checked={includeExplanation}
                id="explanation"
                onCheckedChange={(checked) =>
                  setIncludeExplanation(checked === true)
                }
              />
              Full plain-English explanation
            </label>
            <label
              className="flex items-center gap-2 text-sm"
              htmlFor="prompts"
            >
              <Checkbox
                checked={includePrompts}
                id="prompts"
                onCheckedChange={(checked) =>
                  setIncludePrompts(checked === true)
                }
              />
              Predefined prompts used
            </label>
            <label className="flex items-center gap-2 text-sm" htmlFor="impact">
              <Checkbox
                checked={includeImpact}
                id="impact"
                onCheckedChange={(checked) =>
                  setIncludeImpact(checked === true)
                }
              />
              Business impact metrics
            </label>
          </div>

          <div className="space-y-2 border-t pt-3">
            <h3 className="font-semibold text-sm">Advanced</h3>
            <label
              className="flex items-center gap-2 text-sm"
              htmlFor="share-team"
            >
              <Checkbox
                checked={shareWithTeam}
                id="share-team"
                onCheckedChange={(checked) =>
                  setShareWithTeam(checked === true)
                }
              />
              <Users
                aria-hidden="true"
                className="size-4 text-muted-foreground"
              />
              Share with team
            </label>
            <label
              className="flex items-center gap-2 text-sm"
              htmlFor="password-protect"
            >
              <Checkbox
                checked={passwordProtect}
                id="password-protect"
                onCheckedChange={(checked) =>
                  setPasswordProtect(checked === true)
                }
              />
              <ShieldCheck
                aria-hidden="true"
                className="size-4 text-muted-foreground"
              />
              Password protect
            </label>
            <label
              className="flex items-center gap-2 text-sm"
              htmlFor="expiration-date"
            >
              <Checkbox
                checked={expirationDate}
                id="expiration-date"
                onCheckedChange={(checked) =>
                  setExpirationDate(checked === true)
                }
              />
              <CalendarClock
                aria-hidden="true"
                className="size-4 text-muted-foreground"
              />
              Set expiration date
            </label>
          </div>
        </section>
      </div>
    </Overlay>
  );
}
