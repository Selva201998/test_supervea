/**
 * Execution Engine (Blueprint §8).
 *
 * Deterministic, dependency-aware runtime:
 *   - builds execution order via topological sort
 *   - hydrates parameters from prior node outputs ($.<node>.output.<field>)
 *   - evaluates Conditional Split via the structured rule engine (no eval)
 *   - routes adapter actions through a governed registry (mocked here)
 *
 * Adapters are mocked so the pipeline is demonstrable end-to-end without real
 * credentials; the governance boundary ({adapter, action}) is preserved.
 */

import type { CompiledGraph, RuleElement } from "./types";

export interface ExecutionEvent {
  node: string;
  output?: Record<string, unknown>;
  primitive: string;
  status: "success" | "skipped";
}

export interface ExecutionResult {
  audit_trail: ExecutionEvent[];
  context: Record<string, { output: Record<string, unknown> }>;
  status: "SUCCESS" | "FAILED";
}

type Context = Record<string, { output: Record<string, unknown> }>;

/** Resolve "$.node.output.field" against the running context. */
function resolveJsonPath(path: string, context: Context): unknown {
  const parts = path.replace(/^\$\./, "").split(".");
  let scope: unknown = context;
  for (const key of parts) {
    if (scope && typeof scope === "object" && key in (scope as object)) {
      scope = (scope as Record<string, unknown>)[key];
    } else {
      return;
    }
  }
  return scope;
}

function hydrate(value: unknown, context: Context): unknown {
  if (typeof value === "string" && value.startsWith("$.")) {
    return resolveJsonPath(value, context);
  }
  if (Array.isArray(value)) {
    return value.map((v) => hydrate(v, context));
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = hydrate(v, context);
    }
    return out;
  }
  return value;
}

function compare(op: RuleElement["operator"], a: unknown, b: unknown): boolean {
  switch (op) {
    case "eq":
      return a === b;
    case "neq":
      return a !== b;
    case "lt":
      return Number(a) < Number(b);
    case "gt":
      return Number(a) > Number(b);
    case "lte":
      return Number(a) <= Number(b);
    case "gte":
      return Number(a) >= Number(b);
    case "contains":
      return String(a).includes(String(b));
    default:
      return false;
  }
}

function evaluateRules(
  rules: { all?: RuleElement[]; any?: RuleElement[] },
  context: Context
): boolean {
  const all = rules.all ?? [];
  const any = rules.any ?? [];
  const allPass = all.every((r) =>
    compare(r.operator, resolveJsonPath(r.field, context), r.value)
  );
  const anyPass =
    any.length === 0 ||
    any.some((r) =>
      compare(r.operator, resolveJsonPath(r.field, context), r.value)
    );
  return allPass && anyPass;
}

function topoOrder(graph: CompiledGraph): string[] {
  const keys = Object.keys(graph.nodes);
  const incoming = new Map<string, number>(keys.map((k) => [k, 0]));
  const adjacency = new Map<string, string[]>(keys.map((k) => [k, []]));
  for (const e of graph.edges) {
    adjacency.get(e.from)?.push(e.to);
    incoming.set(e.to, (incoming.get(e.to) ?? 0) + 1);
  }
  const queue = keys.filter((k) => (incoming.get(k) ?? 0) === 0);
  const order: string[] = [];
  while (queue.length > 0) {
    const curr = queue.shift() as string;
    order.push(curr);
    for (const next of adjacency.get(curr) ?? []) {
      incoming.set(next, (incoming.get(next) ?? 0) - 1);
      if ((incoming.get(next) ?? 0) === 0) {
        queue.push(next);
      }
    }
  }
  return order;
}

function descendants(graph: CompiledGraph, start: string): Set<string> {
  const adjacency = new Map<string, string[]>();
  for (const e of graph.edges) {
    if (!adjacency.has(e.from)) {
      adjacency.set(e.from, []);
    }
    adjacency.get(e.from)?.push(e.to);
  }
  const seen = new Set<string>();
  const stack = [...(adjacency.get(start) ?? [])];
  while (stack.length > 0) {
    const n = stack.pop() as string;
    if (!seen.has(n)) {
      seen.add(n);
      stack.push(...(adjacency.get(n) ?? []));
    }
  }
  return seen;
}

/** Mocked, governed adapter execution — preserves the {adapter, action} boundary. */
function runAdapter(
  parameters: Record<string, unknown>
): Record<string, unknown> {
  return {
    status: "success",
    adapter: parameters.adapter,
    action: parameters.action,
    resource_id: `ext_${Math.random().toString(36).slice(2, 10)}`,
  };
}

// biome-ignore lint/complexity/noExcessiveCognitiveComplexity: mirrors the blueprint's execute_pipeline
export function executePipeline(graph: CompiledGraph): ExecutionResult {
  const context: Context = {};
  const audit: ExecutionEvent[] = [];
  const skipping = new Set<string>();
  const order = topoOrder(graph);

  for (const nodeId of order) {
    if (skipping.has(nodeId)) {
      audit.push({
        node: nodeId,
        primitive: graph.nodes[nodeId].primitive,
        status: "skipped",
      });
      continue;
    }
    const node = graph.nodes[nodeId];
    let output: Record<string, unknown> = {};

    switch (node.primitive) {
      case "Fetch Data":
        output = {
          extracted_total: 4500,
          vendor_id: "vnd_demo_88",
          payload: { ok: true },
          lead: { id: "lead_1" },
        };
        break;
      case "Run Code":
        // Mocked domain logic result.
        output = { is_compliant: true, score: 82 };
        break;
      case "Conditional Split": {
        const params = hydrate(node.parameters, context) as {
          rules: { all?: RuleElement[]; any?: RuleElement[] };
        };
        const matched = evaluateRules(
          node.parameters.rules as { all?: RuleElement[] },
          context
        );
        const target = node.parameters.target_node as string;
        const fallback = node.parameters.default_target_node as string;
        const discarded = matched ? fallback : target;
        if (discarded) {
          skipping.add(discarded);
          for (const d of descendants(graph, discarded)) {
            skipping.add(d);
          }
        }
        void params;
        audit.push({
          node: nodeId,
          primitive: node.primitive,
          status: "success",
          output: { matched },
        });
        continue;
      }
      case "HTTP Request":
        output = runAdapter(node.parameters);
        break;
      case "Format JSON":
        output = { formatted: true };
        break;
      default:
        output = {};
    }

    context[nodeId] = { output };
    audit.push({
      node: nodeId,
      primitive: node.primitive,
      status: "success",
      output,
    });
  }

  return { status: "SUCCESS", audit_trail: audit, context };
}
