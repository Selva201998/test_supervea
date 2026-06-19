"use client";

import WorkflowStudio, { type WorkflowStudioConfig } from "./components/workflow-studio";

const INSTANT_CONFIG: WorkflowStudioConfig = {
    badge: "Instant Workflow",
    title: "Instant workflows for your business",
    description:
        "Describe what you need in plain language and Supervea instantly creates and runs the workflow for you. No manual coordination, no complex setup, just intelligent automations that turn instructions into real operational outcomes.",
    examples: [
        "Create a weekly meeting agenda",
        "Create a monthly business review",
        "Summarize my unread emails and save notes to Notion",
    ],
    connectedApps: [
        { name: "Gmail", color: "bg-red-500" },
        { name: "Calendar", color: "bg-blue-500" },
        { name: "Slack", color: "bg-violet-500" },
        { name: "Notion", color: "bg-neutral-700" },
        { name: "Jira", color: "bg-sky-500" },
    ],
    builderSubtitle: "Describe what you need and Supervea builds the workflow.",
    promptPlaceholder: "Describe a workflow, e.g. summarize unread emails and save notes to Notion",
    mode: "instant",
};

export default function InstantWorkflowPage() {
    return <WorkflowStudio config={INSTANT_CONFIG} />;
}
