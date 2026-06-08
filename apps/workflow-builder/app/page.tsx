"use client";

import { useAtomValue, useSetAtom } from "jotai";
import { nanoid } from "nanoid";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { toast } from "sonner";
import {
  createTemplateWorkflow,
  getWorkflowTemplateBySlug,
} from "@/components/workflow/workflow-templates-panel";
import { api } from "@/lib/api-client";
import { authClient } from "@/lib/auth-client";
import {
  aiPromptDraftAtom,
  currentWorkflowNameAtom,
  edgesAtom,
  hasSidebarBeenShownAtom,
  isGeneratingAtom,
  isTransitioningFromHomepageAtom,
  nodesAtom,
  type WorkflowNode,
} from "@/lib/workflow-store";

// Helper function to create a default trigger node
function createDefaultTriggerNode() {
  return {
    id: nanoid(),
    type: "trigger" as const,
    position: { x: 0, y: 0 },
    data: {
      label: "",
      description: "",
      type: "trigger" as const,
      config: { triggerType: "Manual" },
      status: "idle" as const,
    },
  };
}

const Home = () => {
  const router = useRouter();
  const nodes = useAtomValue(nodesAtom);
  const edges = useAtomValue(edgesAtom);
  const setNodes = useSetAtom(nodesAtom);
  const setEdges = useSetAtom(edgesAtom);
  const setAiPromptDraft = useSetAtom(aiPromptDraftAtom);
  const setCurrentWorkflowName = useSetAtom(currentWorkflowNameAtom);
  const setHasSidebarBeenShown = useSetAtom(hasSidebarBeenShownAtom);
  const setIsTransitioningFromHomepage = useSetAtom(
    isTransitioningFromHomepageAtom,
  );
  const hasCreatedWorkflowRef = useRef(false);
  const currentWorkflowName = useAtomValue(currentWorkflowNameAtom);
  // When the AI bar is generating it creates + redirects to its own workflow,
  // so the homepage must not also auto-create one (avoids duplicates).
  const isGenerating = useAtomValue(isGeneratingAtom);

  // Reset sidebar animation state when on homepage
  useEffect(() => {
    setHasSidebarBeenShown(false);
  }, [setHasSidebarBeenShown]);

  // Update page title when workflow name changes
  useEffect(() => {
    document.title = `${currentWorkflowName} — Supervea`;
  }, [currentWorkflowName]);

  // Helper to create anonymous session if needed.
  // Verifies against the server (not stale React state) and surfaces sign-in errors,
  // so the workflow-create POST never runs without a valid cookie.
  const ensureSession = useCallback(async () => {
    const { data: currentSession } = await authClient.getSession();
    if (currentSession) {
      return;
    }

    const result = await authClient.signIn.anonymous();
    if (result.error) {
      throw new Error(
        result.error.message || "Failed to start anonymous session",
      );
    }
  }, []);

  // Handler to add the first node (replaces the "add" node)
  const handleAddNode = useCallback(() => {
    const newNode: WorkflowNode = createDefaultTriggerNode();
    // Replace all nodes (removes the "add" node)
    setNodes([newNode]);
  }, [setNodes]);

  // Initialize with a temporary "add" node on mount
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const templateSlug = searchParams.get("template");
    const promptDraft = searchParams.get("prompt");

    if (templateSlug) {
      const template = getWorkflowTemplateBySlug(templateSlug);

      if (template) {
        const workflow = createTemplateWorkflow(template);

        setNodes(workflow.nodes);
        setEdges(workflow.edges);
        setCurrentWorkflowName(template.workflowName);
        setAiPromptDraft(template.prompt);
        hasCreatedWorkflowRef.current = false;
        return;
      }
    }

    const addNodePlaceholder: WorkflowNode = {
      id: "add-node-placeholder",
      type: "add",
      position: { x: 0, y: 0 },
      data: {
        label: "",
        type: "add",
        onClick: handleAddNode,
      },
      draggable: false,
      selectable: false,
    };
    setNodes([addNodePlaceholder]);
    setEdges([]);
    setCurrentWorkflowName("New Workflow");
    setAiPromptDraft(promptDraft || "");
    hasCreatedWorkflowRef.current = false;
  }, [
    setNodes,
    setEdges,
    setCurrentWorkflowName,
    setAiPromptDraft,
    handleAddNode,
  ]);

  // Create workflow when first real node is added
  useEffect(() => {
    const createWorkflowAndRedirect = async () => {
      // Filter out the placeholder "add" node
      const realNodes = nodes.filter((node) => node.type !== "add");

      // If the AI bar is generating, it creates AND names the workflow itself.
      // Stand down permanently so we never also create an "Untitled" duplicate
      // that races and overwrites the AI-generated name.
      if (isGenerating) {
        hasCreatedWorkflowRef.current = true;
        return;
      }
      // Only create when we have a real node and haven't created one yet.
      if (realNodes.length === 0 || hasCreatedWorkflowRef.current) {
        return;
      }
      hasCreatedWorkflowRef.current = true;

      try {
        await ensureSession();

        const workflowName = currentWorkflowName.trim() || "New Workflow";

        // Create workflow with all real nodes
        const newWorkflow = await api.workflow.create({
          name: workflowName,
          description: "",
          nodes: realNodes,
          edges,
        });

        // Set flags to indicate we're coming from homepage (for sidebar animation)
        sessionStorage.setItem("animate-sidebar", "true");
        setIsTransitioningFromHomepage(true);

        // Redirect to the workflow page
        console.log("[Homepage] Navigating to workflow page");
        router.replace(`/workflows/${newWorkflow.id}`);
      } catch (error) {
        console.error("Failed to create workflow:", error);
        toast.error("Failed to create workflow");
      }
    };

    createWorkflowAndRedirect();
  }, [
    nodes,
    edges,
    router,
    ensureSession,
    setIsTransitioningFromHomepage,
    isGenerating,
    currentWorkflowName,
  ]);

  // Canvas and toolbar are rendered by PersistentCanvas in the layout
  return null;
};

export default Home;
