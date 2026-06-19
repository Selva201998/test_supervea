import { openai } from "@ai-sdk/openai";
import { streamObject } from "ai";
import { z } from "zod";
import { type Workflow, workflowSchema } from "@/app/workspace/workflow/schema/workflow.schema";

export const runtime = "nodejs";
// Workflow generation can take a few seconds; allow headroom.
export const maxDuration = 30;

const requestSchema = z.object({
    prompt: z.string().min(1).max(2000),
    mode: z.enum(["instant", "policy"]).optional().default("instant"),
});

const SYSTEM_PROMPT = `You are Supervea's Workflow Assistant. You turn a user's plain-language request into a concrete, runnable automation.

Rules:
- Produce a single workflow with one trigger and an ordered list of steps.
- Only use these integrations: gmail, google_calendar, slack, notion, jira, supervea, webhook, database, resend, ai_gateway.
- Prefer the fewest steps that fully accomplish the request (typically 2-6).
- Each step's "kind" must be one of: trigger, action, condition, delay, ai.
- Use "ai" steps for summarizing, drafting, classifying, or extracting.
- Put best-effort config hints in each step's "config" map (e.g. channel, label, recipient, dueIn).
- Keep titles short and imperative. Keep descriptions to one sentence.
- The name must be concise (max ~6 words).`;

/**
 * Deterministic, prompt-aware mock used when OPENAI_API_KEY is absent
 * (local dev / CI), mirroring the mock-first convention of the other
 * /api/ai/* routes. It pattern-matches the prompt to a sensible template so
 * the showcased examples ("weekly meeting agenda", "monthly business review")
 * render steps that actually match the request. Streamed in partial frames so
 * the client renders identically to live mode.
 */
function buildPolicyWorkflow(): Workflow {
    return {
        name: "Policy Governed Workflows",
        summary:
            "Evaluates every incoming request against your defined policies, alerts on compliant requests, restricts access and notifies stakeholders when a policy is violated.",
        trigger: {
            title: "Incoming request",
            description: "Fires when an external system calls the workflow webhook.",
            integration: "webhook",
            type: "webhook",
        },
        steps: [
            {
                title: "Policy Engine",
                description: "Evaluate the incoming request against your defined policies.",
                kind: "ai",
                integration: "ai_gateway",
                config: { evaluate: "policies" },
            },
            {
                title: "Compliant",
                description: "Continue when the request complies with policy.",
                kind: "condition",
                integration: "supervea",
                config: { when: "compliant" },
            },
            {
                title: "Send Alert",
                description: "Notify the compliance channel that the request passed.",
                kind: "action",
                integration: "slack",
                config: { channel: "#compliance" },
            },
            {
                title: "Violates Policy",
                description: "Branch when the request violates a policy.",
                kind: "condition",
                integration: "supervea",
                config: { when: "violation" },
            },
            {
                title: "Restrict Access",
                description: "Restrict database access for the flagged request.",
                kind: "action",
                integration: "database",
                config: { action: "restrict" },
            },
            {
                title: "Write Email",
                description: "Draft a compliance notification email for stakeholders.",
                kind: "ai",
                integration: "ai_gateway",
                config: { format: "email" },
            },
            {
                title: "Send Email",
                description: "Send the compliance notification to the stakeholder.",
                kind: "action",
                integration: "resend",
                config: { to: "stakeholder" },
            },
        ],
    };
}

