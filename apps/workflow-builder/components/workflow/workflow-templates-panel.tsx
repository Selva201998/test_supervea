"use client";

import { MarkerType } from "@xyflow/react";
import { useAtom, useSetAtom } from "jotai";
import {
  ArrowRight,
  CalendarDays,
  Headphones,
  type LucideIcon,
  Mail,
  MessageCircle,
  Search,
  ShieldCheck,
  UserRound,
  Webhook,
  X,
} from "lucide-react";
import { nanoid } from "nanoid";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  aiPromptDraftAtom,
  currentWorkflowNameAtom,
  edgesAtom,
  hasUnsavedChangesAtom,
  isTemplatePanelOpenAtom,
  nodesAtom,
  selectedEdgeAtom,
  selectedNodeAtom,
  type WorkflowEdge,
  type WorkflowNode,
} from "@/lib/workflow-store";

interface TemplateStep {
  config: Record<string, unknown>;
  description: string;
  key: string;
  label: string;
  position: { x: number; y: number };
  type: "trigger" | "action";
}

interface TemplateConnection {
  label?: string;
  source: string;
  target: string;
  tone?: "primary" | "success";
}

export interface WorkflowTemplate {
  connections: TemplateConnection[];
  description: string;
  icon: LucideIcon;
  iconClassName: string;
  prompt: string;
  slug: string;
  steps: TemplateStep[];
  title: string;
  workflowName: string;
}

interface WorkflowTemplatesPanelProps {
  leftOffset?: number;
}

const TEMPLATE_REFERENCE_REGEX = /\{\{([a-zA-Z0-9_-]+)(\.[^}]+)?\}\}/g;

