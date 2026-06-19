"use client";

import { Check, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import type { WorkflowStep } from "../schema/workflow.schema";
import { getIntegrationMeta } from "./integration-meta";

/** Visual state of a single step in the runnable stack. */
export type StepState = "pending" | "active" | "done";

interface WorkflowStepCardProps {
    index: number;
    onOpenMenu?: (index: number) => void;
    state: StepState;
    step: Partial<WorkflowStep>;
}

/** Sub-label under the title: type for trigger/condition, otherwise the app. */
function stepSubLabel(step: Partial<WorkflowStep>, integrationLabel: string) {
    if (step.kind === "trigger") {
        return "Trigger";
    }
    if (step.kind === "condition") {
        return "Condition";
    }
    if (step.kind === "delay") {
        return "Delay";
    }
    return integrationLabel;
}

export default function WorkflowStepCard({ step, index, state, onOpenMenu }: WorkflowStepCardProps) {
    const meta = getIntegrationMeta(step.integration);
    const Icon = meta.icon;
    const isActive = state === "active";
    const isDone = state === "done";
    const subLabel = stepSubLabel(step, meta.label);

    return (
        <div
            className={cn(
                "flex items-center gap-3 rounded-2xl border px-3 py-2.5 transition-all duration-200",
                isActive
                    ? "border-black/5 bg-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.18)]"
                    : isDone
                      ? "border-green-100 bg-green-50/40"
                      : "border-transparent bg-gray-100/70"
            )}
        >
            {/* Brand-colored icon tile */}
            <div className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl", meta.className)}>
                <Icon size={20} />
            </div>

            {/* Title + integration/type sub-label */}
            <div className="min-w-0 flex-1">
                <h4 className="line-clamp-1 font-semibold text-[15px] text-gray-900 leading-snug sm:text-[16px]">
                    {step.title ?? "…"}
                </h4>
                {isActive && step.description ? (
                    <p className="mt-0.5 line-clamp-2 text-gray-500 text-xs">{step.description}</p>
                ) : (
                    <p className="mt-0.5 font-medium text-[11px] text-gray-400 uppercase tracking-wide">{subLabel}</p>
                )}
            </div>

            {/* Trailing slot: check when done, menu otherwise */}
            <div className="flex size-7 shrink-0 items-center justify-center">
                {isDone ? (
                    <span className="flex size-7 items-center justify-center rounded-full bg-green-600 text-white">
                        <Check size={16} strokeWidth={3} />
                    </span>
                ) : (
                    <button
                        aria-label={`Options for ${step.title ?? "step"}`}
                        className="rounded-full p-1 text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-600"
                        onClick={() => onOpenMenu?.(index)}
                        type="button"
                    >
                        <MoreHorizontal size={20} />
                    </button>
                )}
            </div>
        </div>
    );
}
