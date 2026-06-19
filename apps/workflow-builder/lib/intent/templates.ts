/**
 * Template Registry (Blueprint §2.2 / §6).
 *
 * Stores approved deterministic graph templates. Each template defines a fixed
 * node set, edges and dependencies, plus the parameter injection points. The
 * topology is defined here in reviewed code (Principle 3) — it is NEVER invented
 * at runtime and NEVER produced by AI. The classifier-extracted parameters are
 * the only thing injected.
 */

import type { CompiledGraph } from "./types";

export interface TemplateParams {
  /** Numeric gate threshold (e.g. invoice limit, lead score). */
  threshold?: number;
}

type TemplateBuilder = (params: TemplateParams) => CompiledGraph;

/** AC-03 — Invoice Compliance Validation (blueprint §5.4 worked example). */
const invoiceCompliance: TemplateBuilder = ({ threshold = 5000 }) => ({
  nodes: {
    node_fetch_invoice_data: {
      primitive: "Fetch Data",
      parameters: {
        source: "email_attachment",
        extraction_profile: "vendor_invoice_parser",
      },
    },
    node_compliance_run: {
      primitive: "Run Code",
      parameters: {
        workflow_id: "AC-03",
        inputs: {
          amount: "$.node_fetch_invoice_data.output.extracted_total",
          vendor_id: "$.node_fetch_invoice_data.output.vendor_id",
        },
      },
    },
    node_conditional_gate: {
      primitive: "Conditional Split",
      parameters: {
        rules: {
          all: [
            {
              field: "$.node_compliance_run.output.is_compliant",
              operator: "eq",
              value: true,
            },
            {
              field: "$.node_fetch_invoice_data.output.extracted_total",
              operator: "lt",
              value: threshold,
            },
          ],
        },
        target_node: "node_notion_sync",
        default_target_node: "node_slack_escalation",
      },
    },
    node_notion_sync: {
      primitive: "HTTP Request",
      parameters: {
        adapter: "notion",
        action: "create_database_page",
        payload_mapping: {
          total: "$.node_fetch_invoice_data.output.extracted_total",
          status: "Compliant",
        },
      },
    },
    node_slack_escalation: {
      primitive: "HTTP Request",
      parameters: {
        adapter: "slack",
        action: "post_channel_message",
        payload_mapping: {
          text: "Alert: Invoice failed compliance or exceeds threshold.",
        },
      },
    },
  },
  edges: [
    {
      from: "node_fetch_invoice_data",
      to: "node_compliance_run",
      edge_type: "standard",
    },
    {
      from: "node_compliance_run",
      to: "node_conditional_gate",
      edge_type: "standard",
    },
    {
      from: "node_conditional_gate",
      to: "node_notion_sync",
      edge_type: "conditional_match",
    },
    {
      from: "node_conditional_gate",
      to: "node_slack_escalation",
      edge_type: "default",
    },
  ],
});

/** POL-01 — Policy-Governed Review. */
const policyReview: TemplateBuilder = () => ({
  nodes: {
    node_ingest: {
      primitive: "Fetch Data",
      parameters: { source: "webhook_payload" },
    },
    node_policy_engine: {
      primitive: "Run Code",
      parameters: {
        workflow_id: "POL-01",
        inputs: { payload: "$.node_ingest.output.payload" },
      },
    },
    node_policy_gate: {
      primitive: "Conditional Split",
      parameters: {
        rules: {
          all: [
            {
              field: "$.node_policy_engine.output.is_compliant",
              operator: "eq",
              value: true,
            },
          ],
        },
        target_node: "node_send_alert",
        default_target_node: "node_restrict_access",
      },
    },
    node_send_alert: {
      primitive: "HTTP Request",
      parameters: {
        adapter: "slack",
        action: "post_channel_message",
        payload_mapping: { text: "Request passed policy review." },
      },
    },
    node_restrict_access: {
      primitive: "HTTP Request",
      parameters: {
        adapter: "database",
        action: "restrict_access",
        payload_mapping: { reason: "policy_violation" },
      },
    },
    node_notify_email: {
      primitive: "HTTP Request",
      parameters: {
        adapter: "resend",
        action: "send_email",
        payload_mapping: { subject: "Policy violation flagged for review" },
      },
    },
  },
  edges: [
    { from: "node_ingest", to: "node_policy_engine", edge_type: "standard" },
    {
      from: "node_policy_engine",
      to: "node_policy_gate",
      edge_type: "standard",
    },
    {
      from: "node_policy_gate",
      to: "node_send_alert",
      edge_type: "conditional_match",
    },
    {
      from: "node_policy_gate",
      to: "node_restrict_access",
      edge_type: "default",
    },
    {
      from: "node_restrict_access",
      to: "node_notify_email",
      edge_type: "standard",
    },
  ],
});

/** LG-01 — Lead Qualification. */
const leadQualification: TemplateBuilder = ({ threshold = 70 }) => ({
  nodes: {
    node_fetch_lead: {
      primitive: "Fetch Data",
      parameters: { source: "crm_event" },
    },
    node_score: {
      primitive: "Run Code",
      parameters: {
        workflow_id: "LG-01",
        inputs: { lead: "$.node_fetch_lead.output.lead" },
      },
    },
    node_gate: {
      primitive: "Conditional Split",
      parameters: {
        rules: {
          all: [
            {
              field: "$.node_score.output.score",
              operator: "gte",
              value: threshold,
            },
          ],
        },
        target_node: "node_route_sales",
        default_target_node: "node_route_nurture",
      },
    },
    node_route_sales: {
      primitive: "HTTP Request",
      parameters: {
        adapter: "salesforce",
        action: "create_opportunity",
        payload_mapping: { lead: "$.node_fetch_lead.output.lead" },
      },
    },
    node_route_nurture: {
      primitive: "HTTP Request",
      parameters: {
        adapter: "hubspot",
        action: "add_to_sequence",
        payload_mapping: { lead: "$.node_fetch_lead.output.lead" },
      },
    },
  },
  edges: [
    { from: "node_fetch_lead", to: "node_score", edge_type: "standard" },
    { from: "node_score", to: "node_gate", edge_type: "standard" },
    {
      from: "node_gate",
      to: "node_route_sales",
      edge_type: "conditional_match",
    },
    { from: "node_gate", to: "node_route_nurture", edge_type: "default" },
  ],
});

export const TEMPLATE_REGISTRY: Record<string, TemplateBuilder> = {
  invoice_compliance: invoiceCompliance,
  policy_review: policyReview,
  lead_qualification: leadQualification,
};
