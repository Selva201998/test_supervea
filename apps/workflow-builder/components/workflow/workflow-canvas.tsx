"use client";

import {
  ConnectionMode,
  MiniMap,
  type Node,
  type NodeMouseHandler,
  type OnConnect,
  type OnConnectStartParams,
  useReactFlow,
  type Connection as XYFlowConnection,
  type Edge as XYFlowEdge,
} from "@xyflow/react";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@/components/ai-elements/canvas";
import { Connection } from "@/components/ai-elements/connection";
import { Controls } from "@/components/ai-elements/controls";
import { AIPrompt } from "@/components/ai-elements/prompt";
import {
  NODE_DRAG_MIME,
  type NodeDragPayload,
  NodeSidebar,
} from "@/components/node-sidebar";
import { WorkflowTemplatesPanel } from "@/components/workflow/workflow-templates-panel";
import { WorkflowToolbar } from "@/components/workflow/workflow-toolbar";
import { useIsMobile } from "@/hooks/use-mobile";
import "@xyflow/react/dist/style.css";

import { PlayCircle, Zap } from "lucide-react";
import { nanoid } from "nanoid";
import {
  addNodeAtom,
  autosaveAtom,
  currentWorkflowIdAtom,
  edgesAtom,
  hasUnsavedChangesAtom,
  isGeneratingAtom,
  isPanelAnimatingAtom,
  isTransitioningFromHomepageAtom,
  nodesAtom,
  onEdgesChangeAtom,
  onNodesChangeAtom,
  propertiesPanelActiveTabAtom,
  rightPanelWidthAtom,
  selectedEdgeAtom,
  selectedNodeAtom,
  showMinimapAtom,
  type WorkflowNode,
  type WorkflowNodeType,
} from "@/lib/workflow-store";
import { Edge } from "../ai-elements/edge";
import { Panel } from "../ai-elements/panel";
import { ActionNode } from "./nodes/action-node";
import { AddNode } from "./nodes/add-node";
import { TriggerNode } from "./nodes/trigger-node";
import {
  type ContextMenuState,
  useContextMenuHandlers,
  WorkflowContextMenu,
} from "./workflow-context-menu";

const nodeTemplates = [
  {
    type: "trigger" as WorkflowNodeType,
    label: "",
    description: "",
    displayLabel: "Trigger",
    icon: PlayCircle,
    defaultConfig: { triggerType: "Manual" },
  },
  {
    type: "action" as WorkflowNodeType,
    label: "",
    description: "",
    displayLabel: "Action",
    icon: Zap,
    defaultConfig: {},
  },
];

const edgeTypes = {
  animated: Edge.Animated,
  temporary: Edge.Temporary,
};

const COLLAPSED_NODE_SIDEBAR_WIDTH = 40;
const MOBILE_NODE_SIDEBAR_WIDTH = 184;
const DESKTOP_NODE_SIDEBAR_WIDTH = 220;
const RESPONSIVE_FIT_VIEW_OPTIONS = {
  maxZoom: 1,
  minZoom: 0.15,
  padding: 0.18,
} as const;
const FIT_VIEW_DELAYS = [0, 120] as const;
const ANIMATING_FIT_VIEW_DELAYS = [0, 120, 420] as const;

