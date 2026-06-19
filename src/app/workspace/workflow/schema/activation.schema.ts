import { z } from "zod";
import { workflowSchema, workflowStepSchema, workflowTriggerSchema } from "./workflow.schema";

export const workflowModeSchema = z.enum(["instant", "policy"]);

export const activateWorkflowRequestSchema = z.object({
    workflow: workflowSchema,
    mode: workflowModeSchema.optional(),
});

export const activationCheckStatusSchema = z.enum(["passed", "warning", "failed"]);

export const activationStepStatusSchema = z.enum(["completed", "queued", "blocked"]);

export const activationCheckSchema = z.object({
    id: z.string(),
    label: z.string(),
    status: activationCheckStatusSchema,
    detail: z.string(),
});

export const activationStepSchema = workflowStepSchema.extend({
    id: z.string(),
    index: z.number(),
    status: activationStepStatusSchema,
});

export const workflowActivationSchema = z.object({
    id: z.string(),
    workflowName: z.string(),
    summary: z.string(),
    mode: workflowModeSchema,
    status: z.enum(["activated", "blocked"]),
    createdAt: z.string(),
    trigger: workflowTriggerSchema,
    steps: z.array(activationStepSchema),
    checks: z.array(activationCheckSchema),
    handoff: z.object({
        label: z.string(),
        href: z.string(),
    }),
});

export type WorkflowMode = z.infer<typeof workflowModeSchema>;
export type WorkflowActivation = z.infer<typeof workflowActivationSchema>;
