import {
  generateCode,
  RuleRequestError,
} from "@/lib/rule-api";
import {
  parseJsonBody,
  validateGenerateRequest,
} from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const bodyResult = await parseJsonBody(request);

  if (!bodyResult.success) {
    return Response.json({ error: bodyResult.error }, { status: 400 });
  }

  const validation = validateGenerateRequest(bodyResult.data);

  if (!validation.success) {
    return Response.json({ error: validation.error }, { status: 400 });
  }

  try {
    const result = await generateCode(validation.data);
    return Response.json(result);
  } catch (error) {
    if (error instanceof RuleRequestError) {
      return Response.json({ error: error.message }, { status: error.status });
    }

    console.error("Unexpected code generation error.", error);
    return Response.json(
      { error: "Code generation failed. Please try again." },
      { status: 500 },
    );
  }
}