const WORKFLOW_TEMPLATES: WorkflowTemplate[] = [
  {
    slug: "customer-experience-enhancer",
    title: "Customer Experience Enhancer Workflow",
    description:
      "Analyze feedback, celebrate happy customers, and follow up with help.",
    workflowName: "Customer Experience Enhancer Workflow",
    prompt: "Analyze customer feedback and send sentiment to Slack",
    icon: MessageCircle,
    iconClassName:
      "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300",
    steps: [
      {
        key: "webhook",
        type: "trigger",
        label: "Webhook Trigger",
        description: "New customer message received",
        position: { x: -520, y: -80 },
        config: {
          triggerType: "Webhook",
          webhookPath: "/api/webhooks/customer-feedback",
          stepNumber: "1",
        },
      },
      {
        key: "sentiment",
        type: "action",
        label: "Determine Sentiment",
        description: "Supervea AI analyzes the message",
        position: { x: -260, y: -80 },
        config: {
          actionType: "ai-gateway/generate-text",
          aiFormat: "object",
          aiModel: "openai/gpt-oss-120b:free",
          aiPrompt:
            "Analyze the incoming customer feedback. Return sentiment as positive, neutral, or negative, plus a concise reason.",
          aiSchema: JSON.stringify([
            { name: "sentiment", type: "string" },
            { name: "reason", type: "string" },
          ]),
          stepNumber: "2",
        },
      },
      {
        key: "decision",
        type: "action",
        label: "Is Sentiment Good?",
        description: "Decision point for the next best action",
        position: { x: 0, y: -80 },
        config: {
          actionType: "Condition",
          condition: "{{sentiment.sentiment}} === 'positive'",
          stepNumber: "3",
        },
      },
      {
        key: "kudos",
        type: "action",
        label: "Send Kudos",
        description: "Post a thank-you message in Slack",
        position: { x: 300, y: -210 },
        config: {
          actionType: "slack/send-message",
          slackChannel: "#customer-success",
          slackMessage:
            "Positive customer feedback received: {{sentiment.reason}} Share kudos with the team and celebrate the win.",
          stepNumber: "4",
        },
      },
      {
        key: "reply",
        type: "action",
        label: "Write Personalized Email",
        description: "Supervea AI drafts a helpful reply",
        position: { x: 300, y: 120 },
        config: {
          actionType: "ai-gateway/generate-text",
          aiFormat: "text",
          aiModel: "openai/gpt-oss-120b:free",
          aiPrompt:
            "Draft a warm, helpful customer support email that acknowledges {{webhook.body}} and uses this sentiment context: {{sentiment.reason}}.",
          stepNumber: "4b",
        },
      },
      {
        key: "products",
        type: "action",
        label: "Find Comparable Products",
        description: "Database lookup for relevant solutions",
        position: { x: 560, y: 120 },
        config: {
          actionType: "Database Query",
          dbQuery:
            "select name, description from products where active = true order by priority desc limit 3;",
          stepNumber: "5",
        },
      },
      {
        key: "email",
        type: "action",
        label: "Send Email",
        description: "Send helpful email via Resend",
        position: { x: 820, y: 120 },
        config: {
          actionType: "resend/send-email",
          emailFrom: "Support <support@example.com>",
          emailTo: "customer@example.com",
          emailSubject: "Thanks for your feedback",
          emailBody:
            "{{reply.text}}\n\nRecommended solutions: {{products.rows}}",
          stepNumber: "5b",
        },
      },
    ],
    connections: [
      { source: "webhook", target: "sentiment", tone: "primary" },
      { source: "sentiment", target: "decision", tone: "primary" },
      { source: "decision", target: "kudos", label: "Yes", tone: "success" },
      { source: "decision", target: "reply", label: "No" },
      { source: "reply", target: "products" },
      { source: "products", target: "email" },
    ],
  },
  {
    slug: "policy-governed",
    title: "Policy-Governed Workflows",
    description:
      "Create secure workflows with policy checks, protected routing, alerts, and compliant replies.",
    workflowName: "Policy Governed Workflows",
    prompt: "Create an automated compliance review",
    icon: ShieldCheck,
    iconClassName:
      "bg-slate-100 text-slate-900 dark:bg-slate-500/15 dark:text-slate-100",
    steps: [
      {
        key: "webhook",
        type: "trigger",
        label: "Webhook Trigger",
        description: "New business request received",
        position: { x: -760, y: -80 },
        config: {
          triggerType: "Webhook",
          webhookPath: "/api/webhooks/policy-governed",
          stepNumber: "1",
        },
      },
      {
        key: "policy",
        type: "action",
        label: "Policy Engine",
        description: "AI Gateway evaluates risk",
        position: { x: -500, y: -80 },
        config: {
          actionType: "ai-gateway/generate-text",
          aiFormat: "object",
          aiModel: "openai/gpt-oss-120b:free",
          aiPrompt:
            "Review the incoming request for compliance, sensitive data exposure, public-channel risk, and unrestricted database access. Return whether it is compliant, the violation reason, and the recommended secure action.",
          aiSchema: JSON.stringify([
            { name: "compliant", type: "boolean" },
            { name: "violationReason", type: "string" },
            { name: "recommendedAction", type: "string" },
          ]),
          stepNumber: "2",
        },
      },
      {
        key: "compliant",
        type: "action",
        label: "Compliant?",
        description: "Approved path continues securely",
        position: { x: -240, y: -80 },
        config: {
          actionType: "Condition",
          condition: "{{policy.compliant}} === true",
          stepNumber: "3",
        },
      },
      {
        key: "sendAlert",
        type: "action",
        label: "Send Alert",
        description: "Notify compliance team in Slack",
        position: { x: 40, y: -220 },
        config: {
          actionType: "slack/send-message",
          slackChannel: "#compliance",
          slackMessage:
            "Policy review passed. Recommended secure action: {{policy.recommendedAction}}",
          stepNumber: "4",
        },
      },
      {
        key: "violates",
        type: "action",
        label: "Violates Policy?",
        description: "Restricted path for risky requests",
        position: { x: 40, y: 90 },
        config: {
          actionType: "Condition",
          condition: "{{policy.compliant}} !== true",
          stepNumber: "5",
        },
      },
      {
        key: "restrictAccess",
        type: "action",
        label: "Restrict Access",
        description: "Record restriction in database",
        position: { x: 300, y: 90 },
        config: {
          actionType: "Database Query",
          dbQuery:
            "insert into policy_events (status, reason, recommended_action) values ('restricted', '{{policy.violationReason}}', '{{policy.recommendedAction}}');",
          stepNumber: "6",
        },
      },
      {
        key: "writeEmail",
        type: "action",
        label: "Write Email",
        description: "AI Gateway drafts safe reply",
        position: { x: 560, y: 90 },
        config: {
          actionType: "ai-gateway/generate-text",
          aiFormat: "text",
          aiModel: "openai/gpt-oss-120b:free",
          aiPrompt:
            "Draft a clear, helpful, policy-safe email. Explain that the request cannot proceed because {{policy.violationReason}} and suggest this secure next step: {{policy.recommendedAction}}.",
          stepNumber: "7",
        },
      },
      {
        key: "sendEmail",
        type: "action",
        label: "Send Email",
        description: "Send secure response via Resend",
        position: { x: 820, y: 90 },
        config: {
          actionType: "resend/send-email",
          emailFrom: "Compliance <compliance@example.com>",
          emailTo: "requester@example.com",
          emailSubject: "Policy review update",
          emailBody: "{{writeEmail.text}}",
          stepNumber: "8",
        },
      },
    ],
    connections: [
      { source: "webhook", target: "policy", tone: "primary" },
      { source: "policy", target: "compliant", tone: "primary" },
      {
        source: "compliant",
        target: "sendAlert",
        label: "Compliant",
        tone: "success",
      },
      { source: "compliant", target: "violates", label: "Review" },
      { source: "violates", target: "restrictAccess", label: "Violates" },
      { source: "restrictAccess", target: "writeEmail" },
      { source: "writeEmail", target: "sendEmail" },
    ],
  },
  {
    slug: "webhook-to-slack-summary",
    title: "Webhook to Slack Summary",
    description: "Convert webhook payloads into human-readable Slack messages.",
    workflowName: "Webhook to Slack Summary",
    prompt: "When a webhook fires, summarize payload and notify the team",
    icon: Webhook,
    iconClassName:
      "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300",
    steps: [
      {
        key: "webhook",
        type: "trigger",
        label: "Webhook Trigger",
        description: "Payload received from an external app",
        position: { x: -260, y: -80 },
        config: {
          triggerType: "Webhook",
          webhookPath: "/api/webhooks/summary",
          stepNumber: "1",
        },
      },
      {
        key: "summary",
        type: "action",
        label: "Summarize Payload",
        description: "Supervea AI turns payload into a brief update",
        position: { x: 0, y: -80 },
        config: {
          actionType: "ai-gateway/generate-text",
          aiFormat: "text",
          aiModel: "openai/gpt-oss-120b:free",
          aiPrompt:
            "Summarize the webhook payload for an operations team. Keep it concise and action-oriented.",
          stepNumber: "2",
        },
      },
      {
        key: "slack",
        type: "action",
        label: "Notify Team",
        description: "Send the summary to Slack",
        position: { x: 260, y: -80 },
        config: {
          actionType: "slack/send-message",
          slackChannel: "#ops",
          slackMessage: "Webhook summary ready for review.",
          stepNumber: "3",
        },
      },
    ],
    connections: [
      { source: "webhook", target: "summary" },
      { source: "summary", target: "slack" },
    ],
  },
  {
    slug: "email-summary-to-database",
    title: "Email Summary to Database",
    description:
      "Summarize emails with AI and store key insights in your database.",
    workflowName: "Email Summary to Database",
    prompt: "Summarize new emails and save insights to PostgreSQL",
    icon: Mail,
    iconClassName:
      "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300",
    steps: [
      {
        key: "webhook",
        type: "trigger",
        label: "Email Webhook",
        description: "New email event received",
        position: { x: -260, y: -80 },
        config: {
          triggerType: "Webhook",
          webhookPath: "/api/webhooks/email",
          stepNumber: "1",
        },
      },
      {
        key: "summary",
        type: "action",
        label: "Summarize Email",
        description: "Extract key insights and action items",
        position: { x: 0, y: -80 },
        config: {
          actionType: "ai-gateway/generate-text",
          aiFormat: "text",
          aiModel: "openai/gpt-oss-120b:free",
          aiPrompt:
            "Summarize the email, identify customer intent, and list important follow-up items.",
          stepNumber: "2",
        },
      },
      {
        key: "database",
        type: "action",
        label: "Save Insights",
        description: "Store the summary in PostgreSQL",
        position: { x: 260, y: -80 },
        config: {
          actionType: "Database Query",
          dbQuery:
            "insert into email_insights (summary, source) values ('AI summary', 'email');",
          stepNumber: "3",
        },
      },
    ],
    connections: [
      { source: "webhook", target: "summary" },
      { source: "summary", target: "database" },
    ],
  },
  {
    slug: "lead-qualification-with-ai",
    title: "Lead Qualification with AI",
    description:
      "Score and qualify leads using AI, then route them to your CRM.",
    workflowName: "AI Lead Qualification Workflow",
    prompt: "Qualify new leads with AI and route high-priority leads",
    icon: UserRound,
    iconClassName:
      "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300",
    steps: [
      {
        key: "webhook",
        type: "trigger",
        label: "New Lead",
        description: "Lead captured from a form",
        position: { x: -390, y: -80 },
        config: {
          triggerType: "Webhook",
          webhookPath: "/api/webhooks/leads",
          stepNumber: "1",
        },
      },
      {
        key: "score",
        type: "action",
        label: "Score Lead",
        description: "Supervea AI evaluates fit and urgency",
        position: { x: -130, y: -80 },
        config: {
          actionType: "ai-gateway/generate-text",
          aiFormat: "object",
          aiModel: "openai/gpt-oss-120b:free",
          aiPrompt:
            "Score this lead from 1 to 100 and explain whether sales should follow up today.",
          aiSchema: JSON.stringify([
            { name: "score", type: "number" },
            { name: "priority", type: "string" },
          ]),
          stepNumber: "2",
        },
      },
      {
        key: "decision",
        type: "action",
        label: "High Priority?",
        description: "Route urgent leads faster",
        position: { x: 130, y: -80 },
        config: {
          actionType: "Condition",
          condition: "{{score.score}} >= 80",
          stepNumber: "3",
        },
      },
      {
        key: "slack",
        type: "action",
        label: "Alert Sales",
        description: "Notify the team in Slack",
        position: { x: 390, y: -180 },
        config: {
          actionType: "slack/send-message",
          slackChannel: "#sales",
          slackMessage:
            "High-priority lead scored {{score.score}}. Sales should follow up today.",
          stepNumber: "4",
        },
      },
      {
        key: "email",
        type: "action",
        label: "Send Nurture Email",
        description: "Follow up with a lower-priority lead",
        position: { x: 390, y: 40 },
        config: {
          actionType: "resend/send-email",
          emailFrom: "Sales <sales@example.com>",
          emailTo: "lead@example.com",
          emailSubject: "Thanks for your interest",
          emailBody:
            "Thanks for reaching out. Here are a few resources while our team reviews your request.",
          stepNumber: "4b",
        },
      },
    ],
    connections: [
      { source: "webhook", target: "score" },
      { source: "score", target: "decision" },
      { source: "decision", target: "slack", label: "Yes" },
      { source: "decision", target: "email", label: "No" },
    ],
  },
  {
    slug: "support-ticket-triage",
    title: "Support Ticket Triage",
    description:
      "Categorize support tickets and assign them to the right team.",
    workflowName: "Support Ticket Triage Workflow",
    prompt:
      "Classify new support tickets, summarize the issue, and route by priority",
    icon: Headphones,
    iconClassName:
      "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-300",
    steps: [
      {
        key: "webhook",
        type: "trigger",
        label: "Ticket Received",
        description: "A customer support ticket arrives",
        position: { x: -260, y: -80 },
        config: {
          triggerType: "Webhook",
          webhookPath: "/api/webhooks/support",
          stepNumber: "1",
        },
      },
      {
        key: "classify",
        type: "action",
        label: "Classify Ticket",
        description: "Identify category, urgency, and owner",
        position: { x: 0, y: -80 },
        config: {
          actionType: "ai-gateway/generate-text",
          aiFormat: "object",
          aiModel: "openai/gpt-oss-120b:free",
          aiPrompt:
            "Classify this support ticket by category, urgency, and recommended team owner.",
          aiSchema: JSON.stringify([
            { name: "category", type: "string" },
            { name: "urgency", type: "string" },
            { name: "owner", type: "string" },
          ]),
          stepNumber: "2",
        },
      },
      {
        key: "notify",
        type: "action",
        label: "Notify Owner",
        description: "Send routing details to Slack",
        position: { x: 260, y: -80 },
        config: {
          actionType: "slack/send-message",
          slackChannel: "#support",
          slackMessage: "A support ticket has been categorized and routed.",
          stepNumber: "3",
        },
      },
    ],
    connections: [
      { source: "webhook", target: "classify" },
      { source: "classify", target: "notify" },
    ],
  },
  {
    slug: "daily-operations-digest",
    title: "Daily Operations Digest",
    description: "Aggregate key metrics and send a daily digest to your team.",
    workflowName: "Daily Operations Digest",
    prompt:
      "Create a daily operations digest from key metrics and notify the team",
    icon: CalendarDays,
    iconClassName:
      "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-300",
    steps: [
      {
        key: "schedule",
        type: "trigger",
        label: "Daily Schedule",
        description: "Runs every weekday morning",
        position: { x: -390, y: -80 },
        config: {
          triggerType: "Schedule",
          schedule: "0 9 * * 1-5",
          stepNumber: "1",
        },
      },
      {
        key: "metrics",
        type: "action",
        label: "Fetch Metrics",
        description: "Pull key operational metrics",
        position: { x: -130, y: -80 },
        config: {
          actionType: "HTTP Request",
          httpMethod: "GET",
          endpoint: "https://api.example.com/metrics/daily",
          httpHeaders: "{}",
          httpBody: "{}",
          stepNumber: "2",
        },
      },
      {
        key: "digest",
        type: "action",
        label: "Write Digest",
        description: "Supervea AI summarizes the metrics",
        position: { x: 130, y: -80 },
        config: {
          actionType: "ai-gateway/generate-text",
          aiFormat: "text",
          aiModel: "openai/gpt-oss-120b:free",
          aiPrompt:
            "Write a concise operations digest with wins, risks, and action items.",
          stepNumber: "3",
        },
      },
      {
        key: "slack",
        type: "action",
        label: "Send Digest",
        description: "Post the digest to Slack",
        position: { x: 390, y: -80 },
        config: {
          actionType: "slack/send-message",
          slackChannel: "#operations",
          slackMessage: "Daily operations digest is ready.",
          stepNumber: "4",
        },
      },
    ],
    connections: [
      { source: "schedule", target: "metrics" },
      { source: "metrics", target: "digest" },
      { source: "digest", target: "slack" },
    ],
  },
];

