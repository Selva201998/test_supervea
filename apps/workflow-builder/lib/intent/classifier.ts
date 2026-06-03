/**
 * Intent Classifier (Blueprint §1.3 / §7).
 *
 * The ONLY component where AI participates. It maps natural language onto a
 * single catalog workflow id and extracts parameters/flags. It NEVER produces
 * nodes, edges, code, routing, or adapters — that is assembled deterministically
 * downstream. Key invariant: the LLM only fills `IntentExtraction`.
 *
 * Runs without any AI key via a deterministic keyword classifier (so it works
 * on the free/local setup); when OPENROUTER_API_KEY is present it uses the LLM
 * for more robust intent understanding, still constrained to IntentExtraction.
 */

import { generateObject } from "ai";
import { getModel, isAiConfigured } from "@/lib/ai/provider";
import { WORKFLOW_CATALOG } from "./catalog";
import { intentExtractionSchema, type IntentExtraction } from "./types";

/** Pull a "$5,000" / "5000" style threshold out of free text. */
function extractThreshold(text: string): number | undefined {
  const match = text.match(/\$?\s?(\d[\d,]*)(?:\s?(k|thousand))?/i);
  if (!match) {
    return undefined;
  }
  let n = Number(match[1].replace(/,/g, ""));
  if (match[2]) {
    n *= 1000;
  }
  return Number.isNaN(n) ? undefined : n;
}

/**
 * Deterministic fallback: scores each catalog workflow by keyword hits and
 * picks the best. No AI, fully reproducible.
 */
export function classifyDeterministic(userIntent: string): IntentExtraction {
  const text = userIntent.toLowerCase();
  let best: { id: string; score: number } = { id: "AC-03", score: 0 };

  for (const entry of Object.values(WORKFLOW_CATALOG)) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (text.includes(kw.toLowerCase())) {
        score += 1;
      }
    }
    if (score > best.score) {
      best = { id: entry.workflow_id, score };
    }
  }

  const threshold = extractThreshold(userIntent);
  const confidence = best.score === 0 ? 0.4 : Math.min(0.95, 0.6 + best.score * 0.1);

  return {
    target_workflow: best.id,
    parameters: threshold === undefined ? {} : { threshold },
    confidence,
  };
}

/**
 * Primary classifier. Uses OpenRouter (constrained to IntentExtraction) when
 * configured; otherwise the deterministic fallback. Either way, the output is
 * only an intent + parameters — never a workflow structure.
 */
export async function classifyIntent(
  userIntent: string
): Promise<IntentExtraction> {
  // No provider configured → deterministic classification still works.
  if (!isAiConfigured()) {
    return classifyDeterministic(userIntent);
  }

  const catalogList = Object.values(WORKFLOW_CATALOG)
    .map((w) => `${w.workflow_id} — ${w.name}: ${w.description}`)
    .join("\n");

  try {
    // Provider chosen by the AI Abstraction Layer (OpenRouter/OpenAI/Anthropic/Gemini).
    const model = await getModel();
    const { object } = await generateObject({
      model,
      schema: intentExtractionSchema,
      system:
        "You are an enterprise operations router. Map the user's request to exactly ONE catalog workflow id and extract numeric thresholds/flags. " +
        "You MUST NOT invent workflows, nodes, edges, or logic — only choose from the catalog below and fill parameters.\n\n" +
        `Catalog:\n${catalogList}`,
      prompt: userIntent,
    });

    // Guardrail: if the model returns an id outside the catalog, fall back.
    if (!WORKFLOW_CATALOG[object.target_workflow]) {
      return classifyDeterministic(userIntent);
    }
    return object;
  } catch {
    // Any LLM/transport failure → deterministic classification still works.
    return classifyDeterministic(userIntent);
  }
}
