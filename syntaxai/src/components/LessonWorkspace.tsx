"use client";

import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Code2,
  Eye,
  Lightbulb,
  PlayCircle,
  Trophy,
} from "lucide-react";
import { useEffect, useState } from "react";
import { getLessonContent } from "@/data/lesson-content";
import type { LearningLanguage } from "@/data/learning-paths";
import {
  completeLesson,
  loadLearningProgress,
  recordQuizScore,
} from "@/lib/learning-progress";
import { explainRuleLine } from "@/lib/rule-engine";
import { tokenizeCodeLine } from "@/lib/syntax";

type LessonWorkspaceProps = {
  language: LearningLanguage;
  day: number;
};

type Section = "overview" | "examples" | "practice" | "debug" | "quiz";

const syntaxClasses = {
  keyword: "text-[#b68cff]",
  string: "text-[#67d7b1]",
  comment: "text-white/35 italic",
  number: "text-[#ffca80]",
  function: "text-[#8aa6ff]",
};

export function LessonWorkspace({
  language,
  day,
}: LessonWorkspaceProps) {
  const lesson = getLessonContent(language, day);
  const [section, setSection] = useState<Section>("overview");
  const [selectedExample, setSelectedExample] = useState(0);
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [lineExplanation, setLineExplanation] = useState("");
  const [revealedHints, setRevealedHints] = useState<Set<number>>(new Set());
  const [revealedSolutions, setRevealedSolutions] = useState<
    Set<number>
  >(new Set());
  const [debugHintVisible, setDebugHintVisible] = useState(false);
  const [debugSolutionVisible, setDebugSolutionVisible] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Array<number | null>>(
    lesson.quiz.map(() => null),
  );
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const progress = loadLearningProgress();
      setCompleted(
        progress.completedLessons[language].includes(day),
      );
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [language, day]);

  function selectExample(index: number) {
    setSelectedExample(index);
    setSelectedLine(null);
    setLineExplanation("");
  }

  function selectLine(lineNumber: number) {
    setSelectedLine(lineNumber);
    const code = lesson.examples[selectedExample].code;
    const result = explainRuleLine(code, language, lineNumber);
    setLineExplanation(result.beginnerExplanation);
  }

  function toggleHint(index: number) {
    setRevealedHints((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  function toggleSolution(index: number) {
    setRevealedSolutions((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  function answerQuiz(questionIndex: number, optionIndex: number) {
    setQuizAnswers((current) =>
      current.map((answer, index) =>
        index === questionIndex ? optionIndex : answer,
      ),
    );
  }

  function submitQuiz() {
    const score = lesson.quiz.reduce(
      (total, question, index) =>
        total + (quizAnswers[index] === question.answer ? 1 : 0),
      0,
    );
    setQuizScore(score);
    setQuizSubmitted(true);
    recordQuizScore(language, day, score, lesson.quiz.length);
  }

  function markComplete() {
    completeLesson(language, day);
    setCompleted(true);
  }

  const tabs: Array<{ id: Section; label: string }> = [
    { id: "overview", label: "Overview" },
    { id: "examples", label: "Examples" },
    { id: "practice", label: "Practice" },
    { id: "debug", label: "Debugging" },
    { id: "quiz", label: "Quiz" },
  ];

  return (
    <div>
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Day {day} • {language === "c" ? "C" : "Python"}
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-foreground">
            {lesson.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={markComplete}
          disabled={completed}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-[#5b4cff] px-5 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(124,60,255,0.24)] transition-all hover:-translate-y-0.5 disabled:cursor-default disabled:opacity-70 focus-ring"
        >
          <CheckCircle2 aria-hidden="true" className="size-4" />
          {completed ? "Lesson completed" : "Mark lesson complete"}
        </button>
      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto rounded-2xl border border-border bg-card p-1.5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSection(tab.id)}
            className={`shrink-0 rounded-xl px-4 py-2.5 text-xs font-medium transition-all focus-ring ${
              section === tab.id
                ? "bg-brand text-white shadow-sm"
                : "text-muted hover:bg-brand-soft/60 hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {section === "overview" && (
        <div className="grid gap-5 lg:grid-cols-[1fr_0.72fr]">
          <section className="glass-panel-strong rounded-3xl p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
                <BookOpen aria-hidden="true" className="size-5" />
              </span>
              <h3 className="text-lg font-semibold text-foreground">
                Topic introduction
              </h3>
            </div>
            <p className="mt-5 text-sm leading-7 text-muted">
              {lesson.introduction}
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              {lesson.explanation}
            </p>

            <div className="mt-7">
              <h4 className="text-sm font-semibold text-foreground">
                Important definitions
              </h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {lesson.definitions.map((definition) => (
                  <div
                    key={definition.term}
                    className="rounded-2xl border border-border bg-background/40 p-4"
                  >
                    <p className="text-xs font-semibold text-brand">
                      {definition.term}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-muted">
                      {definition.meaning}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="glass-panel rounded-3xl p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
                <Code2 aria-hidden="true" className="size-5" />
              </span>
              <h3 className="text-lg font-semibold text-foreground">
                Syntax guide
              </h3>
            </div>
            <p className="mt-5 text-sm leading-7 text-muted">
              {lesson.syntax}
            </p>
            <div className="mt-5 rounded-2xl border border-border bg-background/50 p-4">
              <p className="text-[10px] uppercase tracking-[0.14em] text-muted">
                Common mistakes
              </p>
              <ul className="mt-3 space-y-3">
                {lesson.commonMistakes.map((mistake) => (
                  <li
                    key={mistake}
                    className="flex gap-2 text-xs leading-5 text-muted"
                  >
                    <ChevronRight
                      aria-hidden="true"
                      className="mt-0.5 size-3.5 shrink-0 text-brand"
                    />
                    {mistake}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      )}

      {section === "examples" && (
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
          <section className="glass-panel-strong overflow-hidden rounded-3xl">
            <div className="flex gap-2 overflow-x-auto border-b border-border p-3">
              {lesson.examples.map((example, index) => (
                <button
                  key={example.title}
                  type="button"
                  onClick={() => selectExample(index)}
                  className={`shrink-0 rounded-xl px-3 py-2 text-xs font-medium focus-ring ${
                    selectedExample === index
                      ? "bg-brand text-white"
                      : "text-muted hover:bg-brand-soft/60 hover:text-foreground"
                  }`}
                >
                  {example.title}
                </button>
              ))}
            </div>

            <div className="bg-[#0d0b12] p-3 sm:p-5">
              <div className="font-mono text-xs leading-6 sm:text-[13px]">
                {lesson.examples[selectedExample].code
                  .split("\n")
                  .map((line, index) => (
                    <button
                      key={`${index}-${line}`}
                      type="button"
                      onClick={() => selectLine(index + 1)}
                      className={`grid w-full grid-cols-[2.25rem_1fr] gap-3 rounded-lg px-2 text-left transition-colors focus-ring ${
                        selectedLine === index + 1
                          ? "bg-brand/15"
                          : "hover:bg-white/[0.045]"
                      }`}
                    >
                      <span className="select-none text-right text-white/25">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <code className="whitespace-pre text-white/80">
                        {tokenizeCodeLine(line).map((token, tokenIndex) => (
                          <span
                            key={`${tokenIndex}-${token.text}`}
                            className={
                              token.kind
                                ? syntaxClasses[token.kind]
                                : undefined
                            }
                          >
                            {token.text}
                          </span>
                        ))}
                        {line.length === 0 && "\u00a0"}
                      </code>
                    </button>
                  ))}
              </div>
            </div>
          </section>

          <aside className="glass-panel-strong rounded-3xl p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
                <CircleHelp aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Line explanation
                </h3>
                <p className="text-xs text-muted">
                  Click a code line
                </p>
              </div>
            </div>
            {selectedLine ? (
              <div className="mt-5">
                <p className="inline-flex rounded-full bg-brand-soft px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-brand">
                  Line {selectedLine}
                </p>
                <p className="mt-4 text-sm leading-6 text-muted">
                  {lineExplanation}
                </p>
              </div>
            ) : (
              <p className="mt-5 text-sm leading-6 text-muted">
                Select a line in the example to see a beginner-friendly rule-
                based explanation.
              </p>
            )}
          </aside>
        </div>
      )}

      {section === "practice" && (
        <section className="grid gap-4 lg:grid-cols-3">
          {lesson.practiceQuestions.map((question, index) => (
            <article
              key={question.question}
              className="glass-panel-strong rounded-3xl p-5"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-brand-soft px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand">
                  {question.difficulty}
                </span>
                <span className="text-xs text-muted">Question {index + 1}</span>
              </div>
              <p className="mt-4 text-sm font-medium leading-6 text-foreground">
                {question.question}
              </p>
              <button
                type="button"
                onClick={() => toggleHint(index)}
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-brand focus-ring"
              >
                <Lightbulb aria-hidden="true" className="size-3.5" />
                {revealedHints.has(index) ? "Hide hint" : "Reveal hint"}
              </button>
              {revealedHints.has(index) && (
                <p className="mt-3 rounded-2xl border border-border bg-background/40 p-3 text-xs leading-5 text-muted">
                  {question.hint}
                </p>
              )}
              <button
                type="button"
                onClick={() => toggleSolution(index)}
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-foreground focus-ring"
              >
                <Eye aria-hidden="true" className="size-3.5" />
                {revealedSolutions.has(index)
                  ? "Hide solution"
                  : "Reveal solution"}
              </button>
              {revealedSolutions.has(index) && (
                <pre className="mt-3 overflow-x-auto rounded-2xl bg-[#0d0b12] p-3 font-mono text-[11px] leading-5 text-white/80">
                  {question.solution}
                </pre>
              )}
            </article>
          ))}
        </section>
      )}

      {section === "debug" && (
        <section className="glass-panel-strong rounded-3xl p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
              <PlayCircle aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Find and fix the error
              </h3>
              <p className="text-xs text-muted">
                Identify the mistake before revealing the solution.
              </p>
            </div>
          </div>

          <pre className="mt-5 overflow-x-auto rounded-2xl bg-[#0d0b12] p-5 font-mono text-xs leading-6 text-white/80">
            {lesson.debugExercise.brokenCode}
          </pre>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setDebugHintVisible((visible) => !visible)}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 text-xs font-semibold text-foreground focus-ring"
            >
              <Lightbulb aria-hidden="true" className="size-3.5" />
              {debugHintVisible ? "Hide hint" : "Reveal hint"}
            </button>
            <button
              type="button"
              onClick={() =>
                setDebugSolutionVisible((visible) => !visible)
              }
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 text-xs font-semibold text-foreground focus-ring"
            >
              <Eye aria-hidden="true" className="size-3.5" />
              {debugSolutionVisible ? "Hide solution" : "Reveal solution"}
            </button>
          </div>

          {debugHintVisible && (
            <p className="mt-4 rounded-2xl border border-border bg-background/40 p-4 text-xs leading-5 text-muted">
              {lesson.debugExercise.hint}
            </p>
          )}
          {debugSolutionVisible && (
            <pre className="mt-4 overflow-x-auto rounded-2xl bg-[#0d0b12] p-5 font-mono text-xs leading-6 text-white/80">
              {lesson.debugExercise.solution}
            </pre>
          )}
        </section>
      )}

      {section === "quiz" && (
        <section className="glass-panel-strong rounded-3xl p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
              <Trophy aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Five-question quiz
              </h3>
              <p className="text-xs text-muted">
                Submit your answers to see the score.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            {lesson.quiz.map((question, questionIndex) => (
              <div
                key={question.question}
                className="rounded-2xl border border-border bg-background/40 p-4"
              >
                <p className="text-sm font-medium text-foreground">
                  {questionIndex + 1}. {question.question}
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {question.options.map((option, optionIndex) => {
                    const selected = quizAnswers[questionIndex] === optionIndex;
                    const correct =
                      quizSubmitted && question.answer === optionIndex;
                    const incorrect =
                      quizSubmitted &&
                      selected &&
                      question.answer !== optionIndex;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() =>
                          answerQuiz(questionIndex, optionIndex)
                        }
                        disabled={quizSubmitted}
                        className={`rounded-xl border px-3 py-3 text-left text-xs leading-5 transition-colors focus-ring ${
                          correct
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : incorrect
                              ? "border-red-500/30 bg-red-500/10 text-red-500"
                              : selected
                                ? "border-brand/40 bg-brand-soft text-brand"
                                : "border-border bg-card text-muted hover:border-brand/30"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {quizSubmitted && (
              <p className="text-sm font-semibold text-foreground">
                Score: {quizScore}/{lesson.quiz.length}
              </p>
            )}
            <button
              type="button"
              onClick={submitQuiz}
              disabled={
                quizSubmitted ||
                quizAnswers.some((answer) => answer === null)
              }
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-[#5b4cff] px-5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 focus-ring"
            >
              <Trophy aria-hidden="true" className="size-4" />
              Submit quiz
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
