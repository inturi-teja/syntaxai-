"use client";

import {
  Bot,
  ChevronRight,
  CircleHelp,
  Send,
  Sparkles,
  TerminalSquare,
} from "lucide-react";
import { FormEvent, useState } from "react";
import { CodeEditor } from "@/components/CodeEditor";
import { LoadingState } from "@/components/LoadingState";
import { recordGeneratedProgram } from "@/lib/activity";
import {
  APIClientError,
  explainCodeRequest,
  generateCodeRequest,
  type ExplainResponse,
  type Language,
} from "@/lib/api-client";

export function PlaygroundWorkspace() {
  const [language, setLanguage] = useState<Language>("python");
  const [prompt, setPrompt] = useState(
    "Write a program to check whether a number is prime.",
  );
  const [code, setCode] = useState("");
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [lineExplanation, setLineExplanation] =
    useState<ExplainResponse | null>(null);
  const [generationExplanation, setGenerationExplanation] = useState("");
  const [learningNotes, setLearningNotes] = useState<string[]>([]);
  const [assistantQuestion, setAssistantQuestion] = useState("");
  const [assistantAnswer, setAssistantAnswer] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExplaining, setIsExplaining] = useState(false);
  const [isAsking, setIsAsking] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const [validationError, setValidationError] = useState("");
  const [generationError, setGenerationError] = useState("");
  const [lineError, setLineError] = useState("");

  function selectLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage);
    setCode("");
    setSelectedLine(null);
    setLineExplanation(null);
    setGenerationExplanation("");
    setLearningNotes([]);
    setGenerationError("");
    setLineError("");
  }

  async function generateCode() {
    if (!prompt.trim()) {
      setValidationError("Describe the program you want to create.");
      return;
    }

    setValidationError("");
    setGenerationError("");
    setIsGenerating(true);
    setSelectedLine(null);
    setLineExplanation(null);
    setGenerationExplanation("");
    setLearningNotes([]);

    try {
      const result = await generateCodeRequest(prompt.trim(), language);
      setCode(result.code);
      setGenerationExplanation(result.explanation);
      setLearningNotes(result.learningNotes);
      recordGeneratedProgram(language, result.topic);
    } catch (error) {
      setGenerationError(
        error instanceof APIClientError
          ? error.message
          : "Code generation failed. Please try again.",
      );
    } finally {
      setIsGenerating(false);
    }
  }

  async function selectLine(lineNumber: number) {
    setSelectedLine(lineNumber);
    setIsExplaining(true);
    setLineExplanation(null);
    setLineError("");

    try {
      const result = await explainCodeRequest(code, language, lineNumber);
      setLineExplanation(result);
    } catch (error) {
      setLineError(
        error instanceof APIClientError
          ? error.message
          : "Code explanation failed. Please try again.",
      );
    } finally {
      setIsExplaining(false);
    }
  }

  async function copyCode() {
    setCopyError("");

    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch (error) {
      console.error("SyntaxAI could not copy code.", error);
      setCopyError("Copy failed. Select the code and copy it manually.");
    }
  }

  function clearCode() {
    setCode("");
    setSelectedLine(null);
    setLineExplanation(null);
    setGenerationExplanation("");
    setLearningNotes([]);
    setGenerationError("");
    setLineError("");
    setAssistantAnswer("");
  }

  async function askAssistant(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (selectedLine === null) {
      setAssistantAnswer("Select a code line before asking a question.");
      return;
    }

    if (!assistantQuestion.trim()) {
      setAssistantAnswer("Enter a programming question to ask SyntaxAI.");
      return;
    }

    setIsAsking(true);
    setAssistantAnswer("");

    try {
      const result = await explainCodeRequest(
        code,
        language,
        selectedLine,
        assistantQuestion.trim(),
      );
      setAssistantAnswer(result.beginnerExplanation);
    } catch (error) {
      setAssistantAnswer(
        error instanceof APIClientError
          ? error.message
          : "The assistant request failed. Please try again.",
      );
    } finally {
      setIsAsking(false);
    }
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="space-y-5">
        <section className="glass-panel rounded-3xl p-4 sm:p-5">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-foreground">
                What do you want to build?
              </p>
              <p className="mt-1 text-xs text-muted">
                Describe the program in plain language.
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

          <textarea
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            aria-label="Programming question"
            rows={4}
            placeholder="Example: Write a Python program to check whether a number is prime."
            className="w-full resize-none rounded-2xl border border-border bg-card px-4 py-3 text-sm leading-6 text-foreground placeholder:text-muted/70 focus:border-brand/50 focus:outline-none focus:ring-3 focus:ring-brand/10"
          />

          {validationError && (
            <p role="alert" className="mt-2 text-xs text-red-500">
              {validationError}
            </p>
          )}
          {generationError && (
            <p role="alert" className="mt-2 text-xs text-red-500">
              {generationError}
            </p>
          )}

          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="inline-flex items-center gap-2 text-[11px] text-muted">
              <Sparkles aria-hidden="true" className="size-3.5 text-brand" />
              Local rule engine • Works offline
            </p>
            <button
              type="button"
              onClick={generateCode}
              disabled={isGenerating}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-[#5b4cff] px-5 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(124,60,255,0.26)] transition-all hover:-translate-y-0.5 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60 focus-ring"
            >
              {isGenerating ? (
                <>
                  <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles aria-hidden="true" className="size-4" />
                  Generate Code
                </>
              )}
            </button>
          </div>
        </section>

        {isGenerating ? (
          <div className="glass-panel-strong rounded-3xl">
            <LoadingState label="Building your program..." />
          </div>
        ) : (
          <>
            <CodeEditor
              code={code}
              language={language}
              selectedLine={selectedLine}
              copied={copied}
              copyError={copyError}
              onSelectLine={selectLine}
              onCopy={copyCode}
              onClear={clearCode}
            />
            {generationExplanation && (
              <section className="glass-panel rounded-3xl p-5">
                <h2 className="text-sm font-semibold text-foreground">
                  Program summary
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {generationExplanation}
                </p>
                {learningNotes.length > 0 && (
                  <div className="mt-4 grid gap-2 sm:grid-cols-3">
                    {learningNotes.map((note) => (
                      <p
                        key={note}
                        className="rounded-2xl border border-border bg-background/40 p-3 text-xs leading-5 text-muted"
                      >
                        {note}
                      </p>
                    ))}
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </div>

      <aside className="space-y-5">
        <section className="glass-panel-strong rounded-3xl p-5">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
              <CircleHelp aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Line Explanation
              </h2>
              <p className="text-xs text-muted">Click a code line to learn</p>
            </div>
          </div>

          {isExplaining ? (
            <LoadingState label="Understanding this line..." compact />
          ) : lineError ? (
            <p role="alert" className="text-sm leading-6 text-red-500">
              {lineError}
            </p>
          ) : selectedLine && lineExplanation ? (
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand/15 bg-brand-soft px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-brand">
                Line {selectedLine}
                <ChevronRight aria-hidden="true" className="size-3" />
                Rule explanation
              </div>
              <div className="space-y-4">
                {[
                  ["What it does", lineExplanation.whatItDoes],
                  ["Why it is used", lineExplanation.whyUsed],
                  ["How it works", lineExplanation.howItWorks],
                  ["Beginner explanation", lineExplanation.beginnerExplanation],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                      {label}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-background/40 p-4 text-center">
              <TerminalSquare
                aria-hidden="true"
                className="mx-auto size-5 text-muted"
              />
              <p className="mt-3 text-xs leading-5 text-muted">
                Select a line in the editor to see a beginner-friendly
                explanation.
              </p>
            </div>
          )}
        </section>

        <section className="glass-panel-strong rounded-3xl p-5">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
              <Bot aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Rule Assistant
              </h2>
              <p className="text-xs text-muted">Ask about this line</p>
            </div>
          </div>

          {assistantAnswer && (
            <div className="mb-4 rounded-2xl border border-border bg-background/50 p-4">
              <p className="text-xs leading-5 text-muted">{assistantAnswer}</p>
            </div>
          )}

          {isAsking && <LoadingState label="Thinking..." compact />}

          <form onSubmit={askAssistant}>
            <textarea
              value={assistantQuestion}
              onChange={(event) => setAssistantQuestion(event.target.value)}
              rows={3}
              aria-label="Ask the rule assistant"
              placeholder="Ask about a concept..."
              className="w-full resize-none rounded-2xl border border-border bg-card px-3.5 py-3 text-xs leading-5 text-foreground placeholder:text-muted/70 focus:border-brand/50 focus:outline-none focus:ring-3 focus:ring-brand/10"
            />
            <button
              type="submit"
              disabled={isAsking}
              className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card text-xs font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-brand/40 disabled:cursor-not-allowed disabled:opacity-60 focus-ring"
            >
              <Send aria-hidden="true" className="size-3.5" />
              Ask SyntaxAI
            </button>
          </form>
        </section>
      </aside>
    </div>
  );
}
