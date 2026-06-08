import { z } from "zod";

/**
 * Shared workflow contract.
 *
 * This schema is the single source of truth for:
 *  - the AI generation output (`/api/ai/workflow` constrains the model to it),
 *  - the client store / renderer types (inferred below),
 *  - the backend persistence contract (see WORKFLOW_ASSISTANT.md).
 *
 * Keep it conservative: every field the model can emit must be optional or
 * defaulted so a partial stream still type-checks while it fills in.
 */

/** Integrations the assistant is allowed to wire steps into. */
export const WORKFLOW_INTEGRATIONS = [
  "gmail",
  "google_calendar",
  "slack",
  "notion",
  "jira",
  "supervea",
  "webhook",
  "database",
  "resend",
  "ai_gateway",
] as const;

/** What kind of action a step performs. */
export const WORKFLOW_STEP_KINDS = [
  "trigger",
  "action",
  "condition",
  "delay",
  "ai",
] as const;

export const workflowStepSchema = z.object({
  /** Human-readable step title, e.g. "Summarize the email thread". */
  title: z.string().describe("Short imperative title for the step"),
  /** One-sentence explanation of what the step does and why. */
  description: z
    .string()
    .describe("One sentence explaining what this step does"),
  kind: z
    .enum(WORKFLOW_STEP_KINDS)
    .describe("The category of work this step performs"),
  integration: z
    .enum(WORKFLOW_INTEGRATIONS)
    .describe("Which connected app this step talks to"),
  /**
   * Free-form configuration the backend will resolve into a real API call.
   * The model fills in best-effort hints (channel, label, recipient, etc.).
   */
  config: z
    .record(z.string(), z.string())
    .default({})
    .describe("Best-effort key/value config hints for the backend"),
});

export const workflowTriggerSchema = z.object({
  title: z.string().describe("What starts the workflow"),
  description: z.string().describe("One sentence describing the trigger event"),
  integration: z.enum(WORKFLOW_INTEGRATIONS),
  /** e.g. "schedule", "event", "manual", "webhook". */
  type: z
    .enum(["manual", "schedule", "event", "webhook"])
    .describe("How the trigger fires"),
});

export const workflowSchema = z.object({
  name: z.string().describe("Concise workflow name, max ~6 words"),
  summary: z
    .string()
    .describe("One-paragraph plain-language summary of the automation"),
  trigger: workflowTriggerSchema,
  steps: z
    .array(workflowStepSchema)
    .min(1)
    .max(12)
    .describe("Ordered steps the workflow runs, top to bottom"),
});

export type WorkflowStep = z.infer<typeof workflowStepSchema>;
export type WorkflowTrigger = z.infer<typeof workflowTriggerSchema>;
export type Workflow = z.infer<typeof workflowSchema>;
export type WorkflowIntegration = (typeof WORKFLOW_INTEGRATIONS)[number];
export type WorkflowStepKind = (typeof WORKFLOW_STEP_KINDS)[number];
