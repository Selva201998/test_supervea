"use client";

import { AlertTriangle, ArrowLeft, Loader2, Play, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import WorkflowCanvas from "./components/workflow-canvas";
import WorkflowPromptPanel from "./components/workflow-prompt-panel";
import { useWorkflowGenerator } from "./hooks/use-workflow-generator";

const EXAMPLE_PROMPTS = [
  "Create a weekly meeting agenda",
  "Create a monthly business review",
  "Summarize my unread emails and save notes to Notion",
] as const;

const CONNECTED_APPS = [
  { name: "Gmail", color: "bg-red-500" },
  { name: "Calendar", color: "bg-blue-500" },
  { name: "Slack", color: "bg-violet-500" },
  { name: "Notion", color: "bg-neutral-700" },
  { name: "Jira", color: "bg-sky-500" },
] as const;

export default function InstantWorkflowPage() {
  const router = useRouter();
  const { status, workflow, error, generate, reset } = useWorkflowGenerator();
  const [prompt, setPrompt] = useState("");
  const [activating, setActivating] = useState(false);
  // Marks how many leading steps have run; drives the green checkmarks.
  const [activeIndex, setActiveIndex] = useState(0);

  const stepCount = workflow?.steps?.length ?? 0;
  const canActivate = status === "done" && !!workflow?.name && stepCount > 0;
  const hasWorkflow = status === "streaming" || stepCount > 0;

  function handleReset() {
    setActiveIndex(0);
    reset();
  }

  async function handleActivate() {
    if (!(canActivate && workflow)) {
      return;
    }
    setActivating(true);
    try {
      // Backend contract: POST /api/ai/workflow/activate
      // (mock-friendly — see WORKFLOW_ASSISTANT.md). Until the backend
      // route exists this resolves optimistically so the flow is demoable.
      const res = await fetch("/api/ai/workflow/activate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workflow }),
      }).catch(() => null);

      if (res && !res.ok) {
        throw new Error(`Activation failed (${res.status})`);
      }
      // Mark every step complete so the stack fills with checkmarks.
      setActiveIndex(stepCount);
      toast.success(`"${workflow.name}" activated`);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not activate workflow"
      );
    } finally {
      setActivating(false);
    }
  }

  return (
    <div className="flex h-screen flex-col bg-gray-50">
      {/* Slim header */}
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

      {/* Two-column on desktop, stacked on mobile */}
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 py-5 md:grid-cols-2 md:gap-12 md:py-12">
          {/* Left: feature explanation, examples, connected apps */}
          <div className="md:pt-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 font-medium text-green-700 text-xs">
              <Sparkles size={13} />
              Instant Workflow
            </div>
            <h1 className="mt-3 font-bold text-2xl text-gray-900 tracking-tight md:mt-4 md:text-3xl">
              Instant workflows for your business
            </h1>
            <p className="mt-2 max-w-md text-gray-600 text-sm leading-relaxed md:mt-3">
              Describe what you need in plain language and Supervea instantly
              creates and runs the workflow for you. No manual coordination, no
              complex setup — just intelligent automations that turn
              instructions into real operational outcomes.
            </p>

            <div className="mt-5 md:mt-7">
              <p className="font-medium text-gray-500 text-xs uppercase tracking-wide">
                Try an example
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {EXAMPLE_PROMPTS.map((example) => (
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
              <p className="font-medium text-gray-500 text-xs uppercase tracking-wide">
                Connected apps
              </p>
              {/* Horizontally scrollable on mobile, wraps on desktop. */}
              <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0">
                {CONNECTED_APPS.map((app) => (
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
              <h2 className="font-semibold text-gray-900 text-sm">
                Workflow Builder
              </h2>
              <p className="mt-0.5 text-gray-500 text-xs">
                Describe what you need and Supervea builds the workflow.
              </p>

              <div className="mt-3 sm:mt-4">
                <WorkflowPromptPanel
                  onChange={setPrompt}
                  onGenerate={generate}
                  onReset={handleReset}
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
                      {workflow?.name ?? "Generating workflow…"}
                    </p>
                    {canActivate ? (
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 font-medium text-[11px] text-green-700">
                        <span className="size-1.5 rounded-full bg-green-500" />
                        Ready · {stepCount} steps
                      </span>
                    ) : status === "streaming" ? (
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 font-medium text-[11px] text-amber-700">
                        <span className="size-1.5 animate-pulse rounded-full bg-amber-500" />
                        Generating…
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-3">
                    <WorkflowCanvas
                      activeIndex={activeIndex}
                      status={status}
                      workflow={workflow}
                    />
                  </div>

                  {canActivate ? (
                    // ~20px gap between the last step and the button.
                    <button
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3.5 font-semibold text-base text-white shadow-sm transition-colors hover:bg-green-700 disabled:opacity-70"
                      disabled={activating || activeIndex >= stepCount}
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
                          ? "Activating…"
                          : "Activate"}
                    </button>
                  ) : null}
                </>
              ) : (
                <div className="mt-5 flex flex-col items-center justify-center rounded-xl border border-gray-100 border-dashed py-10 text-center sm:mt-6 sm:py-12">
                  <p className="max-w-xs text-gray-400 text-sm">
                    Your generated workflow will appear here. Describe a task or
                    pick an example to get started.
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
