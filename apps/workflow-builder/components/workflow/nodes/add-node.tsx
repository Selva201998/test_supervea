"use client";

import type { NodeProps } from "@xyflow/react";
import { useSetAtom } from "jotai";
import { ArrowRight, LayoutTemplate, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  aiPromptDraftAtom,
  isTemplatePanelOpenAtom,
} from "@/lib/workflow-store";

interface AddNodeData {
  onClick?: () => void;
}

const PROMPT_CHIPS = [
  "Summarize new emails and save insights to PostgreSQL",
  "Analyze customer feedback and send sentiment to Slack",
  "When a webhook fires, summarize payload and notify the team",
  "Qualify new leads with AI and route high-priority leads",
] as const;

export function AddNode({ data }: NodeProps & { data?: AddNodeData }) {
  const setAiPromptDraft = useSetAtom(aiPromptDraftAtom);
  const setIsTemplatePanelOpen = useSetAtom(isTemplatePanelOpenAtom);

  return (
    <div className="nodrag nopan flex w-[min(46rem,calc(100vw-2rem))] flex-col items-center gap-3 sm:gap-4">
      <section className="w-full overflow-hidden rounded-2xl border border-border/80 bg-background/95 p-6 text-center shadow-2xl shadow-black/5 backdrop-blur-md sm:p-9">
        <h1 className="mx-auto max-w-xl font-semibold text-2xl tracking-tight sm:text-4xl">
          Build AI workflows in minutes
        </h1>
        <p className="mx-auto mt-3 max-w-[34rem] text-muted-foreground text-sm leading-6 sm:text-base">
          Describe your automation in plain English, choose a template, or start
          from scratch.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
          <Button
            className="h-10 px-5 shadow-lg"
            onClick={data?.onClick}
            type="button"
          >
            <Plus aria-hidden="true" className="size-4" />
            Create Workflow
          </Button>
          <Button
            className="h-10 border bg-background/80 px-5"
            onClick={() => setIsTemplatePanelOpen(true)}
            type="button"
            variant="outline"
          >
            <LayoutTemplate aria-hidden="true" className="size-4" />
            Browse Templates
          </Button>
        </div>

        <p className="mx-auto mt-5 max-w-[32rem] text-muted-foreground text-xs leading-5 sm:text-sm">
          No coding required. Connect apps, AI models, APIs, and databases.
        </p>
      </section>

      <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2">
        {PROMPT_CHIPS.map((prompt) => (
          <button
            className="group flex min-h-12 items-center justify-between gap-3 rounded-lg border border-border/80 bg-background/90 px-3.5 py-2.5 text-left text-[13px] text-muted-foreground shadow-sm backdrop-blur transition-colors hover:border-border hover:bg-secondary hover:text-foreground"
            key={prompt}
            onClick={() => setAiPromptDraft(prompt)}
            type="button"
          >
            <span className="leading-5">{prompt}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 shrink-0 opacity-40 transition-opacity group-hover:opacity-80"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
