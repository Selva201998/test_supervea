/**
 * Validation Engine (Blueprint §6).
 *
 * Runs BEFORE persistence and execution. Mirrors the Pydantic v2 validators in
 * the blueprint, in TypeScript:
 *   1. Schema validation (zod, done by the caller)
 *   2. Catalog validation (Run Code workflow_id exists)
 *   3. Topology validation (no cycles, no orphans, edge integrity)
 *   4. Reference validation (every $.<node>.output resolves to a real node)
 *   5. Adapter governance (only approved adapters + an action)
 *
 * This is the layer that makes invalid graphs impossible to publish — exactly
 * the failure mode the blueprint cites for AI-generated DAGs.
 */

import { ALLOWED_WORKFLOWS } from "./catalog";
import { ALLOWED_ADAPTERS, type CompiledGraph } from "./types";

export interface ValidationResult {
  errors: string[];
  valid: boolean;
}

const JSONPATH_REF = /\$\.(\w+)\.output/g;

/** Recursively collect $.<node>.output references from any parameter value. */
function collectRefs(value: unknown, out: string[]): void {
  if (typeof value === "string") {
    const matches = value.matchAll(JSONPATH_REF);
    for (const m of matches) {
      out.push(m[1]);
    }
    return;
  }
  if (Array.isArray(value)) {
    for (const v of value) {
      collectRefs(v, out);
    }
    return;
  }
  if (value && typeof value === "object") {
    for (const v of Object.values(value)) {
      collectRefs(v, out);
    }
  }
}

/** Kahn's algorithm — returns true if the graph contains a cycle. */
function hasCycle(nodeKeys: string[], edges: CompiledGraph["edges"]): boolean {
  const adjacency = new Map<string, string[]>();
  const incoming = new Map<string, number>();
  for (const k of nodeKeys) {
    adjacency.set(k, []);
    incoming.set(k, 0);
  }
  for (const e of edges) {
    adjacency.get(e.from)?.push(e.to);
    incoming.set(e.to, (incoming.get(e.to) ?? 0) + 1);
  }
  const queue = nodeKeys.filter((k) => (incoming.get(k) ?? 0) === 0);
  let visited = 0;
  while (queue.length > 0) {
    const curr = queue.shift() as string;
    visited += 1;
    for (const next of adjacency.get(curr) ?? []) {
      incoming.set(next, (incoming.get(next) ?? 0) - 1);
      if ((incoming.get(next) ?? 0) === 0) {
        queue.push(next);
      }
    }
  }
  return visited !== nodeKeys.length;
}

// biome-ignore lint/complexity/noExcessiveCognitiveComplexity: mirrors the blueprint's single validation pass
export function validateCompiledGraph(graph: CompiledGraph): ValidationResult {
  const errors: string[] = [];
  const nodeKeys = Object.keys(graph.nodes);
  const nodeKeySet = new Set(nodeKeys);

  // 3a. Edge integrity
  for (const edge of graph.edges) {
    if (!(nodeKeySet.has(edge.from) && nodeKeySet.has(edge.to))) {
      errors.push(
        `Edge links undefined structures: ${edge.from} -> ${edge.to}`
      );
    }
  }

  // 3b. Cycle detection
  if (errors.length === 0 && hasCycle(nodeKeys, graph.edges)) {
    errors.push(
      "Graph structural violation: cycle loop detected inside execution pipeline."
    );
  }

  // 3c. Orphan detection (only meaningful with >1 node)
  if (nodeKeys.length > 1) {
    const connected = new Set<string>();
    for (const edge of graph.edges) {
      connected.add(edge.from);
      connected.add(edge.to);
    }
    for (const k of nodeKeys) {
      if (!connected.has(k)) {
        errors.push(`Orphan node identified: '${k}' is not connected.`);
      }
    }
  }

  for (const [nodeId, node] of Object.entries(graph.nodes)) {
    // 4. Reference validation
    const refs: string[] = [];
    collectRefs(node.parameters, refs);
    for (const ref of refs) {
      if (!nodeKeySet.has(ref)) {
        errors.push(
          `Node '${nodeId}' references an undefined step source: '$.${ref}.output'`
        );
      }
    }

    // 2. Catalog validation for Run Code
    if (node.primitive === "Run Code") {
      const wid = node.parameters.workflow_id;
      if (typeof wid !== "string" || !ALLOWED_WORKFLOWS.has(wid)) {
        errors.push(
          `Node '${nodeId}': workflow_id '${String(wid)}' is not in the approved catalog.`
        );
      }
    }

    // 5. Adapter governance for HTTP Request
    if (node.primitive === "HTTP Request") {
      const adapter = node.parameters.adapter;
      if (
        typeof adapter !== "string" ||
        !(ALLOWED_ADAPTERS as readonly string[]).includes(adapter)
      ) {
        errors.push(
          `Node '${nodeId}': adapter '${String(adapter)}' is not a registered platform channel.`
        );
      }
      if (!("action" in node.parameters)) {
        errors.push(
          `Node '${nodeId}': HTTP Request must configure a target 'action'.`
        );
      }
    }
  }

  return { valid: errors.length === 0, errors };
}
