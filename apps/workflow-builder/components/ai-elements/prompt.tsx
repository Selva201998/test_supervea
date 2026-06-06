"use client";

import { useReactFlow } from "@xyflow/react";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { ArrowUp } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Button } from "@/components/ui/button";
import { ApiError, api } from "@/lib/api-client";
import { cn } from "@/lib/utils";
import {
  aiPromptDraftAtom,
  currentWorkflowIdAtom,
  currentWorkflowNameAtom,
  edgesAtom,
  isGeneratingAtom,
  nodesAtom,
  selectedNodeAtom,
} from "@/lib/workflow-store";

type AIPromptProps = {
  workflowId?: string;
  onWorkflowCreated?: (workflowId: string) => void;
  leftInset?: number;
};

/** Derive a readable workflow name from the prompt when the model omits one. */
function deriveWorkflowName(text: string): string {
  const cleaned = text.trim().replace(/[.!?]+$/, "");
  const words = cleaned.split(/\s+/).slice(0, 6).join(" ");
  const titled = words.charAt(0).toUpperCase() + words.slice(1);
  return titled.slice(0, 48) || "New Workflow";
}

export function AIPrompt({
  workflowId,
  onWorkflowCreated,
  leftInset = 0,
}: AIPromptProps) {
  const [isGenerating, setIsGenerating] = useAtom(isGeneratingAtom);
  const [prompt, setPrompt] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  // In-bar error toast (e.g. when the AI key is missing/unauthorized).
  const [barError, setBarError] = useState<string | null>(null);
  const barErrorTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [draftPrompt, setDraftPrompt] = useAtom(aiPromptDraftAtom);
  const nodes = useAtomValue(nodesAtom);
  const [edges, setEdges] = useAtom(edgesAtom);
  const setNodes = useSetAtom(nodesAtom);
  const setCurrentWorkflowId = useSetAtom(currentWorkflowIdAtom);
  const [currentWorkflowName, setCurrentWorkflowName] = useAtom(
    currentWorkflowNameAtom,
  );
  const setSelectedNodeId = useSetAtom(selectedNodeAtom);
  const { fitView } = useReactFlow();

  // Filter out placeholder "add" nodes to get real nodes
  const realNodes = useMemo(
    () => nodes.filter((node) => node.type !== "add"),
    [nodes],
  );
  const hasNodes = realNodes.length > 0;

  // Focus input when Cmd/Ctrl + K is pressed
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Clear the in-bar error timeout on unmount.
  useEffect(
    () => () => {
      if (barErrorTimeoutRef.current) {
        clearTimeout(barErrorTimeoutRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    if (!draftPrompt) {
      return;
    }

    setPrompt(draftPrompt);
    setBarError(null);
    setDraftPrompt("");
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }, [draftPrompt, setDraftPrompt]);

  useEffect(() => {
    const input = inputRef.current;
    if (!input) {
      return;
    }

    input.style.height = "auto";
    input.style.height = `${input.scrollHeight}px`;
  }, [prompt]);

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    // Don't collapse if focus is moving to another element within the container
    if (containerRef.current?.contains(e.relatedTarget as Node)) {
      return;
    }
    setIsFocused(false);
  };

  const handleGenerate = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      if (!prompt.trim() || isGenerating) {
        return;
      }

      setIsGenerating(true);

      try {
        // Send existing workflow data for context when modifying
        const existingWorkflow = hasNodes
          ? { nodes: realNodes, edges, name: currentWorkflowName }
          : undefined;

        console.log("[AI Prompt] Generating workflow");
        console.log("[AI Prompt] Has nodes:", hasNodes);
        console.log(
          "[AI Prompt] Sending existing workflow:",
          !!existingWorkflow,
        );
        if (existingWorkflow) {
          console.log(
            "[AI Prompt] Existing workflow:",
            existingWorkflow.nodes.length,
            "nodes,",
            existingWorkflow.edges.length,
            "edges",
          );
        }

        // Use streaming API with incremental updates
        const workflowData = await api.ai.generateStream(
          prompt,
          (partialData) => {
            // Update UI incrementally with animated edges
            const edgesWithAnimatedType = (partialData.edges || []).map(
              (edge) => ({
                ...edge,
                type: "animated",
              }),
            );

            // Validate: ensure only ONE trigger node exists
            const triggerNodes = (partialData.nodes || []).filter(
              (node) => node.data?.type === "trigger",
            );

            let validEdges = edgesWithAnimatedType;

            if (triggerNodes.length > 1) {
              // Keep only the first trigger and all non-trigger nodes
              const firstTrigger = triggerNodes[0];
              const nonTriggerNodes = (partialData.nodes || []).filter(
                (node) => node.data?.type !== "trigger",
              );
              partialData.nodes = [firstTrigger, ...nonTriggerNodes];

              // Remove edges connected to removed triggers
              const removedTriggerIds = triggerNodes.slice(1).map((n) => n.id);
              validEdges = edgesWithAnimatedType.filter(
                (edge) =>
                  !removedTriggerIds.includes(edge.source) &&
                  !removedTriggerIds.includes(edge.target),
              );
            }

            // Update the canvas incrementally
            setNodes(partialData.nodes || []);
            setEdges(validEdges);
            if (partialData.name) {
              setCurrentWorkflowName(partialData.name);
            }
            // Fit view after each update to keep all nodes visible
            setTimeout(() => {
              fitView({
                maxZoom: 1,
                minZoom: 0.15,
                padding: 0.2,
                duration: 200,
              });
            }, 0);
          },
          existingWorkflow,
        );

        console.log("[AI Prompt] Received final workflow data");
        console.log("[AI Prompt] Nodes:", workflowData.nodes?.length || 0);
        console.log("[AI Prompt] Edges:", workflowData.edges?.length || 0);

        // Use edges from workflow data with animated type
        const finalEdges = (workflowData.edges || []).map((edge) => ({
          ...edge,
          type: "animated",
        }));

        // Validate: check for blank/incomplete nodes
        console.log("[AI Prompt] Validating nodes:", workflowData.nodes);
        const incompleteNodes = (workflowData.nodes || []).filter((node) => {
          const nodeType = node.data?.type;
          const config = node.data?.config || {};

          console.log(`[AI Prompt] Checking node ${node.id}:`, {
            type: nodeType,
            config,
            hasActionType: !!config.actionType,
            hasTriggerType: !!config.triggerType,
          });

          // Check trigger nodes
          if (nodeType === "trigger") {
            return !config.triggerType;
          }

          // Check action nodes
          if (nodeType === "action") {
            return !config.actionType;
          }

          // Allow other node types (condition, transform) without strict validation
          return false;
        });

        if (incompleteNodes.length > 0) {
          console.error(
            "[AI Prompt] AI generated incomplete nodes:",
            incompleteNodes,
          );
          console.error(
            "[AI Prompt] Full workflow data:",
            JSON.stringify(workflowData, null, 2),
          );
          throw new Error(
            `Cannot create workflow: The AI tried to create ${incompleteNodes.length} incomplete node(s). The requested action type may not be supported. Please try a different description using supported actions: Send Email, Send Slack Message, Create Ticket, Database Query, HTTP Request, Generate Text, Generate Image, Scrape, or Search.`,
          );
        }

        // If no workflowId, create a new workflow
        if (!workflowId) {
          const newWorkflow = await api.workflow.create({
            name: workflowData.name || deriveWorkflowName(prompt),
            description: workflowData.description || "",
            nodes: workflowData.nodes || [],
            edges: finalEdges,
          });

          // State already updated by streaming callback
          setCurrentWorkflowId(newWorkflow.id);

          toast.success("Created workflow");

          // Notify parent component to redirect
          if (onWorkflowCreated) {
            onWorkflowCreated(newWorkflow.id);
          }
        } else {
          setCurrentWorkflowId(workflowId);

          console.log("[AI Prompt] Updating existing workflow:", workflowId);
          console.log(
            "[AI Prompt] Has existingWorkflow context:",
            !!existingWorkflow,
          );

          // State already updated by streaming callback
          if (existingWorkflow) {
            console.log("[AI Prompt] REPLACING workflow with AI response");
            console.log(
              "[AI Prompt] Replacing",
              realNodes.length,
              "nodes with",
              workflowData.nodes?.length || 0,
              "nodes",
            );
          } else {
            console.log("[AI Prompt] Setting workflow for empty canvas");

            toast.success("Generated workflow");
          }

          const selectedNode = workflowData.nodes?.find(
            (n: { selected?: boolean }) => n.selected,
          );
          if (selectedNode) {
            setSelectedNodeId(selectedNode.id);
          }

          // Save the updated workflow
          await api.workflow.update(workflowId, {
            name: workflowData.name,
            description: workflowData.description,
            nodes: workflowData.nodes,
            edges: finalEdges,
          });
        }

        // Clear and close
        setPrompt("");
        setIsFocused(false);
        inputRef.current?.blur();
      } catch (error) {
        console.error("Failed to generate workflow:", error);
        // Auth / billing failures: show a quiet, auto-dismissing toast inside
        // the bar instead of a generic error, so the user knows to add a key.
        const status = error instanceof ApiError ? error.status : undefined;
        if (status === 401 || status === 402 || status === 403) {
          if (barErrorTimeoutRef.current) {
            clearTimeout(barErrorTimeoutRef.current);
          }
          setBarError("AI generation unavailable — add an AI key to enable");
          barErrorTimeoutRef.current = setTimeout(
            () => setBarError(null),
            4000,
          );
        } else {
          toast.error("Failed to generate workflow");
        }
      } finally {
        setIsGenerating(false);
      }
    },
    [
      prompt,
      isGenerating,
      workflowId,
      hasNodes,
      realNodes,
      edges,
      currentWorkflowName,
      setIsGenerating,
      setCurrentWorkflowId,
      setNodes,
      setEdges,
      setCurrentWorkflowName,
      setSelectedNodeId,
      onWorkflowCreated,
      fitView,
    ],
  );

  return (
    <div
      className="pointer-events-none absolute right-0 bottom-4 z-10 flex justify-center px-3 sm:px-4"
      style={{ left: leftInset }}
    >
      <div className="pointer-events-auto w-full max-w-3xl" ref={containerRef}>
        {/* In-bar error toast (auto-dismiss). */}
        {barError && (
          <div className="mb-2 rounded-lg border border-border bg-card px-3 py-2 text-muted-foreground text-xs shadow-lg">
            {barError}
          </div>
        )}
        <form
          aria-busy={isGenerating}
          aria-label="AI workflow prompt"
          className={cn(
            "relative flex items-end gap-2 rounded-xl border border-border bg-background/95 py-2 pr-2 pl-3 shadow-2xl shadow-black/10 backdrop-blur-md transition-[border-color,box-shadow]",
            isFocused && "border-ring/60 shadow-black/15 ring-2 ring-ring/10",
          )}
          onSubmit={handleGenerate}
        >
          {isGenerating && prompt ? (
            <Shimmer className="min-h-7 flex-1 whitespace-pre-wrap py-1 text-sm leading-6">
              {prompt}
            </Shimmer>
          ) : (
            <textarea
              aria-label="Describe your workflow"
              className="max-h-40 min-h-7 flex-1 resize-none bg-transparent py-1 text-foreground text-sm leading-6 outline-none placeholder:text-muted-foreground"
              disabled={isGenerating}
              id="ai-workflow-prompt"
              onBlur={handleBlur}
              onChange={(e) => setPrompt(e.target.value)}
              onFocus={handleFocus}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  e.currentTarget.form?.requestSubmit();
                } else if (e.key === "Escape") {
                  e.preventDefault();
                  setPrompt("");
                  setIsFocused(false);
                  inputRef.current?.blur();
                }
              }}
              placeholder="Describe your workflow, e.g. When a webhook arrives, summarize it and send to Slack"
              ref={inputRef}
              rows={1}
              value={prompt}
            />
          )}
          <div className="sr-only">
            {isGenerating ? "Generating workflow, please wait..." : ""}
          </div>
          <Button
            aria-label={
              isGenerating ? "Generating workflow..." : "Generate workflow"
            }
            className="size-9 shrink-0 rounded-lg disabled:bg-muted disabled:text-muted-foreground"
            disabled={!prompt.trim() || isGenerating}
            size="icon-sm"
            title={
              isGenerating ? "Generating workflow..." : "Generate workflow"
            }
            type="submit"
          >
            <ArrowUp aria-hidden="true" className="size-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
