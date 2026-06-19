import { ArrowDown, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GenerationStatus } from "../hooks/use-workflow-generator";
import type { Workflow } from "../schema/workflow.schema";
import { getIntegrationMeta } from "./integration-meta";
import WorkflowStepCard, { type StepState } from "./workflow-step-card";

interface WorkflowCanvasProps {
    /** Index of the step currently highlighted as "active" (0-based). */
    activeIndex?: number;
    onOpenMenu?: (index: number) => void;
    status: GenerationStatus;
    workflow: Partial<Workflow> | null;
}

/** Down-arrow connector between cards; dashed while the next step streams in. */
function Connector({ dashed }: { dashed?: boolean }) {
    return (
        <div className="flex justify-center py-1">
            <ArrowDown className={cn("text-gray-400", dashed && "opacity-50")} size={18} strokeWidth={2.5} />
        </div>
    );
}

export default function WorkflowCanvas({ workflow, status, activeIndex = 0, onOpenMenu }: WorkflowCanvasProps) {
    const trigger = workflow?.trigger;
    const triggerMeta = getIntegrationMeta(trigger?.integration);
    const TriggerIcon = triggerMeta.icon;
    const steps = workflow?.steps ?? [];
    const isStreaming = status === "streaming";

    function stateForStep(index: number): StepState {
        if (index < activeIndex) {
            return "done";
        }
        if (index === activeIndex) {
            return "active";
        }
        return "pending";
    }

    return (
        <div className="flex flex-col gap-1">
            {/* Trigger card — styled like a step but flagged as the starting event */}
            {trigger ? (
                <>
                    <div className="flex items-center gap-3 rounded-2xl border border-transparent bg-gray-100/70 px-3 py-2.5">
                        <div
                            className={cn(
                                "flex size-11 shrink-0 items-center justify-center rounded-xl",
                                triggerMeta.className
                            )}
                        >
                            <TriggerIcon size={20} />
                        </div>
                        <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1 text-green-600">
                                <Zap size={12} strokeWidth={2.5} />
                                <span className="font-medium text-[10px] uppercase tracking-wide">
                                    {trigger.type ?? "trigger"}
                                </span>
                            </div>
                            <h4 className="truncate font-semibold text-[15px] text-gray-900 leading-tight">
                                {trigger.title ?? "Defining trigger…"}
                            </h4>
                        </div>
                    </div>
                    {steps.length > 0 ? <Connector /> : null}
                </>
            ) : null}

            {/* Steps */}
            {steps.map((step, index) => (
                // Streamed steps have no stable id; index is the only identity here.
                // biome-ignore lint/suspicious/noArrayIndexKey: ordered generated list.
                <div key={index}>
                    {index > 0 ? <Connector /> : null}
                    <WorkflowStepCard
                        index={index}
                        onOpenMenu={onOpenMenu}
                        state={stateForStep(index)}
                        step={step ?? {}}
                    />
                </div>
            ))}

            {isStreaming ? (
                <>
                    <Connector dashed />
                    <div className="flex items-center gap-3 rounded-2xl bg-gray-100/70 px-3 py-2.5 text-gray-400">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gray-200/60">
                            <span className="size-2.5 animate-pulse rounded-full bg-green-500" />
                        </div>
                        <span className="text-sm">Building next step…</span>
                    </div>
                </>
            ) : null}
        </div>
    );
}
