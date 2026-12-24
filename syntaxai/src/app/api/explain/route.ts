import {
  explainCode,
  RuleRequestError,
} from "@/lib/rule-api";
import {
  parseJsonBody,
  validateExplainRequest,
} from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const bodyResult = await parseJsonBody(request);

  if (!bodyResult.success) {
    return Response.json({ error: bodyResult.error }, { status: 400 });
  }

  const validation = validateExplainRequest(bodyResult.data);

  if (!validation.success) {
    return Response.json({ error: validation.error }, { status: 400 });
  }

  try {
    const result = await explainCode(validation.data);
    return Response.json(result);
  } catch (error) {
    if (error instanceof RuleRequestError) {
      return Response.json({ error: error.message }, { status: error.status });
    }

    console.error("Unexpected code explanation error.", error);
    return Response.json(
      { error: "Code explanation failed. Please try again." },
      { status: 500 },
    );
  }
}
