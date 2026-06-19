"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

/**
 * Left rail of draggable node templates. Drag an item onto the canvas to
 * create the corresponding node. The drag payload is read by the canvas'
 * onDrop handler (see workflow-canvas.tsx) via the
 * `application/supervea-node` dataTransfer type.
 */

export interface NodeDragPayload {
  /** Config seeded onto the node (triggerType / actionType / etc). */
  config: Record<string, string>;
  /** Human label shown on the created node. */
  label: string;
  /** React Flow node type. */
  type: "trigger" | "action";
}

export const NODE_DRAG_MIME = "application/supervea-node";

interface NodeSidebarProps {
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
}

interface SidebarItem {
  dot: string;
  label: string;
  payload: NodeDragPayload;
}

interface SidebarSection {
  items: SidebarItem[];
  title: string;
}

const SECTIONS: SidebarSection[] = [
  {
    title: "Triggers",
    items: [
      {
        label: "Webhook",
        dot: "#22C55E",
        payload: {
          type: "trigger",
          label: "Webhook",
          config: { triggerType: "Webhook" },
        },
      },
      {
        label: "Schedule",
        dot: "#6366F1",
        payload: {
          type: "trigger",
          label: "Schedule",
          config: { triggerType: "Schedule" },
        },
      },
    ],
  },
  {
    title: "Actions",
    items: [
      {
        label: "Slack",
        dot: "#A78BFA",
        payload: {
          type: "action",
          label: "Send Slack Message",
          config: { actionType: "slack/send-message" },
        },
      },
      {
        label: "Email",
        dot: "#F59E0B",
        payload: {
          type: "action",
          label: "Send Email",
          config: { actionType: "resend/send-email" },
        },
      },
      {
        label: "PostgreSQL",
        dot: "#EF4444",
        payload: {
          type: "action",
          label: "Database Query",
          config: { actionType: "Database Query" },
        },
      },
      {
        label: "HTTP Request",
        dot: "#888888",
        payload: {
          type: "action",
          label: "HTTP Request",
          config: { actionType: "HTTP Request" },
        },
      },
      {
        label: "AI Model",
        dot: "#6366F1",
        payload: {
          type: "action",
          label: "Generate Text",
          config: { actionType: "ai-gateway/generate-text" },
        },
      },
    ],
  },
  {
    title: "Logic",
    items: [
      {
        label: "Filter / Branch",
        dot: "#888888",
        payload: {
          type: "action",
          label: "Condition",
          config: { actionType: "Condition" },
        },
      },
      {
        // No Delay action exists in the registry yet, so this drops a blank
        // action node (user picks the action) rather than an invalid one.
        label: "Delay",
        dot: "#888888",
        payload: { type: "action", label: "Delay", config: {} },
      },
    ],
  },
];

function SidebarRow({ item }: { item: SidebarItem }) {
  const handleDragStart = (e: React.DragEvent<HTMLButtonElement>) => {
    e.dataTransfer.setData(NODE_DRAG_MIME, JSON.stringify(item.payload));
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <button
      className="flex h-8 w-full cursor-grab items-center gap-2.5 rounded-md px-3 text-left text-[13px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground active:cursor-grabbing"
      draggable
      onDragStart={handleDragStart}
      type="button"
    >
      <span
        className="size-1.5 shrink-0 rounded-[2px]"
        style={{ backgroundColor: item.dot, width: 6, height: 6 }}
      />
      <span className="truncate">{item.label}</span>
    </button>
  );
}

export function NodeSidebar({
  collapsed,
  onCollapsedChange,
}: NodeSidebarProps) {
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const isCollapsed = collapsed ?? internalCollapsed;

  const setCollapsed = (nextCollapsed: boolean) => {
    setInternalCollapsed(nextCollapsed);
    onCollapsedChange?.(nextCollapsed);
  };

  if (isCollapsed) {
    return (
      <div className="flex h-full w-10 shrink-0 flex-col items-center border-border border-r bg-secondary pt-2">
        <button
          aria-label="Expand node panel"
          className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          onClick={() => setCollapsed(false)}
          type="button"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    );
  }

  return (
    <aside className="flex h-full w-[184px] shrink-0 flex-col border-border border-r bg-secondary sm:w-[220px]">
      <div className="flex items-center justify-between px-3 pt-2.5 pb-1">
        <span className="font-medium text-[11px] text-muted-foreground">
          Nodes
        </span>
        <button
          aria-label="Collapse node panel"
          className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          onClick={() => setCollapsed(true)}
          type="button"
        >
          <ChevronLeft className="size-4" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto pb-4">
        {SECTIONS.map((section) => (
          <div key={section.title}>
            <p
              className="px-3 pt-2 pb-1 text-[10px] text-muted-foreground/70 uppercase"
              style={{ letterSpacing: "0.6px" }}
            >
              {section.title}
            </p>
            <div className="px-1.5">
              {section.items.map((item) => (
                <SidebarRow item={item} key={item.label} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
