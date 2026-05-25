import {
  Bot,
  Calendar,
  type LucideIcon,
  Mail,
  MessageSquare,
  NotebookPen,
  Ticket,
} from "lucide-react";
import type { WorkflowIntegration } from "../schema/workflow.schema";

type IntegrationMeta = {
  label: string;
  icon: LucideIcon;
  className: string;
};

const FALLBACK: IntegrationMeta = {
  label: "Supervea",
  icon: Bot,
  className: "bg-green-100 text-green-700",
};

const INTEGRATION_META: Record<WorkflowIntegration, IntegrationMeta> = {
  gmail: { label: "Gmail", icon: Mail, className: "bg-red-100 text-red-600" },
  google_calendar: {
    label: "Calendar",
    icon: Calendar,
    className: "bg-blue-100 text-blue-600",
  },
  slack: {
    label: "Slack",
    icon: MessageSquare,
    className: "bg-violet-100 text-violet-600",
  },
  notion: {
    label: "Notion",
    icon: NotebookPen,
    className: "bg-neutral-200 text-neutral-700",
  },
  jira: { label: "Jira", icon: Ticket, className: "bg-sky-100 text-sky-700" },
  supervea: FALLBACK,
};

export function getIntegrationMeta(
  integration?: WorkflowIntegration | string
): IntegrationMeta {
  if (!integration) {
    return FALLBACK;
  }
  return INTEGRATION_META[integration as WorkflowIntegration] ?? FALLBACK;
}
