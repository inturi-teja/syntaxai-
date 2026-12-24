"use client";

import {
  AlertTriangle,
  Bug,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { FormEvent, useState } from "react";
import { CodeEditor } from "@/components/CodeEditor";
import { DebugCodeEditor } from "@/components/DebugCodeEditor";
import { LoadingState } from "@/components/LoadingState";
import { recordProblemSolved } from "@/lib/activity";
import {
  APIClientError,
  debugCodeRequest,
  type DebugResponse,
  type Language,
} from "@/lib/api-client";

export function DebuggingWorkspace() {
  const [language, setLanguage] = useState<Language>("python");
  const [code, setCode] = useState("");
  const [errorDescription, setErrorDescription] = useState("");
  const [correctedCode, setCorrectedCode] = useState("");
  const [identifiedError, setIdentifiedError] = useState("");
  const [explanation, setExplanation] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [findings, setFindings] = useState<DebugResponse["findings"]>([]);
  const [isDebugging, setIsDebugging] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const [validationError, setValidationError] = useState("");
  const [debugError, setDebugError] = useState("");

  function selectLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage);
    setCode("");
    setCorrectedCode("");
    setIdentifiedError("");
    setExplanation("");
    setSuggestions([]);
    setFindings([]);
    setValidationError("");
  }

  function resetCode() {
    setCode("");
    setCorrectedCode("");
    setIdentifiedError("");
    setExplanation("");
    setSuggestions([]);
    setFindings([]);
  }

  async function debugCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!code.trim()) {
      setValidationError("Paste the code that needs debugging.");
      return;
    }

    if (!errorDescription.trim()) {
      setValidationError("Describe the error or unexpected behavior.");
      return;
    }

    setValidationError("");
    setDebugError("");
    setIsDebugging(true);
    setCorrectedCode("");
    setIdentifiedError("");
    setExplanation("");
    setSuggestions([]);
    setFindings([]);

    try {
      const result = await debugCodeRequest(
        code,
        language,
        errorDescription.trim(),
      );
      setCorrectedCode(result.correctedCode);
      setIdentifiedError(result.identifiedError);
      setExplanation(result.explanation);
      setSuggestions(result.suggestions);
      setFindings(result.findings);
      recordProblemSolved(language);
    } catch (error) {
      setDebugError(
        error instanceof APIClientError
          ? error.message
          : "Debugging failed. Please try again.",
      );
    } finally {
      setIsDebugging(false);
    }
  }

  async function copyCorrectedCode() {
    setCopyError("");

    try {
      await navigator.clipboard.writeText(correctedCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch (error) {
      console.error("SyntaxAI could not copy corrected code.", error);
      setCopyError("Copy failed. Select the code and copy it manually.");
    }
  }

  return (
    <form onSubmit={debugCode} className="grid gap-5 xl:grid-cols-2">
      <div className="space-y-5">
        <section className="glass-panel rounded-3xl p-4 sm:p-5">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-foreground">
                Broken program
              </p>
              <p className="mt-1 text-xs text-muted">
                Paste the code and describe what went wrong.
              </p>
            </div>
            <div className="inline-flex rounded-xl border border-border bg-background p-1">
              {(["python", "c"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => selectLanguage(option)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition-all focus-ring ${
                    language === option
                      ? "bg-brand text-white shadow-sm"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {option === "python" ? "Python" : "C"}
                </button>
              ))}
            </div>
          </div>

          <DebugCodeEditor
            code={code}
            language={language}
            onChange={setCode}
            onReset={resetCode}
          />

          <label className="mt-4 block">
            <span className="mb-2 block text-xs font-medium text-foreground">
              Error description
            </span>
            <textarea
              value={errorDescription}
              onChange={(event) => setErrorDescription(event.target.value)}
              rows={4}
              placeholder="Example: The program crashes with an IndexError..."
              className="w-full resize-none rounded-2xl border border-border bg-card px-4 py-3 text-sm leading-6 text-foreground placeholder:text-muted/70 focus:border-brand/50 focus:outline-none focus:ring-3 focus:ring-brand/10"
            />
          </label>

          {validationError && (
            <p role="alert" className="mt-2 text-xs text-red-500">
              {validationError}
            </p>
          )}
          {debugError && (
            <p role="alert" className="mt-2 text-xs text-red-500">
              {debugError}
            </p>
          )}

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="inline-flex items-center gap-2 text-[11px] text-muted">
              <Sparkles aria-hidden="true" className="size-3.5 text-brand" />
              Local rule engine • Works offline
            </p>
            <button
              type="submit"
              disabled={isDebugging}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-[#5b4cff] px-5 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(124,60,255,0.26)] transition-all hover:-translate-y-0.5 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60 focus-ring"
            >
              {isDebugging ? (
                <>
                  <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Debugging...
                </>
              ) : (
                <>
                  <WandSparkles aria-hidden="true" className="size-4" />
                  Debug Code
                </>
              )}
            </button>
          </div>
        </section>
      </div>

      <div className="space-y-5">
        {isDebugging ? (
          <div className="glass-panel-strong rounded-3xl">
            <LoadingState label="Finding the root cause..." />
          </div>
        ) : correctedCode ? (
          <>
            <CodeEditor
              code={correctedCode}
              language={language}
              selectedLine={null}
              copied={copied}
              copyError={copyError}
              onSelectLine={() => undefined}
              onCopy={copyCorrectedCode}
              onClear={() => setCorrectedCode("")}
            />

            <section className="glass-panel-strong rounded-3xl p-5">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <Bug aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    Error explanation
                  </h2>
                  <p className="text-xs text-muted">What went wrong and why</p>
                </div>
              </div>
              <p className="mb-3 rounded-2xl border border-brand/15 bg-brand-soft px-4 py-3 text-xs leading-5 text-brand">
                {identifiedError}
              </p>
              {findings.length > 0 && (
                <div className="mb-4 space-y-2">
                  {findings.map((finding) => (
                    <p
                      key={`${finding.category}-${finding.location}`}
                      className="rounded-2xl border border-border bg-background/40 p-3 text-xs leading-5 text-muted"
                    >
                      <strong className="text-foreground">
                        {finding.category}
                      </strong>{" "}
                      • {finding.location}: {finding.explanation}
                    </p>
                  ))}
                </div>
              )}
              <p className="text-sm leading-6 text-muted">{explanation}</p>
            </section>

            <section className="glass-panel-strong rounded-3xl p-5">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <Lightbulb aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    Suggested improvements
                  </h2>
                  <p className="text-xs text-muted">
                    Make the solution safer and clearer
                  </p>
                </div>
              </div>
              <ul className="space-y-3">
                {suggestions.map((suggestion) => (
                  <li
                    key={suggestion}
                    className="flex gap-3 rounded-2xl border border-border bg-background/40 p-3"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-brand"
                    />
                    <span className="text-xs leading-5 text-muted">
                      {suggestion}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </>
        ) : (
          <section className="glass-panel-strong grid min-h-[35rem] place-items-center rounded-3xl p-6 text-center">
            <div className="max-w-sm">
              <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-brand/20 bg-brand-soft text-brand">
                <AlertTriangle aria-hidden="true" className="size-6" />
              </span>
              <h2 className="mt-5 text-lg font-semibold text-foreground">
                Corrected code appears here
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Submit the broken program and an error description. SyntaxAI
                will identify the root cause and suggest a safer fix.
              </p>
            </div>
          </section>
        )}
      </div>
    </form>
  );
}
