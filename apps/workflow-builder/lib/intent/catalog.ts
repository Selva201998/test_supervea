/**
 * Workflow Catalog (Blueprint §2.2 / §4.3).
 *
 * Central registry of APPROVED workflows. Every executable workflow must exist
 * here (Principle 2 — Catalog-Driven Execution). Each entry is versioned and
 * references a template in the Template Registry.
 */

export interface CatalogEntry {
  /** Default trigger applied when compiling this workflow. */
  default_trigger: {
    type: "event_driven" | "scheduled" | "manual" | "webhook";
    source: string;
    event_type: string;
  };
  /** Human description used by the (deterministic) intent classifier fallback. */
  description: string;
  /** Keywords the deterministic classifier matches against (no AI required). */
  keywords: string[];
  name: string;
  status: "PUBLISHED" | "DRAFT" | "ARCHIVED";
  template_id: string;
  version: number;
  workflow_id: string;
}

export const WORKFLOW_CATALOG: Record<string, CatalogEntry> = {
  "AC-03": {
    workflow_id: "AC-03",
    name: "Invoice Compliance Validation",
    version: 1,
    status: "PUBLISHED",
    template_id: "invoice_compliance",
    default_trigger: {
      type: "event_driven",
      source: "email_service",
      event_type: "attachment.received",
    },
    description:
      "When a vendor invoice arrives, run compliance checks; if compliant and under threshold sync to records, otherwise escalate.",
    keywords: ["invoice", "compliance", "vendor", "audit", "notion", "$"],
  },
  "POL-01": {
    workflow_id: "POL-01",
    name: "Policy-Governed Review",
    version: 1,
    status: "PUBLISHED",
    template_id: "policy_review",
    default_trigger: {
      type: "webhook",
      source: "ingest_service",
      event_type: "request.received",
    },
    description:
      "When a request arrives, evaluate it against policy; alert on compliant, restrict access and notify on violation.",
    keywords: [
      "policy",
      "governed",
      "governance",
      "compliance review",
      "secure",
      "approval",
      "mask",
      "sensitive",
      "restrict",
    ],
  },
  "LG-01": {
    workflow_id: "LG-01",
    name: "Lead Qualification",
    version: 1,
    status: "PUBLISHED",
    template_id: "lead_qualification",
    default_trigger: {
      type: "event_driven",
      source: "crm_service",
      event_type: "lead.created",
    },
    description:
      "When a new lead is created, score it, branch on qualification, and route to sales or nurture.",
    keywords: ["lead", "qualification", "score", "crm", "sales", "nurture"],
  },
};

/** Set of approved workflow ids — used by the Validation Engine. */
export const ALLOWED_WORKFLOWS = new Set(Object.keys(WORKFLOW_CATALOG));

export function getCatalogEntry(workflowId: string): CatalogEntry | undefined {
  return WORKFLOW_CATALOG[workflowId];
}
