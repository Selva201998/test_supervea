/**
 * Intent-to-Execution L1 — Canonical contract.
 *
 * Mirrors the Supervea Technical Blueprint (SB-ITE-001-V3) §5 (Canonical JSONB
 * Workflow Document) and §6 (Validation Architecture). Implemented in TypeScript
 * so it runs inside the existing Next monorepo; module/field names match the
 * blueprint 1:1 so a future Python/FastAPI port is a mechanical translation.
 *
 * Non-negotiable principle (§1.3): AI never designs workflows. The LLM only
 * fills `IntentExtraction`; all graph structure is assembled deterministically.
 */

import { z } from "zod";

/** Exactly five execution primitives exist (§3). */
export const ALLOWED_PRIMITIVES = [
  "Fetch Data",
  "Run Code",
  "Conditional Split",
  "Format JSON",
  "HTTP Request",
] as const;
export type Primitive = (typeof ALLOWED_PRIMITIVES)[number];

/** Governed adapters (§11). Workflows reference {adapter, action}, never URLs. */
export const ALLOWED_ADAPTERS = [
  "notion",
  "slack",
  "resend",
  "salesforce",
  "hubspot",
  "sap",
  "database",
] as const;
export type Adapter = (typeof ALLOWED_ADAPTERS)[number];

/** Structured rule engine — no free-form expressions (§3 Conditional Split). */
export const ruleElementSchema = z.object({
  field: z.string(),
  operator: z.enum(["eq", "neq", "lt", "gt", "lte", "gte", "contains"]),
  value: z.unknown(),
});
export type RuleElement = z.infer<typeof ruleElementSchema>;

export const ruleEngineSchema = z.object({
  all: z.array(ruleElementSchema).optional(),
  any: z.array(ruleElementSchema).optional(),
});
export type RuleEngine = z.infer<typeof ruleEngineSchema>;

export const triggerSchema = z.object({
  type: z.enum(["event_driven", "scheduled", "manual", "webhook"]),
  source: z.string(),
  event_type: z.string().default("manual"),
  filters: z.record(z.string(), z.unknown()).default({}),
});
export type Trigger = z.infer<typeof triggerSchema>;

export const nodeSchema = z.object({
  primitive: z.enum(ALLOWED_PRIMITIVES),
  parameters: z.record(z.string(), z.unknown()).default({}),
});
export type WorkflowNode = z.infer<typeof nodeSchema>;

export const edgeSchema = z.object({
  from: z.string(),
  to: z.string(),
  edge_type: z
    .enum(["standard", "conditional_match", "default"])
    .default("standard"),
});
export type WorkflowEdge = z.infer<typeof edgeSchema>;

export const compiledGraphSchema = z.object({
  nodes: z.record(z.string(), nodeSchema),
  edges: z.array(edgeSchema),
});
export type CompiledGraph = z.infer<typeof compiledGraphSchema>;

export const useCaseConfigSchema = z.object({
  use_case_metadata: z.object({
    id: z.string(),
    version: z.number().int(),
    name: z.string(),
    natural_language_intent: z.string(),
  }),
  trigger: triggerSchema,
  graph: compiledGraphSchema,
});
export type UseCaseConfig = z.infer<typeof useCaseConfigSchema>;

/**
 * Flat model the LLM is allowed to produce (§7.1). It contains ONLY a catalog
 * workflow id, parameters and flags — never nodes, edges, code, or routing.
 */
export const intentExtractionSchema = z.object({
  target_workflow: z.string(),
  parameters: z.record(z.string(), z.unknown()).default({}),
  confidence: z.number().min(0).max(1).default(0.5),
});
export type IntentExtraction = z.infer<typeof intentExtractionSchema>;