function resolveTemplateReferences(
  value: string,
  stepIds: Map<string, string>,
  stepsByKey: Map<string, TemplateStep>
) {
  return value.replace(
    TEMPLATE_REFERENCE_REGEX,
    (match, stepKey, fieldPath) => {
      const id = stepIds.get(stepKey);
      const step = stepsByKey.get(stepKey);

      if (!(id && step)) {
        return match;
      }

      return `{{@${id}:${step.label}${fieldPath || ""}}}`;
    }
  );
}

function resolveConfigValue(
  value: unknown,
  stepIds: Map<string, string>,
  stepsByKey: Map<string, TemplateStep>
): unknown {
  if (typeof value === "string") {
    return resolveTemplateReferences(value, stepIds, stepsByKey);
  }

  if (Array.isArray(value)) {
    return value.map((item) => resolveConfigValue(item, stepIds, stepsByKey));
  }

  if (typeof value === "object" && value !== null) {
    const resolved: Record<string, unknown> = {};

    for (const [key, nestedValue] of Object.entries(value)) {
      resolved[key] = resolveConfigValue(nestedValue, stepIds, stepsByKey);
    }

    return resolved;
  }

  return value;
}

function resolveConfig(
  config: Record<string, unknown>,
  stepIds: Map<string, string>,
  stepsByKey: Map<string, TemplateStep>
) {
  return resolveConfigValue(config, stepIds, stepsByKey) as Record<
    string,
    unknown
  >;
}

