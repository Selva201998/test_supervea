"use client";

import type { GenerationStage } from "@tambo-ai/react";
import AIResultRenderer from "./ai-result-renderer";
import AIStageIndicator from "./ai-stage-indicator";

export default function AIPanel({ stage, output, onRun }: { stage: GenerationStage; output: any; onRun: () => void }) {
    return (
        <aside className="flex w-[360px] flex-col border-l bg-background p-4">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold text-sm">AI Assistant</h3>
                <button className="rounded bg-black px-3 py-1 text-white text-xs hover:bg-black/90" onClick={onRun}>
                    Run AI
                </button>
            </div>

            <AIStageIndicator stage={stage} />

            {/* Content */}
            <div className="mt-4 flex-1 overflow-y-auto">
                <AIResultRenderer output={output} stage={stage} />
            </div>
        </aside>
    );
}
