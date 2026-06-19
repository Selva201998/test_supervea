"use client";

import { RotateCcw, Send } from "lucide-react";
import type { GenerationStatus } from "../hooks/use-workflow-generator";

interface WorkflowPromptPanelProps {
    onChange: (value: string) => void;
    onGenerate: (prompt: string) => void;
    onReset: () => void;
    placeholder: string;
    status: GenerationStatus;
    value: string;
}

export default function WorkflowPromptPanel({
    status,
    value,
    placeholder,
    onChange,
    onGenerate,
    onReset,
}: WorkflowPromptPanelProps) {
    const isStreaming = status === "streaming";

    function submit() {
        const trimmed = value.trim();
        if (!trimmed || isStreaming) {
            return;
        }
        onGenerate(trimmed);
    }

    function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
        }
    }

    return (
        <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2.5 shadow-sm transition-colors focus-within:border-green-400 focus-within:ring-2 focus-within:ring-green-100">
            <textarea
                className="min-h-[24px] flex-1 resize-none self-center bg-transparent text-[15px] text-gray-900 outline-none placeholder:text-gray-400"
                disabled={isStreaming}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                rows={1}
                value={value}
            />

            {status === "done" || status === "error" ? (
                <button
                    aria-label="Start over"
                    className="shrink-0 rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                    onClick={() => {
                        onChange("");
                        onReset();
                    }}
                    type="button"
                >
                    <RotateCcw size={18} />
                </button>
            ) : (
                <button
                    aria-label="Generate workflow"
                    className="shrink-0 rounded-full bg-green-600 p-2 text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={isStreaming || !value.trim()}
                    onClick={submit}
                    type="button"
                >
                    <Send size={16} />
                </button>
            )}
        </div>
    );
}
