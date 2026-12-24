import {
  debugCode,
  RuleRequestError,
} from "@/lib/rule-api";
import {
  parseJsonBody,
  validateDebugRequest,
} from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const bodyResult = await parseJsonBody(request);

  if (!bodyResult.success) {
    return Response.json({ error: bodyResult.error }, { status: 400 });
  }

  const validation = validateDebugRequest(bodyResult.data);

  if (!validation.success) {
    return Response.json({ error: validation.error }, { status: 400 });
  }

  try {
    const result = await debugCode(validation.data);
    return Response.json(result);
  } catch (error) {
    if (error instanceof RuleRequestError) {
      return Response.json({ error: error.message }, { status: error.status });
    }

    console.error("Unexpected debugging error.", error);
    return Response.json(
      { error: "Debugging failed. Please try again." },
      { status: 500 },
    );
  }
}
