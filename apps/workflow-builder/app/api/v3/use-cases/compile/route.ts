/**
 * POST /api/v3/use-cases/compile  (Blueprint §7.2)
 *
 * Intent → deterministic, validated workflow configuration.
 * Pipeline: classify intent (AI, params only) → resolve catalog → resolve
 * template → deterministic graph build → validate. AI never touches structure.
 */

import { NextResponse } from "next/server";
import { z } from "zod";
import { classifyIntent } from "@/lib/intent/classifier";
import {
  buildUseCase,
  CatalogResolutionError,
  TemplateResolutionError,
} from "@/lib/intent/graph-builder";
import { useCaseConfigSchema } from "@/lib/intent/types";
import { validateCompiledGraph } from "@/lib/intent/validation";

export const runtime = "nodejs";
export const maxDuration = 30;

const requestSchema = z.object({
  org_id: z.string().default("demo_org"),
  user_intent: z.string().min(1).max(2000),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Missing or invalid 'user_intent'" },
      { status: 400 }
    );
  }

  const { org_id, user_intent } = parsed.data;

  try {
    // 1. AI classifies intent ONLY (workflow id + params).
    const classification = await classifyIntent(user_intent);

    // 2–4. Deterministic catalog → template → graph assembly (no AI).
    const useCase = buildUseCase(classification, user_intent, org_id);

    // 5. Validate (schema + topology + references + adapter governance).
    const validation = validateCompiledGraph(useCase.graph);
    const schemaOk = useCaseConfigSchema.safeParse(useCase).success;

    if (!(validation.valid && schemaOk)) {
      return NextResponse.json(
        {
          status: "INVALID",
          classification,
          validation: schemaOk
            ? validation
            : {
                valid: false,
                errors: [...validation.errors, "schema validation failed"],
              },
          use_case: useCase,
        },
        { status: 422 }
      );
    }

    return NextResponse.json(
      { status: "COMPILED", classification, validation, use_case: useCase },
      { status: 201 }
    );
  } catch (e) {
    if (
      e instanceof CatalogResolutionError ||
      e instanceof TemplateResolutionError
    ) {
      return NextResponse.json(
        { status: "ERROR", error: e.message },
        { status: 422 }
      );
    }
    return NextResponse.json(
      {
        status: "ERROR",
        error: e instanceof Error ? e.message : "compile failed",
      },
      { status: 500 }
    );
  }
}