function getTemplateEdgeStyle(tone?: TemplateConnection["tone"]) {
  if (tone === "success") {
    return { stroke: "#16a34a", strokeWidth: 2.75 };
  }

  if (tone === "primary") {
    return { stroke: "#2563eb", strokeWidth: 2.4 };
  }
}

export function getWorkflowTemplateBySlug(slug: string) {
  return WORKFLOW_TEMPLATES.find((template) => template.slug === slug);
}

export function createTemplateWorkflow(template: WorkflowTemplate): {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
} {
  const stepIds = new Map<string, string>();
  const stepsByKey = new Map<string, TemplateStep>();

  for (const step of template.steps) {
    stepIds.set(step.key, nanoid());
    stepsByKey.set(step.key, step);
  }

  const nodes = template.steps.map((step) => {
    const id = stepIds.get(step.key) || nanoid();

    return {
      id,
      type: step.type,
      position: step.position,
      data: {
        label: step.label,
        description: step.description,
        type: step.type,
        config: resolveConfig(step.config, stepIds, stepsByKey),
        status: "idle" as const,
      },
      selected: false,
    };
  });

  const edges = template.connections.flatMap((connection) => {
    const source = stepIds.get(connection.source);
    const target = stepIds.get(connection.target);

    if (!(source && target)) {
      return [];
    }

    const edge: WorkflowEdge = {
      id: nanoid(),
      source,
      target,
      label: connection.label,
      markerEnd: { type: MarkerType.ArrowClosed },
      style: getTemplateEdgeStyle(connection.tone),
      type: "animated",
    };

    return [edge];
  });

  return { nodes, edges };
}

