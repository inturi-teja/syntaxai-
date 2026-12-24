"use client";

import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Flame,
  Sparkles,
  Target,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  emptyLearningProgress,
  loadLearningProgress,
  type LearningProgressSnapshot,
} from "@/lib/learning-progress";

const lessonCount = 30;

function progressPercent(completed: number) {
  return Math.round((completed / lessonCount) * 100);
}

export function DashboardWorkspace() {
  const [progress, setProgress] =
    useState<LearningProgressSnapshot>(emptyLearningProgress);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setProgress(loadLearningProgress());
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const cCompleted = progress.completedLessons.c.length;
  const pythonCompleted = progress.completedLessons.python.length;
  const totalCompleted = cCompleted + pythonCompleted;

  const languageCards = [
    {
      language: "C",
      key: "c" as const,
      completed: cCompleted,
      currentDay: progress.currentDay.c,
      accent: "from-[#8b5cf6] to-[#5b4cff]",
    },
    {
      language: "Python",
      key: "python" as const,
      completed: pythonCompleted,
      currentDay: progress.currentDay.python,
      accent: "from-[#a78bfa] to-[#7c3cff]",
    },
  ];

  return (
    <div className="space-y-5">
      <section className="glass-panel-strong relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-20 size-64 rounded-full bg-brand/15 blur-[90px]"
        />
        <div className="relative">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft/70 px-3.5 py-2 text-xs font-medium text-brand">
            <Sparkles aria-hidden="true" className="size-3.5" />
            Welcome back
          </div>
          <h2 className="text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
            Keep your learning momentum.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
            Continue your 30-day C or Python path, practise with local examples,
            and keep every achievement in this browser.
          </p>
          <Link
            href="/academy"
            className="group mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-brand to-[#5b4cff] px-6 text-sm font-semibold text-white shadow-[0_16px_45px_rgba(124,60,255,0.28)] transition-all hover:-translate-y-0.5 hover:scale-[1.02] focus-ring"
          >
            Continue learning
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Completed lessons",
            value: totalCompleted,
            icon: CheckCircle2,
          },
          {
            label: "Learning streak",
            value: `${progress.streak} days`,
            icon: Flame,
          },
          {
            label: "Quiz attempts",
            value: progress.quizScores.length,
            icon: Target,
          },
          {
            label: "Practice entries",
            value: progress.practiceHistory.length,
            icon: BookOpen,
          },
        ].map((stat) => (
          <article
            key={stat.label}
            className="hover-lift glass-panel rounded-3xl p-5"
          >
            <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
              <stat.icon aria-hidden="true" className="size-4" />
            </span>
            <p className="mt-5 text-2xl font-semibold tracking-[-0.04em] text-foreground">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-muted">{stat.label}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        {languageCards.map((card) => {
          const percent = progressPercent(card.completed);
          return (
            <article
              key={card.key}
              className="glass-panel-strong rounded-3xl p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                    {card.language} path
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-foreground">
                    Day {card.currentDay} of {lessonCount}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-muted">
                    {card.completed === 0
                      ? "Start your first lesson."
                      : `${card.completed} lesson${card.completed === 1 ? "" : "s"} completed.`}
                  </p>
                </div>
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <CalendarDays aria-hidden="true" className="size-5" />
                </span>
              </div>

              <div className="mt-7">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="text-muted">Course progress</span>
                  <span className="font-medium text-foreground">
                    {percent}%
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-background">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${card.accent}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>

              <Link
                href="/academy"
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-brand transition-colors hover:text-brand-bright focus-ring"
              >
                Practice {card.language}
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </article>
          );
        })}
      </section>

      <section className="glass-panel rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Today&apos;s learning plan
            </h3>
            <p className="mt-1 text-xs leading-5 text-muted">
              Complete one lesson, attempt the quiz, and practise a related
              example to build a consistent streak.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-3 py-2 text-[11px] font-medium text-brand">
            <span className="size-1.5 rounded-full bg-brand" />
            Local progress
          </span>
        </div>
      </section>
    </div>
  );
}