// biome-ignore lint/complexity/noExcessiveCognitiveComplexity: React Flow canvas requires complex setup
export function WorkflowCanvas() {
  const [nodes, setNodes] = useAtom(nodesAtom);
  const [edges, setEdges] = useAtom(edgesAtom);
  const [isGenerating] = useAtom(isGeneratingAtom);
  const currentWorkflowId = useAtomValue(currentWorkflowIdAtom);
  const [showMinimap] = useAtom(showMinimapAtom);
  const rightPanelWidth = useAtomValue(rightPanelWidthAtom);
  const isPanelAnimating = useAtomValue(isPanelAnimatingAtom);
  const [isTransitioningFromHomepage, setIsTransitioningFromHomepage] = useAtom(
    isTransitioningFromHomepageAtom,
  );
  const onNodesChange = useSetAtom(onNodesChangeAtom);
  const onEdgesChange = useSetAtom(onEdgesChangeAtom);
  const setSelectedNode = useSetAtom(selectedNodeAtom);
  const setSelectedEdge = useSetAtom(selectedEdgeAtom);
  const addNode = useSetAtom(addNodeAtom);
  const setHasUnsavedChanges = useSetAtom(hasUnsavedChangesAtom);
  const triggerAutosave = useSetAtom(autosaveAtom);
  const setActiveTab = useSetAtom(propertiesPanelActiveTabAtom);
  const { screenToFlowPosition, fitView } = useReactFlow();
  const router = useRouter();
  const isMobile = useIsMobile();

  const connectingNodeId = useRef<string | null>(null);
  const connectingHandleType = useRef<"source" | "target" | null>(null);
  const justCreatedNodeFromConnection = useRef(false);
  const fitViewTimeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [resizeTick, setResizeTick] = useState(0);
  const [isNodeSidebarCollapsed, setIsNodeSidebarCollapsed] = useState(false);
  const [isCanvasReady, setIsCanvasReady] = useState(false);
  const [contextMenuState, setContextMenuState] =
    useState<ContextMenuState>(null);

  // Context menu handlers
  const { onNodeContextMenu, onEdgeContextMenu, onPaneContextMenu } =
    useContextMenuHandlers(screenToFlowPosition, setContextMenuState);

  const closeContextMenu = useCallback(() => {
    setContextMenuState(null);
  }, []);

  // Track which workflow we've fitted view for to prevent re-running
  const fittedViewForWorkflowRef = useRef<string | null | undefined>(undefined);
  const nodeSidebarWidth = isNodeSidebarCollapsed
    ? COLLAPSED_NODE_SIDEBAR_WIDTH
    : isMobile
      ? MOBILE_NODE_SIDEBAR_WIDTH
      : DESKTOP_NODE_SIDEBAR_WIDTH;

  useEffect(() => {
    if (isMobile) {
      setIsNodeSidebarCollapsed(true);
    }
  }, [isMobile]);

  useEffect(() => {
    let resizeTimeout: ReturnType<typeof setTimeout> | null = null;

    const handleResize = () => {
      if (resizeTimeout) {
        clearTimeout(resizeTimeout);
      }
      resizeTimeout = setTimeout(() => {
        setResizeTick((tick) => tick + 1);
      }, 120);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (resizeTimeout) {
        clearTimeout(resizeTimeout);
      }
    };
  }, []);

  useEffect(
    () => () => {
      for (const timeout of fitViewTimeoutsRef.current) {
        clearTimeout(timeout);
      }
    },
    [],
  );

  // Keep workflows visible inside the real workspace (after left rail/right panel).
  useEffect(() => {
    if (nodes.length === 0) {
      setIsCanvasReady(true);
      return;
    }

    const fitKey = [
      currentWorkflowId ?? "home",
      nodes.length,
      rightPanelWidth ?? "none",
      nodeSidebarWidth,
      resizeTick,
    ].join(":");

    if (fittedViewForWorkflowRef.current === fitKey && !isPanelAnimating) {
      setIsCanvasReady(true);
      return;
    }

    fittedViewForWorkflowRef.current = fitKey;
    setIsCanvasReady(true);

    for (const timeout of fitViewTimeoutsRef.current) {
      clearTimeout(timeout);
    }

    const delays = isPanelAnimating
      ? ANIMATING_FIT_VIEW_DELAYS
      : FIT_VIEW_DELAYS;

    fitViewTimeoutsRef.current = delays.map((delay) =>
      setTimeout(() => {
        fitView({
          ...RESPONSIVE_FIT_VIEW_OPTIONS,
          duration: delay === 0 ? 0 : 220,
        });
      }, delay),
    );

    const clearTransitionTimeout = setTimeout(
      () => {
        if (isTransitioningFromHomepage) {
          setIsTransitioningFromHomepage(false);
        }
      },
      isPanelAnimating ? 430 : 0,
    );

    return () => {
      clearTimeout(clearTransitionTimeout);
    };
  }, [
    currentWorkflowId,
    fitView,
    isPanelAnimating,
    isTransitioningFromHomepage,
    nodeSidebarWidth,
    nodes.length,
    resizeTick,
    rightPanelWidth,
    setIsTransitioningFromHomepage,
  ]);

  // Keyboard shortcut for fit view (Cmd+/ or Ctrl+/)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Check for Cmd+/ (Mac) or Ctrl+/ (Windows/Linux)
      if ((event.metaKey || event.ctrlKey) && event.key === "/") {
        event.preventDefault();
        fitView({ ...RESPONSIVE_FIT_VIEW_OPTIONS, duration: 300 });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [fitView]);

  const nodeTypes = useMemo(
    () => ({
      trigger: TriggerNode,
      action: ActionNode,
      add: AddNode,
    }),
    [],
  );

  const nodeHasHandle = useCallback(
    (nodeId: string, handleType: "source" | "target") => {
      const node = nodes.find((n) => n.id === nodeId);

      if (!node) {
        return false;
      }

      if (node.type === "add") {
        return false;
      }

      if (handleType === "target") {
        return node.type !== "trigger";
      }

      return true;
    },
    [nodes],
  );

  const isValidConnection = useCallback(
    (connection: XYFlowConnection | XYFlowEdge) => {
      // Ensure we have both source and target
      if (!(connection.source && connection.target)) {
        return false;
      }

      // Prevent self-connections
      if (connection.source === connection.target) {
        return false;
      }

      // Ensure connection is from source handle to target handle
      // sourceHandle should be defined if connecting from a specific handle
      // targetHandle should be defined if connecting to a specific handle
      return true;
    },
    [],
  );

  const onConnect: OnConnect = useCallback(
    (connection: XYFlowConnection) => {
      const newEdge = {
        id: nanoid(),
        ...connection,
        type: "animated",
      };
      setEdges([...edges, newEdge]);
      setHasUnsavedChanges(true);
      // Trigger immediate autosave when nodes are connected
      triggerAutosave({ immediate: true });
    },
    [edges, setEdges, setHasUnsavedChanges, triggerAutosave],
  );

  const onNodeClick: NodeMouseHandler = useCallback(
    (_event, node) => {
      setSelectedNode(node.id);
    },
    [setSelectedNode],
  );

  const onConnectStart = useCallback(
    (_event: MouseEvent | TouchEvent, params: OnConnectStartParams) => {
      connectingNodeId.current = params.nodeId;
      connectingHandleType.current = params.handleType;
    },
    [],
  );

  const getClientPosition = useCallback((event: MouseEvent | TouchEvent) => {
    const clientX =
      "changedTouches" in event
        ? event.changedTouches[0].clientX
        : event.clientX;
    const clientY =
      "changedTouches" in event
        ? event.changedTouches[0].clientY
        : event.clientY;
    return { clientX, clientY };
  }, []);

  const calculateMenuPosition = useCallback(
    (event: MouseEvent | TouchEvent, clientX: number, clientY: number) => {
      const reactFlowBounds = (event.target as Element)
        .closest(".react-flow")
        ?.getBoundingClientRect();

      const adjustedX = reactFlowBounds
        ? clientX - reactFlowBounds.left
        : clientX;
      const adjustedY = reactFlowBounds
        ? clientY - reactFlowBounds.top
        : clientY;

      return { adjustedX, adjustedY };
    },
    [],
  );

  const handleConnectionToExistingNode = useCallback(
    (nodeElement: Element) => {
      const targetNodeId = nodeElement.getAttribute("data-id");
      const fromSource = connectingHandleType.current === "source";
      const requiredHandle = fromSource ? "target" : "source";
      const connectingId = connectingNodeId.current;

      if (
        targetNodeId &&
        connectingId &&
        targetNodeId !== connectingId &&
        nodeHasHandle(targetNodeId, requiredHandle)
      ) {
        const sourceId = fromSource ? connectingId : targetNodeId;
        const targetId = fromSource ? targetNodeId : connectingId;
        onConnect({
          source: sourceId,
          target: targetId,
          sourceHandle: null,
          targetHandle: null,
        });
      }
    },
    [nodeHasHandle, onConnect],
  );

  const handleConnectionToNewNode = useCallback(
    (event: MouseEvent | TouchEvent, clientX: number, clientY: number) => {
      const sourceNodeId = connectingNodeId.current;
      if (!sourceNodeId) {
        return;
      }

      const { adjustedX, adjustedY } = calculateMenuPosition(
        event,
        clientX,
        clientY,
      );

      // Get the action template
      const actionTemplate = nodeTemplates.find((t) => t.type === "action");
      if (!actionTemplate) {
        return;
      }

      // Get the position in the flow coordinate system
      const position = screenToFlowPosition({
        x: adjustedX,
        y: adjustedY,
      });

      // Center the node vertically at the cursor position
      // Node height is 192px (h-48 in Tailwind)
      const nodeHeight = 192;
      position.y -= nodeHeight / 2;

      const newNode: WorkflowNode = {
        id: nanoid(),
        type: actionTemplate.type,
        position,
        data: {
          label: actionTemplate.label,
          description: actionTemplate.description,
          type: actionTemplate.type,
          config: actionTemplate.defaultConfig,
          status: "idle",
        },
        selected: true,
      };

      addNode(newNode);
      setSelectedNode(newNode.id);
      setActiveTab("properties");

      // Deselect all other nodes and select only the new node
      // Need to do this after a delay because panOnDrag will clear selection
      setTimeout(() => {
        setNodes((currentNodes) =>
          currentNodes.map((n) => ({
            ...n,
            selected: n.id === newNode.id,
          })),
        );
      }, 50);

      // Create connection from the source node to the new node
      const fromSource = connectingHandleType.current === "source";

      const newEdge = {
        id: nanoid(),
        source: fromSource ? sourceNodeId : newNode.id,
        target: fromSource ? newNode.id : sourceNodeId,
        type: "animated",
      };
      setEdges([...edges, newEdge]);
      setHasUnsavedChanges(true);
      // Trigger immediate autosave for the new edge
      triggerAutosave({ immediate: true });

      // Set flag to prevent immediate deselection
      justCreatedNodeFromConnection.current = true;
      setTimeout(() => {
        justCreatedNodeFromConnection.current = false;
      }, 100);
    },
    [
      calculateMenuPosition,
      screenToFlowPosition,
      addNode,
      edges,
      setEdges,
      setNodes,
      setSelectedNode,
      setActiveTab,
      setHasUnsavedChanges,
      triggerAutosave,
    ],
  );

  const onConnectEnd = useCallback(
    (event: MouseEvent | TouchEvent) => {
      if (!connectingNodeId.current) {
        return;
      }

      // Get client position first
      const { clientX, clientY } = getClientPosition(event);

      // For touch events, use elementFromPoint to get the actual element at the touch position
      // For mouse events, use event.target as before
      const target =
        "changedTouches" in event
          ? document.elementFromPoint(clientX, clientY)
          : (event.target as Element);

      if (!target) {
        connectingNodeId.current = null;
        return;
      }

      const nodeElement = target.closest(".react-flow__node");
      const isHandle = target.closest(".react-flow__handle");

      // Create connection on edge dragged over node release
      if (nodeElement && !isHandle && connectingHandleType.current) {
        handleConnectionToExistingNode(nodeElement);
        connectingNodeId.current = null;
        connectingHandleType.current = null;
        return;
      }

      if (!(nodeElement || isHandle)) {
        handleConnectionToNewNode(event, clientX, clientY);
      }

      connectingNodeId.current = null;
      connectingHandleType.current = null;
    },
    [
      getClientPosition,
      handleConnectionToExistingNode,
      handleConnectionToNewNode,
    ],
  );

  const onPaneClick = useCallback(() => {
    // Don't deselect if we just created a node from a connection
    if (justCreatedNodeFromConnection.current) {
      return;
    }
    setSelectedNode(null);
    setSelectedEdge(null);
    closeContextMenu();
  }, [setSelectedNode, setSelectedEdge, closeContextMenu]);

  const onSelectionChange = useCallback(
    ({ nodes: selectedNodes }: { nodes: Node[] }) => {
      // Don't clear selection if we just created a node from a connection
      if (justCreatedNodeFromConnection.current && selectedNodes.length === 0) {
        return;
      }

      if (selectedNodes.length === 0) {
        setSelectedNode(null);
      } else if (selectedNodes.length === 1) {
        setSelectedNode(selectedNodes[0].id);
      }
    },
    [setSelectedNode],
  );

  // Allow dropping node templates dragged from the NodeSidebar.
  const onDragOver = useCallback((event: React.DragEvent) => {
    if (event.dataTransfer.types.includes(NODE_DRAG_MIME)) {
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
    }
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      const raw = event.dataTransfer.getData(NODE_DRAG_MIME);
      if (!raw) {
        return;
      }
      event.preventDefault();

      let payload: NodeDragPayload;
      try {
        payload = JSON.parse(raw) as NodeDragPayload;
      } catch {
        return;
      }

      // Center the dropped node on the cursor (nodes are 192px square).
      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });
      const nodeSize = 192;
      position.x -= nodeSize / 2;
      position.y -= nodeSize / 2;

      // Blank action (no actionType, e.g. Delay) gets an empty label so the
      // action picker shows; configured nodes keep their label.
      const hasConfig = Boolean(
        payload.config.actionType || payload.config.triggerType,
      );
      const newNode: WorkflowNode = {
        id: nanoid(),
        type: payload.type,
        position,
        data: {
          label: hasConfig ? payload.label : "",
          description: "",
          type: payload.type,
          config: payload.config,
          status: "idle",
        },
        selected: true,
      };

      addNode(newNode);
      setSelectedNode(newNode.id);
      setActiveTab("properties");
      setHasUnsavedChanges(true);
      triggerAutosave({ immediate: true });
    },
    [
      screenToFlowPosition,
      addNode,
      setSelectedNode,
      setActiveTab,
      setHasUnsavedChanges,
      triggerAutosave,
    ],
  );

  return (
    <div
      className="relative h-full bg-background"
      data-testid="workflow-canvas"
      style={{
        opacity: isCanvasReady ? 1 : 0,
        width: rightPanelWidth ? `calc(100% - ${rightPanelWidth})` : "100%",
        transition: isPanelAnimating
          ? "width 300ms ease-out, opacity 300ms"
          : "opacity 300ms",
      }}
    >
      {/* Toolbar */}
      <div className="pointer-events-auto">
        <WorkflowToolbar workflowId={currentWorkflowId ?? undefined} />
      </div>

      {/* Node template rail — floating left, drag onto canvas to add nodes.
          Shown on the homepage too; dropping a node there auto-creates the
          workflow (same as the "Add a Step" flow). */}
      <div className="pointer-events-auto absolute top-0 left-0 z-10 h-full pt-20">
        <NodeSidebar
          collapsed={isNodeSidebarCollapsed}
          onCollapsedChange={setIsNodeSidebarCollapsed}
        />
      </div>

      <WorkflowTemplatesPanel leftOffset={nodeSidebarWidth} />

      {/* React Flow Canvas */}
      <div
        className="absolute inset-y-0 right-0"
        style={{ left: nodeSidebarWidth }}
      >
        <Canvas
          className="bg-background"
          connectionLineComponent={Connection}
          connectionMode={ConnectionMode.Strict}
          edges={edges}
          edgeTypes={edgeTypes}
          elementsSelectable={!isGenerating}
          isValidConnection={isValidConnection}
          minZoom={RESPONSIVE_FIT_VIEW_OPTIONS.minZoom}
          nodes={nodes}
          nodesConnectable={!isGenerating}
          nodesDraggable={!isGenerating}
          nodeTypes={nodeTypes}
          onConnect={isGenerating ? undefined : onConnect}
          onDragOver={isGenerating ? undefined : onDragOver}
          onDrop={isGenerating ? undefined : onDrop}
          onConnectEnd={isGenerating ? undefined : onConnectEnd}
          onConnectStart={isGenerating ? undefined : onConnectStart}
          onEdgeContextMenu={isGenerating ? undefined : onEdgeContextMenu}
          onEdgesChange={isGenerating ? undefined : onEdgesChange}
          onNodeClick={isGenerating ? undefined : onNodeClick}
          onNodeContextMenu={isGenerating ? undefined : onNodeContextMenu}
          onNodesChange={isGenerating ? undefined : onNodesChange}
          onPaneClick={onPaneClick}
          onPaneContextMenu={isGenerating ? undefined : onPaneContextMenu}
          onSelectionChange={isGenerating ? undefined : onSelectionChange}
        >
          <Panel
            className="workflow-controls-panel border-none bg-transparent p-0"
            position="bottom-left"
          >
            <Controls />
          </Panel>
          {showMinimap && (
            <MiniMap bgColor="var(--sidebar)" nodeStrokeColor="var(--border)" />
          )}
        </Canvas>
      </div>

      {/* AI Prompt — also shown on the homepage; AIPrompt creates a new
          workflow on submit when there is no current workflow id, then we
          redirect to its page. */}
      <AIPrompt
        leftInset={nodeSidebarWidth}
        onWorkflowCreated={(id) => router.push(`/workflows/${id}`)}
        workflowId={currentWorkflowId ?? undefined}
      />

      {/* Context Menu */}
      <WorkflowContextMenu
        menuState={contextMenuState}
        onClose={closeContextMenu}
      />
    </div>
  );
}