function buildMockWorkflow(prompt: string, mode: "instant" | "policy"): Workflow {
    if (mode === "policy") {
        return buildPolicyWorkflow();
    }

    const p = prompt.toLowerCase();

    if (p.includes("meeting") || p.includes("agenda")) {
        return {
            name: "Weekly Meeting Agenda",
            summary:
                "Collects team updates and open work, prioritises talking points, then builds and shares a structured weekly agenda.",
            trigger: {
                title: "Every Monday at 9am",
                description: "Runs on a weekly schedule before the team sync.",
                integration: "google_calendar",
                type: "schedule",
            },
            steps: [
                {
                    title: "Collect team updates",
                    description: "Gather recent updates posted by each team member.",
                    kind: "action",
                    integration: "slack",
                    config: { channel: "#team-updates" },
                },
                {
                    title: "Pull open tasks and blockers",
                    description: "Fetch in-progress tasks and flagged blockers.",
                    kind: "action",
                    integration: "jira",
                    config: { status: "in_progress,blocked" },
                },
                {
                    title: "Prioritise discussion points",
                    description: "Use AI to rank topics by urgency and impact.",
                    kind: "ai",
                    integration: "supervea",
                    config: { rankBy: "urgency,impact" },
                },
                {
                    title: "Generate agenda",
                    description: "Draft a structured agenda from the prioritised points.",
                    kind: "ai",
                    integration: "supervea",
                    config: { format: "agenda" },
                },
                {
                    title: "Share agenda",
                    description: "Post the agenda to the team channel ahead of the call.",
                    kind: "action",
                    integration: "slack",
                    config: { channel: "#team" },
                },
            ],
        };
    }

    if (p.includes("business review") || p.includes("monthly") || (p.includes("report") && p.includes("review"))) {
        return {
            name: "Monthly Business Review",
            summary:
                "Pulls operational and performance data, summarises key metrics and trends, flags risks and opportunities, then generates a structured review report.",
            trigger: {
                title: "First of the month",
                description: "Runs monthly to compile the business review.",
                integration: "google_calendar",
                type: "schedule",
            },
            steps: [
                {
                    title: "Pull operational data",
                    description: "Collect operational and performance metrics for the month.",
                    kind: "action",
                    integration: "notion",
                    config: { source: "metrics-db" },
                },
                {
                    title: "Summarise key metrics and trends",
                    description: "Use AI to summarise headline numbers and month-over-month trends.",
                    kind: "ai",
                    integration: "supervea",
                    config: { period: "month" },
                },
                {
                    title: "Identify risks and opportunities",
                    description: "Highlight emerging risks and growth opportunities.",
                    kind: "ai",
                    integration: "supervea",
                    config: { lens: "risks,opportunities" },
                },
                {
                    title: "Generate review report",
                    description: "Compile a structured business review document.",
                    kind: "ai",
                    integration: "supervea",
                    config: { format: "report" },
                },
                {
                    title: "Share with leadership",
                    description: "Send the finished report to the leadership channel.",
                    kind: "action",
                    integration: "slack",
                    config: { channel: "#leadership" },
                },
            ],
        };
    }

    // Generic fallback: inbox triage.
    return {
        name: "Inbox Triage Automation",
        summary:
            "When an important email arrives, Supervea summarizes it, posts to Slack, and creates a follow-up task so nothing slips.",
        trigger: {
            title: "New important email",
            description: "Fires when an email lands in the Important label.",
            integration: "gmail",
            type: "event",
        },
        steps: [
            {
                title: "Summarize the thread",
                description: "Use AI to condense the email into 3 bullet points.",
                kind: "ai",
                integration: "supervea",
                config: { style: "bullets", maxPoints: "3" },
            },
            {
                title: "Post to Slack",
                description: "Send the summary to the team channel for visibility.",
                kind: "action",
                integration: "slack",
                config: { channel: "#inbox" },
            },
            {
                title: "Create follow-up task",
                description: "Add a task due in one day to reply to the sender.",
                kind: "action",
                integration: "supervea",
                config: { dueIn: "1d", priority: "medium" },
            },
        ],
    };
}

async function streamMock(prompt: string, mode: "instant" | "policy"): Promise<Response> {
    const workflow = buildMockWorkflow(prompt, mode);
    const encoder = new TextEncoder();

    const stream = new ReadableStream({
        async start(controller) {
            // Emit the object in a couple of partial frames so the UI shows
            // the same progressive-fill experience as the live model.
            const header = {
                name: workflow.name,
                summary: workflow.summary,
                trigger: workflow.trigger,
                steps: [] as Workflow["steps"],
            };
            controller.enqueue(encoder.encode(JSON.stringify(header)));
            await new Promise((r) => setTimeout(r, 350));

            for (let i = 0; i < workflow.steps.length; i++) {
                const partial = {
                    ...header,
                    steps: workflow.steps.slice(0, i + 1),
                };
                controller.enqueue(encoder.encode(`\n${JSON.stringify(partial)}`));
                await new Promise((r) => setTimeout(r, 300));
            }
            controller.close();
        },
    });

    return new Response(stream, {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "X-Workflow-Source": "mock",
        },
    });
}

export async function POST(req: Request) {
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return Response.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const parsed = requestSchema.safeParse(body);
    if (!parsed.success) {
        return Response.json({ error: "Missing or invalid 'prompt'" }, { status: 400 });
    }

    const { prompt, mode } = parsed.data;

    if (!process.env.OPENAI_API_KEY) {
        return streamMock(prompt, mode);
    }

    // In policy mode, steer the model toward secure, governed automations.
    const system =
        mode === "policy"
            ? `${SYSTEM_PROMPT}\n\nThis is a POLICY-GOVERNED workflow. Always include a policy-evaluation step, condition branches for compliant vs. violating requests, access restrictions for violations, and human/stakeholder notifications. Prefer the webhook, ai_gateway, database, slack and resend integrations.`
            : SYSTEM_PROMPT;

    const result = streamObject({
        model: openai("gpt-4o-mini"),
        schema: workflowSchema,
        system,
        prompt,
    });

    return result.toTextStreamResponse();
}
