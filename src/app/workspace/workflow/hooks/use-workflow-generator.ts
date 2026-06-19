"use client";

import { parsePartialJson } from "ai";
import { useCallback, useRef, useState } from "react";
import type { Workflow } from "../schema/workflow.schema";

export type GenerationStatus = "idle" | "streaming" | "done" | "error";

/** Which backend template the generator should produce. */
export type WorkflowMode = "instant" | "policy";

interface GeneratorState {
    error: string | null;
    status: GenerationStatus;
    workflow: Partial<Workflow> | null;
}

const INITIAL: GeneratorState = {
    status: "idle",
    workflow: null,
    error: null,
};

/**
 * Drives the Workflow Assistant: posts a natural-language prompt to
 * `/api/ai/workflow` and incrementally parses the streamed JSON into a
 * partial `Workflow` so the canvas can fill in as the model generates.
 *
 * Works against both the live `streamObject` response (progressive JSON)
 * and the local mock (newline-separated JSON frames) — in both cases the
 * last complete-enough parse wins.
 */
export function useWorkflowGenerator(mode: WorkflowMode = "instant") {
    const [state, setState] = useState<GeneratorState>(INITIAL);
    const abortRef = useRef<AbortController | null>(null);

    const reset = useCallback(() => {
        abortRef.current?.abort();
        abortRef.current = null;
        setState(INITIAL);
    }, []);

    const generate = useCallback(
        async (prompt: string) => {
            const trimmed = prompt.trim();
            if (!trimmed) {
                return;
            }

            abortRef.current?.abort();
            const controller = new AbortController();
            abortRef.current = controller;

            setState({ status: "streaming", workflow: null, error: null });

            try {
                const res = await fetch("/api/ai/workflow", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ prompt: trimmed, mode }),
                    signal: controller.signal,
                });

                if (!(res.ok && res.body)) {
                    throw new Error(`Request failed (${res.status})`);
                }

                const reader = res.body.getReader();
                const decoder = new TextDecoder();
                let buffer = "";

                // Read the stream and re-parse the accumulated buffer on every chunk.
                // The mock sends `\n`-separated frames, so we keep only the last frame;
                // the live model sends a single growing JSON document.
                // biome-ignore lint: sequential stream reads are required.
                for (;;) {
                    const { done, value } = await reader.read();
                    if (done) {
                        break;
                    }
                    buffer += decoder.decode(value, { stream: true });

                    const candidate = buffer.includes("\n") ? (buffer.split("\n").at(-1) ?? buffer) : buffer;

                    const { value: parsed } = await parsePartialJson(candidate);
                    if (parsed && typeof parsed === "object") {
                        setState((prev) => ({
                            ...prev,
                            status: "streaming",
                            workflow: parsed as Partial<Workflow>,
                        }));
                    }
                }

                setState((prev) => ({ ...prev, status: "done" }));
            } catch (err) {
                if (controller.signal.aborted) {
                    return;
                }
                setState({
                    status: "error",
                    workflow: null,
                    error: err instanceof Error ? err.message : "Generation failed",
                });
            }
        },
        [mode]
    );

    return {
        status: state.status,
        workflow: state.workflow,
        error: state.error,
        generate,
        reset,
    };
}
