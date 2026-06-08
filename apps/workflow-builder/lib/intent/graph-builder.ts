/**
 * Deterministic Graph Builder (Blueprint §2.2 #6 / §7.2).
 *
 * Given a catalog workflow id + classifier-extracted parameters, assembles a
 * canonical UseCaseConfig from the Template Registry. It ONLY injects
 * parameters; it never alters topology and never invents nodes/edges. There is
 * no AI in this path — assembly is 100% deterministic.
 */

import { getCatalogEntry } from "./catalog";
import { TEMPLATE_REGISTRY, type TemplateParams } from "./templates";
import type { IntentExtraction, UseCaseConfig } from "./types";

export class CatalogResolutionError extends Error {}
export class TemplateResolutionError extends Error {}

/** Pull a numeric threshold out of free-form extracted parameters, if present. */
function readThreshold(params: Record<string, unknown>): number | undefined {
  const candidate =
    params.threshold ??
    params.invoice_limit_threshold ??
    params.qualification_score ??
    params.limit;
  if (typeof candidate === "number") {
    return candidate;
  }
  if (typeof candidate === "string" && candidate.trim() !== "") {
    const n = Number(candidate.replace(/[^0-9.]/g, ""));
    return Number.isNaN(n) ? undefined : n;
  }
  return undefined;
}

export function buildUseCase(
  extraction: IntentExtraction,
  naturalLanguageIntent: string,
  orgId: string
): UseCaseConfig {
  const entry = getCatalogEntry(extraction.target_workflow);
  if (!entry) {
    throw new CatalogResolutionError(
      `Workflow '${extraction.target_workflow}' does not exist in the catalog.`
    );
  }

  const template = TEMPLATE_REGISTRY[entry.template_id];
  if (!template) {
    throw new TemplateResolutionError(
      `Template '${entry.template_id}' is not registered.`
    );
  }

  const templateParams: TemplateParams = {
    threshold: readThreshold(extraction.parameters),
  };

  const graph = template(templateParams);

  return {
    use_case_metadata: {
      id: `uc_${entry.workflow_id.toLowerCase().replace(/[^a-z0-9]/g, "_")}_${orgId}`,
      version: entry.version,
      name: entry.name,
      natural_language_intent: naturalLanguageIntent,
    },
    trigger: {
      ...entry.default_trigger,
      filters: {},
    },
    graph,
  };
}
