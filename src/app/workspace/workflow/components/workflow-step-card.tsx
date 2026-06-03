"use client";

import { Check, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import type { WorkflowStep } from "../schema/workflow.schema";
import { getIntegrationMeta } from "./integration-meta";

/** Visual state of a single step in the runnable stack. */
export type StepState = "pending" | "active" | "done";

type WorkflowStepCardProps = {
  step: Partial<WorkflowStep>;
  index: number;
  state: StepState;
  onOpenMenu?: (index: number) => void;
};

export default function WorkflowStepCard({
  step,
  index,
  state,
  onOpenMenu,
}: WorkflowStepCardProps) {
  const meta = getIntegrationMeta(step.integration);
  const Icon = meta.icon;
  const isActive = state === "active";
  const isDone = state === "done";

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-all",
        isActive
          ? "bg-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.18)] ring-1 ring-black/5"
          : "bg-gray-100/70"
      )}
    >
      {/* Icon tile */}
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gray-200/80 text-gray-700">
        <Icon size={20} />
      </div>

      {/* Title (+ optional description on the active card) */}
      <div className="min-w-0 flex-1">
        <h4 className="line-clamp-2 font-semibold text-[15px] text-gray-900 leading-snug sm:text-[16px]">
          {step.title ?? "…"}
        </h4>
        {isActive && step.description ? (
          <p className="mt-0.5 line-clamp-2 text-gray-500 text-xs">
            {step.description}
          </p>
        ) : null}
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
