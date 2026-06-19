"use client";

import { AlertTriangle, ArrowLeft, CheckCircle2, ExternalLink, Loader2, Play } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import type { WorkflowMode } from "../hooks/use-workflow-generator";
import { useWorkflowGenerator } from "../hooks/use-workflow-generator";
import type { WorkflowActivation } from "../schema/activation.schema";
import WorkflowCanvas from "./workflow-canvas";
import WorkflowPromptPanel from "./workflow-prompt-panel";

export interface ConnectedApp {
    color: string;
    name: string;
}

export interface WorkflowStudioConfig {
    /** Pill label above the heading, e.g. "Instant Workflow". */
    badge: string;
    /** Subtitle inside the builder card. */
    builderSubtitle: string;
    /** Apps shown in the "Connected apps" row. */
    connectedApps: readonly ConnectedApp[];
    /** One-paragraph lede under the heading. */
    description: string;
    /** Example prompts shown as quick-fill chips. */
    examples: readonly string[];
    /** Generation mode - selects the backend template. */
    mode: WorkflowMode;
    /** Placeholder shown in the generation prompt. */
    promptPlaceholder: string;
    /** Main heading. */
    title: string;
}

/**
 * Shared studio used by both the Instant Workflow and Policy-Governed
 * Workflows pages. All generation/activation logic lives here; pages only
 * pass copy + mode via `config`, keeping the two pages DRY.
 */
