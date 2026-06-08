import { activateWorkflowRequestSchema } from "@/app/workspace/workflow/schema/activation.schema";
import { buildWorkflowActivation } from "@/app/workspace/workflow/lib/activation-runtime";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: unknown;

  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = activateWorkflowRequestSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Missing or invalid workflow payload" },
      { status: 400 },
    );
  }

  const activation = buildWorkflowActivation(
    parsed.data.workflow,
    parsed.data.mode,
  );

  return Response.json(activation);
}
