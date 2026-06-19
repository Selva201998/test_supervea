/**
 * POST /api/v3/use-cases/execute  (Blueprint §8)
 *
 * Runs a compiled workflow deterministically (topological order + structured
 * rule evaluation + governed/mock adapters). Accepts either a pre-compiled
 * `graph`, or a `user_intent` which is compiled first. Always re-validates
 * before execution — invalid graphs never run.
 */

import { NextResponse } from "next/server";
import { z } from "zod";
import { classifyIntent } from "@/lib/intent/classifier";
import { executePipeline } from "@/lib/intent/execution";
import { buildUseCase } from "@/lib/intent/graph-builder";
import { compiledGraphSchema } from "@/lib/intent/types";
import { validateCompiledGraph } from "@/lib/intent/validation";

export const runtime = "nodejs";
export const maxDuration = 30;

const requestSchema = z.object({
  org_id: z.string().default("demo_org"),
  user_intent: z.string().min(1).max(2000).optional(),
  graph: compiledGraphSchema.optional(),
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
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { org_id, user_intent } = parsed.data;
  let graph = parsed.data.graph;

  try {
    if (!graph) {
      if (!user_intent) {
        return NextResponse.json(
          { error: "Provide 'graph' or 'user_intent'" },
          { status: 400 }
        );
      }
      const classification = await classifyIntent(user_intent);
      graph = buildUseCase(classification, user_intent, org_id).graph;
    }

    const validation = validateCompiledGraph(graph);
    if (!validation.valid) {
      return NextResponse.json(
        { status: "BLOCKED", reason: "validation_failed", validation },
        { status: 422 }
      );
    }

    const result = executePipeline(graph);
    return NextResponse.json(result, { status: 200 });
  } catch (e) {
    return NextResponse.json(
      {
        status: "ERROR",
        error: e instanceof Error ? e.message : "execution failed",
      },
      { status: 500 }
    );
  }
}