export default function WorkflowStudio({ config }: { config: WorkflowStudioConfig }) {
    const router = useRouter();
    const { status, workflow, error, generate, reset } = useWorkflowGenerator(config.mode);
    const [prompt, setPrompt] = useState("");
    const [activating, setActivating] = useState(false);
    const [activation, setActivation] = useState<WorkflowActivation | null>(null);
    // Marks how many leading steps have run; drives the green checkmarks.
    const [activeIndex, setActiveIndex] = useState(0);

    const stepCount = workflow?.steps?.length ?? 0;
    const canActivate = status === "done" && !!workflow?.name && stepCount > 0;
    const hasWorkflow = status === "streaming" || stepCount > 0;

    function handleReset() {
        setActiveIndex(0);
        setActivation(null);
        reset();
    }

    function handleGenerate(nextPrompt: string) {
        setActiveIndex(0);
        setActivation(null);
        generate(nextPrompt);
    }

    async function handleActivate() {
        if (!(canActivate && workflow)) {
            return;
        }
        setActivating(true);
        try {
            const res = await fetch("/api/ai/workflow/activate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ workflow, mode: config.mode }),
            }).catch(() => null);

            if (!res) {
                throw new Error("Activation service is unavailable");
            }

            const result = (await res.json()) as WorkflowActivation | { error?: string };

            if (!res.ok) {
                throw new Error("error" in result && result.error ? result.error : `Activation failed (${res.status})`);
            }

            const activationResult = result as WorkflowActivation;
            setActivation(activationResult);

            if (activationResult.status === "blocked") {
                toast.error("Policy checks need attention before activation");
                return;
            }

            setActiveIndex(stepCount);
            toast.success(`"${workflow.name}" activated`);
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Could not activate workflow");
        } finally {
            setActivating(false);
        }
    }

    return (
        <div className="flex h-screen flex-col bg-gray-50">
            <header className="flex h-12 shrink-0 items-center px-3 sm:px-4">
                <button
                    aria-label="Back to workspace"
                    className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-gray-500 text-sm hover:bg-gray-100"
                    onClick={() => router.push("/workspace")}
                    type="button"
                >
                    <ArrowLeft size={16} />
                    Workspace
                </button>
            </header>

            <div className="min-h-0 flex-1 overflow-y-auto">
                <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 py-5 md:grid-cols-2 md:gap-12 md:py-12">
                    {/* Left: explanation, examples, connected apps */}
                    <div className="md:pt-6">
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 font-medium text-green-700 text-xs">
                            {config.badge}
                        </div>
                        <h1 className="mt-3 font-bold text-2xl text-gray-900 tracking-tight md:mt-4 md:text-3xl">
                            {config.title}
                        </h1>
                        <p className="mt-2 max-w-md text-gray-600 text-sm leading-relaxed md:mt-3">
                            {config.description}
                        </p>

                        <div className="mt-5 md:mt-7">
                            <p className="font-medium text-gray-500 text-xs uppercase tracking-wide">Try an example</p>
                            <div className="mt-2.5 flex flex-wrap gap-2">
                                {config.examples.map((example) => (
                                    <button
                                        className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-gray-700 text-xs transition-colors hover:border-green-300 hover:bg-green-50 disabled:opacity-50"
                                        disabled={status === "streaming"}
                                        key={example}
                                        onClick={() => setPrompt(example)}
                                        type="button"
                                    >
                                        {example}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="mt-5 md:mt-7">
                            <p className="font-medium text-gray-500 text-xs uppercase tracking-wide">Connected apps</p>
                            <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0">
                                {config.connectedApps.map((app) => (
                                    <span
                                        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-gray-200 bg-white px-2.5 py-1 text-gray-600 text-xs"
                                        key={app.name}
                                    >
                                        <span className={cn("size-1.5 rounded-full", app.color)} />
                                        {app.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: the workflow builder card */}
                    <div className="md:w-full md:max-w-[600px] md:justify-self-center">
                        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
                            <h2 className="font-semibold text-gray-900 text-sm">Workflow Builder</h2>
                            <p className="mt-0.5 text-gray-500 text-xs">{config.builderSubtitle}</p>

                            <div className="mt-3 sm:mt-4">
                                <WorkflowPromptPanel
                                    onChange={setPrompt}
                                    onGenerate={handleGenerate}
                                    onReset={handleReset}
                                    placeholder={config.promptPlaceholder}
                                    status={status}
                                    value={prompt}
                                />
                            </div>

                            {error ? (
                                <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-red-700 text-sm">
                                    <AlertTriangle size={16} />
                                    {error}
                                </div>
                            ) : null}

                            {hasWorkflow ? (
                                <>
                                    <div className="mt-4 flex items-center justify-between gap-2 sm:mt-5">
                                        <p className="min-w-0 truncate font-semibold text-base text-gray-900">
                                            {workflow?.name ?? "Generating workflow..."}
                                        </p>
                                        {canActivate ? (
                                            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 font-medium text-[11px] text-green-700">
                                                <span className="size-1.5 rounded-full bg-green-500" />
                                                Ready - {stepCount} steps
                                            </span>
                                        ) : status === "streaming" ? (
                                            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 font-medium text-[11px] text-amber-700">
                                                <span className="size-1.5 animate-pulse rounded-full bg-amber-500" />
                                                Generating...
                                            </span>
                                        ) : null}
                                    </div>
                                    <div className="mt-3">
                                        <WorkflowCanvas activeIndex={activeIndex} status={status} workflow={workflow} />
                                    </div>

                                    {canActivate ? (
                                        <button
                                            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3.5 font-semibold text-base text-white shadow-sm transition-colors hover:bg-green-700 disabled:opacity-70"
                                            disabled={
                                                activating ||
                                                activation?.status === "activated" ||
                                                activeIndex >= stepCount
                                            }
                                            onClick={handleActivate}
                                            type="button"
                                        >
                                            {activating ? (
                                                <Loader2 className="animate-spin" size={18} />
                                            ) : (
                                                <Play fill="currentColor" size={16} />
                                            )}
                                            {activeIndex >= stepCount
                                                ? "Activated"
                                                : activating
                                                  ? "Activating..."
                                                  : "Activate"}
                                        </button>
                                    ) : null}

                                    {activation ? (
                                        <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50 p-3">
                                            <div className="flex items-start gap-2">
                                                {activation.status === "activated" ? (
                                                    <CheckCircle2
                                                        aria-hidden="true"
                                                        className="mt-0.5 size-4 shrink-0 text-green-600"
                                                    />
                                                ) : (
                                                    <AlertTriangle
                                                        aria-hidden="true"
                                                        className="mt-0.5 size-4 shrink-0 text-amber-600"
                                                    />
                                                )}
                                                <div className="min-w-0 flex-1">
                                                    <p className="font-semibold text-gray-900 text-sm">
                                                        {activation.status === "activated"
                                                            ? "Workflow activated"
                                                            : "Activation blocked"}
                                                    </p>
                                                    <p className="mt-0.5 text-gray-500 text-xs">
                                                        Run ID {activation.id}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="mt-3 space-y-1.5">
                                                {activation.checks.map((check) => (
                                                    <div className="flex items-start gap-2 text-xs" key={check.id}>
                                                        <span
                                                            className={cn(
                                                                "mt-1 size-1.5 shrink-0 rounded-full",
                                                                check.status === "passed" && "bg-green-500",
                                                                check.status === "warning" && "bg-amber-500",
                                                                check.status === "failed" && "bg-red-500"
                                                            )}
                                                        />
                                                        <p className="min-w-0 text-gray-600">
                                                            <span className="font-medium text-gray-800">
                                                                {check.label}:
                                                            </span>{" "}
                                                            {check.detail}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>

                                            <a
                                                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 font-medium text-gray-700 text-xs transition-colors hover:bg-gray-100"
                                                href={activation.handoff.href}
                                                rel="noopener"
                                                target="_blank"
                                            >
                                                {activation.handoff.label}
                                                <ExternalLink aria-hidden="true" className="size-3.5" />
                                            </a>
                                        </div>
                                    ) : null}
                                </>
                            ) : (
                                <div className="mt-5 flex flex-col items-center justify-center rounded-xl border border-gray-100 border-dashed py-10 text-center sm:mt-6 sm:py-12">
                                    <p className="max-w-xs text-gray-400 text-sm">
                                        Your generated workflow will appear here. Describe a task or pick an example to
                                        get started.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
