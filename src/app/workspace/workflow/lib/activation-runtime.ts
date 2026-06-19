import type { WorkflowActivation, WorkflowMode } from "../schema/activation.schema";
import type { Workflow, WorkflowStep } from "../schema/workflow.schema";

const TRAILING_SLASH_REGEX = /\/$/;
const NON_SLUG_CHARACTER_REGEX = /[^a-z0-9]+/g;
const EDGE_SLUG_REGEX = /^-+|-+$/g;
const PUBLIC_CHANNEL_REGEX = /^#?(general|public|random)$/i;
const POLICY_KEYWORD_REGEX = /policy|compliance|compliant|violate|violation|restrict|mask|sensitive/i;

function slugify(value: string) {
    const slug = value.toLowerCase().trim().replace(NON_SLUG_CHARACTER_REGEX, "-").replace(EDGE_SLUG_REGEX, "");

    return slug || "workflow";
}

function getWorkflowBuilderBaseUrl() {
    const baseUrl = process.env.NEXT_PUBLIC_WORKFLOW_BUILDER_URL ?? "http://localhost:3001";

    return baseUrl.replace(TRAILING_SLASH_REGEX, "");
}

function inferMode(workflow: Workflow, mode?: WorkflowMode): WorkflowMode {
    if (mode) {
        return mode;
    }

    const searchable = [
        workflow.name,
        workflow.summary,
        ...workflow.steps.flatMap((step) => [step.title, step.description]),
    ].join(" ");

    return POLICY_KEYWORD_REGEX.test(searchable) ? "policy" : "instant";
}

function hasPolicyEngine(steps: WorkflowStep[]) {
    return steps.some(
        (step) =>
            (step.kind === "ai" || step.integration === "ai_gateway") &&
            POLICY_KEYWORD_REGEX.test(`${step.title} ${step.description}`)
    );
}

function hasRestrictionStep(steps: WorkflowStep[]) {
    return steps.some(
        (step) =>
            step.integration === "database" &&
            /restrict|deny|mask|redact|approval/i.test(`${step.title} ${step.description}`)
    );
}

function hasConditionStep(steps: WorkflowStep[]) {
    return steps.some((step) => step.kind === "condition");
}

function hasNotificationStep(steps: WorkflowStep[]) {
    return steps.some((step) => ["slack", "resend"].includes(step.integration));
}

function hasPublicSlackChannel(steps: WorkflowStep[]) {
    return steps.some((step) => {
        if (step.integration !== "slack") {
            return false;
        }

        const channel = step.config.channel;
        return typeof channel === "string" && PUBLIC_CHANNEL_REGEX.test(channel);
    });
}

function buildInstantChecks(workflow: Workflow): WorkflowActivation["checks"] {
    return [
        {
            id: "trigger",
            label: "Trigger configured",
            status: "passed",
            detail: `${workflow.trigger.title} starts the workflow.`,
        },
        {
            id: "steps",
            label: "Runnable step sequence",
            status: "passed",
            detail: `${workflow.steps.length} ordered steps are ready to run.`,
        },
        {
            id: "integrations",
            label: "Connected app plan",
            status: "passed",
            detail: "Each step maps to a supported Supervea integration.",
        },
    ];
}

function buildPolicyChecks(workflow: Workflow): WorkflowActivation["checks"] {
    const policyEngine = hasPolicyEngine(workflow.steps);
    const conditionStep = hasConditionStep(workflow.steps);
    const restrictionStep = hasRestrictionStep(workflow.steps);
    const notificationStep = hasNotificationStep(workflow.steps);
    const publicSlack = hasPublicSlackChannel(workflow.steps);

    return [
        {
            id: "policy-engine",
            label: "Policy engine",
            status: policyEngine ? "passed" : "failed",
            detail: policyEngine
                ? "AI Gateway checks the request before downstream actions run."
                : "Add an AI Gateway policy evaluation step before actions run.",
        },
        {
            id: "branching",
            label: "Compliant and violation paths",
            status: conditionStep ? "passed" : "failed",
            detail: conditionStep
                ? "The workflow has a condition branch for policy decisions."
                : "Add a condition branch for compliant versus violating requests.",
        },
        {
            id: "access-restriction",
            label: "Restricted data access",
            status: restrictionStep ? "passed" : "failed",
            detail: restrictionStep
                ? "Violations route through a database restriction step."
                : "Add a database step that restricts, masks, or denies unsafe access.",
        },
        {
            id: "stakeholder-notification",
            label: "Stakeholder notification",
            status: notificationStep ? "passed" : "warning",
            detail: notificationStep
                ? "Slack or Resend notifies the right stakeholder."
                : "Add Slack or Resend notification so people can review outcomes.",
        },
        {
            id: "public-channel",
            label: "No public channel exposure",
            status: publicSlack ? "warning" : "passed",
            detail: publicSlack
                ? "A public Slack channel was detected; use a private compliance channel."
                : "No unrestricted public Slack channel is configured.",
        },
    ];
}

function buildHandoff(workflow: Workflow, mode: WorkflowMode) {
    const baseUrl = getWorkflowBuilderBaseUrl();

    if (mode === "policy") {
        return {
            label: "Open Policy-Governed template in builder",
            href: `${baseUrl}/?template=policy-governed`,
        };
    }

    const prompt = `${workflow.name}: ${workflow.summary}`;
    return {
        label: "Open prompt in workflow builder",
        href: `${baseUrl}/?prompt=${encodeURIComponent(prompt)}`,
    };
}

export function buildWorkflowActivation(workflow: Workflow, mode?: WorkflowMode): WorkflowActivation {
    const resolvedMode = inferMode(workflow, mode);
    const checks = resolvedMode === "policy" ? buildPolicyChecks(workflow) : buildInstantChecks(workflow);
    const blocked = checks.some((check) => check.status === "failed");
    const stepStatus = blocked ? "blocked" : "completed";

    return {
        id: `run_${slugify(workflow.name)}_${Date.now().toString(36)}`,
        workflowName: workflow.name,
        summary: workflow.summary,
        mode: resolvedMode,
        status: blocked ? "blocked" : "activated",
        createdAt: new Date().toISOString(),
        trigger: workflow.trigger,
        steps: workflow.steps.map((step, index) => ({
            ...step,
            id: `step_${index + 1}_${slugify(step.title)}`,
            index: index + 1,
            status: stepStatus,
        })),
        checks,
        handoff: buildHandoff(workflow, resolvedMode),
    };
}
