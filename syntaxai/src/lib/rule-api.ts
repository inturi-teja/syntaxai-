import "server-only";

import {
  debugRuleCode,
  explainRuleLine,
  generateRuleProgram,
  type DebugFinding,
} from "@/lib/rule-engine";
import type {
  DebugRequest,
  ExplainRequest,
  GenerateRequest,
  Language,
} from "@/lib/validation";

export type GenerateResult = {
  code: string;
  explanation: string;
  language: Language;
  learningNotes: string[];
  topic: ReturnType<typeof generateRuleProgram>["topic"];
};

export type ExplainResult = {
  whatItDoes: string;
  whyUsed: string;
  howItWorks: string;
  beginnerExplanation: string;
};

export type DebugResult = {
  correctedCode: string;
  identifiedError: string;
  explanation: string;
  suggestions: string[];
  findings: DebugFinding[];
  detectable: boolean;
};

export class RuleRequestError extends Error {
  status: number;

  constructor(message: string, status = 502) {
    super(message);
    this.name = "RuleRequestError";
    this.status = status;
  }
}

export async function generateCode(
  request: GenerateRequest,
): Promise<GenerateResult> {
  try {
    const result = generateRuleProgram(request.prompt, request.language);
    return { ...result, language: request.language };
  } catch (error) {
    throw new RuleRequestError(
      error instanceof Error
        ? error.message
        : "The requested topic is not supported.",
      422,
    );
  }
}

export async function explainCode(
  request: ExplainRequest,
): Promise<ExplainResult> {
  return explainRuleLine(
    request.code,
    request.language,
    request.lineNumber,
    request.question,
  );
}

export async function debugCode(
  request: DebugRequest,
): Promise<DebugResult> {
  return debugRuleCode(
    request.code,
    request.language,
    request.errorDescription,
  );
}
