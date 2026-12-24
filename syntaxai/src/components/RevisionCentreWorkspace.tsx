"use client";

import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  FileText,
  Trophy,
} from "lucide-react";
import { useState } from "react";
import type { LearningLanguage } from "@/data/learning-paths";
import { getRevisionTopics } from "@/data/revision-content";
import { recordPractice } from "@/lib/learning-progress";

export function RevisionCentreWorkspace() {
  const [language, setLanguage] = useState<LearningLanguage>("c");
  const [topicIndex, setTopicIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [answers, setAnswers] = useState<Array<number | null>>([null, null, null]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const topics = getRevisionTopics(language);
  const topic = topics[topicIndex] ?? topics[0];

  function selectLanguage(nextLanguage: LearningLanguage) {
    setLanguage(nextLanguage);
    setTopicIndex(0);
    setOpenFaq(0);
    resetTest();
  }

  function selectTopic(index: number) {
    setTopicIndex(index);
    setOpenFaq(0);
    resetTest();
  }

  function resetTest() {
    setAnswers([null, null, null]);
    setSubmitted(false);
    setScore(0);
  }

  function answerQuestion(questionIndex: number, optionIndex: number) {
    setAnswers((current) =>
      current.map((answer, index) =>
        index === questionIndex ? optionIndex : answer,
      ),
    );
  }

  function submitTest() {
    const nextScore = topic.testQuestions.reduce(
      (total, question, index) =>
        total + (answers[index] === question.answer ? 1 : 0),
      0,
    );
    setScore(nextScore);
    setSubmitted(true);
    recordPractice(language, topic.title, "completed");
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[0.78fr_1fr]">
      <aside className="space-y-5">
        <section className="glass-panel-strong rounded-3xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                Revision Centre
              </p>
              <h2 className="mt-2 text-xl font-semibold text-foreground">
                Topic-wise review
              </h2>
            </div>
            <BookOpen aria-hidden="true" className="size-5 text-brand" />
          </div>

          <div className="mt-5 inline-flex rounded-xl border border-border bg-background p-1">
            {(["c", "python"] as const).map((option) => (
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
                {option === "c" ? "C" : "Python"}
              </button>
            ))}
          </div>

          <div className="mt-5 space-y-2">
            {topics.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTopic(index)}
                className={`w-full rounded-xl px-3 py-3 text-left text-xs font-medium transition-colors focus-ring ${
                  topicIndex === index
                    ? "bg-brand-soft text-brand"
                    : "text-muted hover:bg-background/60 hover:text-foreground"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
        </section>
      </aside>

      <div className="space-y-5">
        <section className="glass-panel-strong rounded-3xl p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
              <FileText aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                {language === "c" ? "C" : "Python"} revision
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-foreground">
                {topic.title}
              </h2>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {topic.definitions.map((definition) => (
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

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Syntax summary
            </p>
            <pre className="mt-3 overflow-x-auto rounded-2xl bg-[#0d0b12] p-4 font-mono text-xs leading-6 text-white/80">
              {topic.syntax}
            </pre>
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
              <CircleHelp aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Frequently asked questions
              </h3>
              <p className="text-xs text-muted">
                Expand each answer for a quick review
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-2">
            {topic.faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-border bg-background/40"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq((current) => (current === index ? null : index))
                  }
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-medium text-foreground focus-ring"
                >
                  {faq.question}
                  <ChevronDown
                    aria-hidden="true"
                    className={`size-4 shrink-0 text-brand transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <p className="px-4 pb-4 text-xs leading-5 text-muted">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="glass-panel-strong rounded-3xl p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
              <Trophy aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Practice test
              </h3>
              <p className="text-xs text-muted">
                Submit to see the score
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {topic.testQuestions.map((question, questionIndex) => (
              <div
                key={question.question}
                className="rounded-2xl border border-border bg-background/40 p-4"
              >
                <p className="text-xs font-medium text-foreground">
                  {questionIndex + 1}. {question.question}
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {question.options.map((option, optionIndex) => {
                    const selected =
                      answers[questionIndex] === optionIndex;
                    const correct =
                      submitted && question.answer === optionIndex;
                    const incorrect =
                      submitted &&
                      selected &&
                      question.answer !== optionIndex;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() =>
                          answerQuestion(questionIndex, optionIndex)
                        }
                        disabled={submitted}
                        className={`rounded-xl border px-3 py-3 text-left text-xs leading-5 focus-ring ${
                          correct
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : incorrect
                              ? "border-red-500/30 bg-red-500/10 text-red-500"
                              : selected
                                ? "border-brand/40 bg-brand-soft text-brand"
                                : "border-border bg-card text-muted"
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

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {submitted && (
              <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <CheckCircle2
                  aria-hidden="true"
                  className="size-4 text-emerald-500"
                />
                Score: {score}/{topic.testQuestions.length}
              </p>
            )}
            <button
              type="button"
              onClick={submitTest}
              disabled={
                submitted || answers.some((answer) => answer === null)
              }
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-[#5b4cff] px-5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 focus-ring"
            >
              <Trophy aria-hidden="true" className="size-4" />
              Submit practice test
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