export function WorkflowTemplatesPanel({
  leftOffset = 220,
}: WorkflowTemplatesPanelProps) {
  const [isOpen, setIsOpen] = useAtom(isTemplatePanelOpenAtom);
  const setAiPromptDraft = useSetAtom(aiPromptDraftAtom);
  const setCurrentWorkflowName = useSetAtom(currentWorkflowNameAtom);
  const setNodes = useSetAtom(nodesAtom);
  const setEdges = useSetAtom(edgesAtom);
  const setSelectedNode = useSetAtom(selectedNodeAtom);
  const setSelectedEdge = useSetAtom(selectedEdgeAtom);
  const setHasUnsavedChanges = useSetAtom(hasUnsavedChangesAtom);
  const [query, setQuery] = useState("");

  const filteredTemplates = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return WORKFLOW_TEMPLATES;
    }

    return WORKFLOW_TEMPLATES.filter((template) =>
      `${template.title} ${template.description}`
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [query]);

  const useTemplate = (template: WorkflowTemplate) => {
    const workflow = createTemplateWorkflow(template);

    setCurrentWorkflowName(template.workflowName);
    setAiPromptDraft(template.prompt);
    setSelectedNode(null);
    setSelectedEdge(null);
    setNodes(workflow.nodes);
    setEdges(workflow.edges);
    setHasUnsavedChanges(true);
    setIsOpen(false);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <aside
      className="pointer-events-auto absolute top-20 z-20 flex h-[calc(100%-5rem)] flex-col border-border border-r bg-background/95 shadow-xl backdrop-blur"
      style={{
        left: leftOffset,
        width: `min(calc(100% - ${leftOffset}px), 23.5rem)`,
      }}
    >
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <h2 className="font-semibold text-lg">Workflow Templates</h2>
        <Button
          aria-label="Close templates"
          className="size-8 text-muted-foreground"
          onClick={() => setIsOpen(false)}
          size="icon-sm"
          type="button"
          variant="ghost"
        >
          <X aria-hidden="true" className="size-4" />
        </Button>
      </div>

      <div className="px-5 pb-4">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label="Search templates"
            className="h-10 bg-background pl-9"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search templates"
            value={query}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-5">
        <p className="mb-2 text-muted-foreground text-sm">Recommended</p>
        <div className="space-y-2">
          {filteredTemplates.map((template) => {
            const Icon = template.icon;

            return (
              <article
                className="flex gap-3 rounded-lg border border-border bg-background p-3 shadow-sm transition-colors hover:bg-secondary/70"
                key={template.slug}
              >
                <div
                  className={`mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg ${template.iconClassName}`}
                >
                  <Icon aria-hidden="true" className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-sm leading-5">
                    {template.title}
                  </h3>
                  <p className="mt-1 text-muted-foreground text-xs leading-4">
                    {template.description}
                  </p>
                  <Button
                    className="mt-2 h-auto p-0 text-blue-600 text-xs hover:no-underline dark:text-blue-300"
                    onClick={() => useTemplate(template)}
                    type="button"
                    variant="link"
                  >
                    Use Template
                  </Button>
                </div>
              </article>
            );
          })}
        </div>

        {filteredTemplates.length === 0 && (
          <p className="rounded-lg border border-dashed p-4 text-center text-muted-foreground text-sm">
            No templates match your search.
          </p>
        )}

        <Button
          className="mt-3 h-auto gap-2 p-0 text-blue-600 text-sm hover:no-underline dark:text-blue-300"
          onClick={() => setQuery("")}
          type="button"
          variant="link"
        >
          Browse all templates
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </aside>
  );
}
