import {
    Bot,
    Calendar,
    Database,
    type LucideIcon,
    Mail,
    MessageSquare,
    NotebookPen,
    Send,
    ShieldCheck,
    Ticket,
    Webhook,
} from "lucide-react";
import type { WorkflowIntegration } from "../schema/workflow.schema";

interface IntegrationMeta {
    className: string;
    icon: LucideIcon;
    label: string;
}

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
    webhook: {
        label: "Webhook",
        icon: Webhook,
        className: "bg-emerald-100 text-emerald-600",
    },
    database: {
        label: "Database",
        icon: Database,
        className: "bg-rose-100 text-rose-600",
    },
    resend: { label: "Resend", icon: Send, className: "bg-neutral-200 text-neutral-700" },
    ai_gateway: {
        label: "Supervea AI",
        icon: ShieldCheck,
        className: "bg-indigo-100 text-indigo-600",
    },
};

export function getIntegrationMeta(integration?: WorkflowIntegration | string): IntegrationMeta {
    if (!integration) {
        return FALLBACK;
    }
    return INTEGRATION_META[integration as WorkflowIntegration] ?? FALLBACK;
}
