"use client";

import {
  CheckCircle2,
  Eye,
  Lightbulb,
  Send,
  Target,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { getDailyChallenge } from "@/data/daily-challenges";
import type { LearningLanguage } from "@/data/learning-paths";
import {
  evaluateChallengeAnswer,
  type ChallengeEvaluation,
} from "@/lib/challenge-engine";
import { recordPractice } from "@/lib/learning-progress";

export function DailyChallengeWorkspace() {
  const [language, setLanguage] = useState<LearningLanguage>("python");
  const [answer, setAnswer] = useState("");
  const [evaluation, setEvaluation] =
    useState<ChallengeEvaluation | null>(null);
  const [hintIndex, setHintIndex] = useState(-1);
  const [solutionVisible, setSolutionVisible] = useState(false);
  const [validationError, setValidationError] = useState("");
  const [challengeDate, setChallengeDate] = useState("");

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setChallengeDate(
        new Intl.DateTimeFormat("en", {
          weekday: "long",
          month: "long",
          day: "numeric",
        }).format(new Date()),
      );
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const challenge = getDailyChallenge(language);

  function selectLanguage(nextLanguage: LearningLanguage) {
    setLanguage(nextLanguage);
    setAnswer("");
    setEvaluation(null);
    setHintIndex(-1);
    setSolutionVisible(false);
    setValidationError("");
  }

  function submitAnswer() {
    if (!answer.trim()) {
      setValidationError("Write a code attempt before submitting.");
      return;
    }

    setValidationError("");
    const result = evaluateChallengeAnswer(answer, challenge);
    setEvaluation(result);
    setSolutionVisible(false);
    recordPractice(
      language,
      challenge.topic,
      result.passed ? "completed" : "attempted",
    );
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <section className="glass-panel-strong rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              {challengeDate || "Today"}
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground">
              {challenge.title}
            </h2>
          </div>

          <div className="inline-flex rounded-xl border border-border bg-background p-1">
            {(["python", "c"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => selectLanguage(option)}
                className={`rounded-lg px-4 py-2 text-xs font-medium transition-all focus-ring ${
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

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-full bg-brand-soft px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand">
            {challenge.difficulty}
          </span>
          <span className="rounded-full border border-border bg-background/40 px-3 py-1 text-[10px] font-medium text-muted">
            {challenge.topic}
          </span>
        </div>

        <p className="mt-5 text-sm leading-7 text-muted">
          {challenge.prompt}
        </p>

        <label className="mt-6 block">
          <span className="mb-2 block text-xs font-medium text-foreground">
            Your code attempt
          </span>
          <textarea
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            rows={15}
            spellCheck={false}
            aria-label="Daily challenge code answer"
            placeholder={
              language === "python"
                ? "Write your Python solution..."
                : "Write your C solution..."
            }
            className="w-full resize-y rounded-2xl border border-border bg-[#0d0b12] px-4 py-4 font-mono text-xs leading-6 text-white/80 caret-brand-bright outline-none placeholder:text-white/25 focus:border-brand/50 focus:ring-3 focus:ring-brand/10"
          />
        </label>

        {validationError && (
          <p role="alert" className="mt-2 text-xs text-red-500">
            {validationError}
          </p>
        )}

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-muted">
            Feedback checks required syntax rules. It does not execute your code.
          </p>
          <button
            type="button"
            onClick={submitAnswer}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-[#5b4cff] px-5 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(124,60,255,0.24)] transition-all hover:-translate-y-0.5 focus-ring"
          >
            <Send aria-hidden="true" className="size-4" />
            Submit answer
          </button>
        </div>
      </section>

      <aside className="space-y-5">
        <section className="glass-panel-strong rounded-3xl p-5">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
              <Target aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Rule-based feedback
              </h2>
              <p className="text-xs text-muted">
                Required programming rules
              </p>
            </div>
          </div>

          {evaluation ? (
            <div className="mt-5">
              <div
                className={`flex items-start gap-3 rounded-2xl border p-4 ${
                  evaluation.passed
                    ? "border-emerald-500/20 bg-emerald-500/10"
                    : "border-brand/20 bg-brand-soft"
                }`}
              >
                {evaluation.passed ? (
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-emerald-500"
                  />
                ) : (
                  <XCircle
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-brand"
                  />
                )}
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    {evaluation.matched}/{evaluation.total} rules matched
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    {evaluation.message}
                  </p>
                </div>
              </div>

              {!evaluation.passed && (
                <div className="mt-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Missing requirements
                  </p>
                  <ul className="mt-2 space-y-2">
                    {evaluation.missingRequirements.map((requirement) => (
                      <li
                        key={requirement}
                        className="rounded-xl border border-border bg-background/40 px-3 py-2 text-xs text-muted"
                      >
                        {requirement}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                type="button"
                onClick={() => setSolutionVisible((visible) => !visible)}
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-brand focus-ring"
              >
                <Eye aria-hidden="true" className="size-3.5" />
                {solutionVisible ? "Hide solution" : "Reveal solution"}
              </button>
              {solutionVisible && (
                <pre className="mt-3 overflow-x-auto rounded-2xl bg-[#0d0b12] p-4 font-mono text-[11px] leading-5 text-white/80">
                  {challenge.solution}
                </pre>
              )}
            </div>
          ) : (
            <p className="mt-5 text-sm leading-6 text-muted">
              Submit one code attempt to receive rule-based feedback.
            </p>
          )}
        </section>

        <section className="glass-panel rounded-3xl p-5">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
              <Lightbulb aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Hints
              </h2>
              <p className="text-xs text-muted">
                Reveal one at a time
              </p>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            {challenge.hints.map((hint, index) => (
              <button
                key={hint}
                type="button"
                onClick={() =>
                  setHintIndex((current) => (current === index ? -1 : index))
                }
                className="w-full rounded-xl border border-border bg-background/40 px-3 py-3 text-left text-xs text-muted transition-colors hover:border-brand/30 focus-ring"
              >
                Hint {index + 1}
              </button>
            ))}
          </div>
          {hintIndex >= 0 && (
            <p className="mt-4 rounded-2xl border border-brand/15 bg-brand-soft p-4 text-xs leading-5 text-muted">
              {challenge.hints[hintIndex]}
            </p>
          )}
        </section>
      </aside>
    </div>
  );
}
