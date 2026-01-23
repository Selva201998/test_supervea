"use client";

import { GenerationStage } from "@tambo-ai/react";
import AIStageIndicator from "./ai-stage-indicator";
import AIResultRenderer from "./ai-result-renderer";

export default function AIPanel({
  stage,
  output,
  onRun,
}: {
  stage: GenerationStage;
  output: any;
  onRun: () => void;
}) {
  return (
    <aside className="w-[360px] border-l bg-background p-4 flex flex-col">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold">AI Assistant</h3>
        <button
          onClick={onRun}
          className="rounded bg-black px-3 py-1 text-xs text-white hover:bg-black/90"
        >
          Run AI
        </button>
      </div>

      <AIStageIndicator stage={stage} />

      {/* Content */}
      <div className="mt-4 flex-1 overflow-y-auto">
        <AIResultRenderer stage={stage} output={output} />
      </div>
    </aside>
  );
}
