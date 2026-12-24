export type Language = "python" | "c";

export type GenerateResponse = {
  code: string;
  explanation: string;
  language: Language;
  learningNotes: string[];
  topic: string;
};

export type ExplainResponse = {
  whatItDoes: string;
  whyUsed: string;
  howItWorks: string;
  beginnerExplanation: string;
};

export type DebugResponse = {
  correctedCode: string;
  identifiedError: string;
  explanation: string;
  suggestions: string[];
  findings: Array<{
    category: string;
    location: string;
    explanation: string;
    correction: string;
  }>;
  detectable: boolean;
};

export class APIClientError extends Error {
  status: number;

  constructor(message: string, status = 500) {
    super(message);
    this.name = "APIClientError";
    this.status = status;
  }
}

async function requestJSON<T>(
  path: string,
  body: Record<string, unknown>,
): Promise<T> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 35_000);

  try {
    const response = await fetch(path, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: controller.signal,
      cache: "no-store",
    });

    const payload = (await response.json()) as {
      error?: string;
    } & Partial<T>;

    if (!response.ok) {
      throw new APIClientError(
        payload.error ?? "The request failed. Please try again.",
        response.status,
      );
    }

    return payload as T;
  } catch (error) {
    if (error instanceof APIClientError) {
      throw error;
    }

    if (error instanceof Error && error.name === "AbortError") {
      throw new APIClientError(
        "The request timed out. Please try again.",
        504,
      );
    }

    throw new APIClientError(
      "Could not reach SyntaxAI. Check your connection and try again.",
      502,
    );
  } finally {
    window.clearTimeout(timeout);
  }
}

export function generateCodeRequest(
  prompt: string,
  language: Language,
) {
  return requestJSON<GenerateResponse>("/api/generate", {
    prompt,
    language,
  });
}

export function explainCodeRequest(
  code: string,
  language: Language,
  lineNumber: number,
  question?: string,
) {
  return requestJSON<ExplainResponse>("/api/explain", {
    code,
    language,
    lineNumber,
    ...(question ? { question } : {}),
  });
}

export function debugCodeRequest(
  code: string,
  language: Language,
  errorDescription: string,
) {
  return requestJSON<DebugResponse>("/api/debug", {
    code,
    language,
    errorDescription,
  });
}
