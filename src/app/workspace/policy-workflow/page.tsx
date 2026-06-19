"use client";

import WorkflowStudio, { type WorkflowStudioConfig } from "../workflow/components/workflow-studio";

const POLICY_CONFIG: WorkflowStudioConfig = {
    badge: "Policy-Governed Workflows",
    title: "Policy governed workflows for your business",
    description:
        "Describe what you need in plain language and Supervea instantly creates a secure workflow for you. No risk of data leaks, no compliance headaches, public channels or unrestricted database access, just protected automations that turn instructions into secure operational outcomes.",
    examples: [
        "Create an automated compliance review",
        "Route customer data securely and mask sensitive information",
        "Enforce approval steps before updating database records",
    ],
    connectedApps: [
        { name: "Webhook", color: "bg-emerald-500" },
        { name: "Database", color: "bg-rose-500" },
        { name: "Slack", color: "bg-violet-500" },
        { name: "Resend", color: "bg-neutral-700" },
        { name: "Jira", color: "bg-sky-500" },
    ],
    builderSubtitle: "Describe what you need and Supervea builds a secure, policy-governed workflow.",
    promptPlaceholder: "Describe a governed workflow, e.g. mask customer data before database updates",
    mode: "policy",
};

export default function PolicyWorkflowPage() {
    return <WorkflowStudio config={POLICY_CONFIG} />;
}
