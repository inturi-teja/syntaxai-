"use client";

import {
  CheckCircle2,
  Eye,
  Lightbulb,
  PlayCircle,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import {
  getDebuggingChallenges,
} from "@/data/debugging-challenges";
import type { LearningLanguage } from "@/data/learning-paths";
import { debugRuleCode } from "@/lib/rule-engine";

export function DebuggingLabWorkspace() {
  const [language, setLanguage] = useState<LearningLanguage>("python");
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [studentFix, setStudentFix] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);
  const [solutionVisible, setSolutionVisible] = useState(false);

  const challenges = getDebuggingChallenges(language);
  const challenge = challenges[challengeIndex] ?? challenges[0];

  function selectLanguage(nextLanguage: LearningLanguage) {
    setLanguage(nextLanguage);
    setChallengeIndex(0);
    setStudentFix("");
    setFeedback("");
    setIsCorrect(false);
    setHintVisible(false);
    setSolutionVisible(false);
  }

  function selectChallenge(index: number) {
    setChallengeIndex(index);
    setStudentFix("");
    setFeedback("");
    setIsCorrect(false);
    setHintVisible(false);
    setSolutionVisible(false);
  }

  function checkFix() {
    if (!studentFix.trim()) {
      setFeedback("Paste your corrected code before checking it.");
      setIsCorrect(false);
      return;
    }

    const result = debugRuleCode(
      studentFix,
      language,
      "student debugging attempt",
    );

    if (!result.detectable) {
      setFeedback(
        "The rule engine found no remaining detectable syntax error. Your fix is a good attempt.",
      );
      setIsCorrect(true);
      return;
    }

    const category = result.findings[0]?.category;
    setFeedback(
      category === challenge.category
        ? `The rule engine still detects ${category}. Compare your fix with the challenge hint.`
        : `The rule engine detected ${category}. Check whether it is the original problem or a new one.`,
    );
    setIsCorrect(false);
  }

  return (
    <section className="glass-panel-strong rounded-3xl p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Debugging Lab
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-foreground">
            Identify and fix common errors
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

      <div className="mt-6 grid gap-5 xl:grid-cols-[0.72fr_1fr]">
        <div className="space-y-3">
          {challenges.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectChallenge(index)}
              className={`w-full rounded-2xl border p-4 text-left transition-all focus-ring ${
                challengeIndex === index
                  ? "border-brand/40 bg-brand-soft"
                  : "border-border bg-background/40 hover:border-brand/30"
              }`}
            >
              <p className="text-sm font-medium text-foreground">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-muted">{item.category}</p>
            </button>
          ))}
        </div>

        <div>
          <pre className="overflow-x-auto rounded-2xl bg-[#0d0b12] p-5 font-mono text-xs leading-6 text-white/80">
            {challenge.brokenCode}
          </pre>

          <label className="mt-4 block">
            <span className="mb-2 block text-xs font-medium text-foreground">
              Your corrected code
            </span>
            <textarea
              value={studentFix}
              onChange={(event) => setStudentFix(event.target.value)}
              rows={10}
              spellCheck={false}
              className="w-full resize-y rounded-2xl border border-border bg-[#0d0b12] px-4 py-4 font-mono text-xs leading-6 text-white/80 caret-brand-bright outline-none placeholder:text-white/25 focus:border-brand/50 focus:ring-3 focus:ring-brand/10"
              placeholder="Paste your corrected version..."
            />
          </label>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={checkFix}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-brand px-4 text-xs font-semibold text-white focus-ring"
            >
              <PlayCircle aria-hidden="true" className="size-3.5" />
              Check fix
            </button>
            <button
              type="button"
              onClick={() => setHintVisible((visible) => !visible)}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 text-xs font-semibold text-foreground focus-ring"
            >
              <Lightbulb aria-hidden="true" className="size-3.5" />
              {hintVisible ? "Hide hint" : "Reveal hint"}
            </button>
            <button
              type="button"
              onClick={() => setSolutionVisible((visible) => !visible)}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 text-xs font-semibold text-foreground focus-ring"
            >
              <Eye aria-hidden="true" className="size-3.5" />
              {solutionVisible ? "Hide solution" : "Reveal solution"}
            </button>
          </div>

          {feedback && (
            <div
              className={`mt-4 flex items-start gap-3 rounded-2xl border p-4 ${
                isCorrect
                  ? "border-emerald-500/20 bg-emerald-500/10"
                  : "border-brand/20 bg-brand-soft"
              }`}
            >
              {isCorrect ? (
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
              <p className="text-xs leading-5 text-muted">{feedback}</p>
            </div>
          )}

          {hintVisible && (
            <p className="mt-4 rounded-2xl border border-border bg-background/40 p-4 text-xs leading-5 text-muted">
              {challenge.hint}
            </p>
          )}

          {solutionVisible && (
            <div className="mt-4">
              <pre className="overflow-x-auto rounded-2xl bg-[#0d0b12] p-5 font-mono text-xs leading-6 text-white/80">
                {challenge.solution}
              </pre>
              <p className="mt-3 text-xs leading-5 text-muted">
                {challenge.explanation}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
