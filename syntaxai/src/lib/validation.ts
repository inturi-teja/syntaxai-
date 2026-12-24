export type Language = "python" | "c";

type ValidationSuccess<T> = {
  success: true;
  data: T;
};

type ValidationFailure = {
  success: false;
  error: string;
};

export type ValidationResult<T> =
  | ValidationSuccess<T>
  | ValidationFailure;

export type GenerateRequest = {
  prompt: string;
  language: Language;
};

export type ExplainRequest = {
  code: string;
  language: Language;
  lineNumber: number;
  question?: string;
};

export type DebugRequest = {
  code: string;
  language: Language;
  errorDescription: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isLanguage(value: unknown): value is Language {
  return value === "python" || value === "c";
}

function isBoundedString(
  value: unknown,
  minimumLength: number,
  maximumLength: number,
): value is string {
  return (
    typeof value === "string" &&
    value.trim().length >= minimumLength &&
    value.length <= maximumLength
  );
}

export async function parseJsonBody(
  request: Request,
): Promise<ValidationResult<unknown>> {
  try {
    return { success: true, data: await request.json() };
  } catch {
    return {
      success: false,
      error: "Request body must contain valid JSON.",
    };
  }
}

export function validateGenerateRequest(
  value: unknown,
): ValidationResult<GenerateRequest> {
  if (!isRecord(value)) {
    return { success: false, error: "A JSON request body is required." };
  }

  if (!isBoundedString(value.prompt, 3, 1200)) {
    return {
      success: false,
      error: "Prompt must be between 3 and 1200 characters.",
    };
  }

  if (!isLanguage(value.language)) {
    return {
      success: false,
      error: 'Language must be either "python" or "c".',
    };
  }

  return {
    success: true,
    data: {
      prompt: value.prompt.trim(),
      language: value.language,
    },
  };
}

export function validateExplainRequest(
  value: unknown,
): ValidationResult<ExplainRequest> {
  if (!isRecord(value)) {
    return { success: false, error: "A JSON request body is required." };
  }

  if (!isBoundedString(value.code, 1, 20000)) {
    return {
      success: false,
      error: "Code must be between 1 and 20000 characters.",
    };
  }

  if (!isLanguage(value.language)) {
    return {
      success: false,
      error: 'Language must be either "python" or "c".',
    };
  }

  const lineCount = value.code.split("\n").length;

  if (
    typeof value.lineNumber !== "number" ||
    !Number.isInteger(value.lineNumber) ||
    value.lineNumber < 1 ||
    value.lineNumber > lineCount
  ) {
    return {
      success: false,
      error: "Line number must point to a valid code line.",
    };
  }

  if (
    value.question !== undefined &&
    !isBoundedString(value.question, 1, 500)
  ) {
    return {
      success: false,
      error: "Question must be between 1 and 500 characters.",
    };
  }

  return {
    success: true,
    data: {
      code: value.code,
      language: value.language,
      lineNumber: value.lineNumber,
      ...(typeof value.question === "string"
        ? { question: value.question.trim() }
        : {}),
    },
  };
}

export function validateDebugRequest(
  value: unknown,
): ValidationResult<DebugRequest> {
  if (!isRecord(value)) {
    return { success: false, error: "A JSON request body is required." };
  }

  if (!isBoundedString(value.code, 1, 20000)) {
    return {
      success: false,
      error: "Code must be between 1 and 20000 characters.",
    };
  }

  if (!isLanguage(value.language)) {
    return {
      success: false,
      error: 'Language must be either "python" or "c".',
    };
  }

  if (!isBoundedString(value.errorDescription, 3, 2500)) {
    return {
      success: false,
      error:
        "Error description must be between 3 and 2500 characters.",
    };
  }

  return {
    success: true,
    data: {
      code: value.code,
      language: value.language,
      errorDescription: value.errorDescription.trim(),
    },
  };
}
