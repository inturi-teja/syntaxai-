"use client";

import {
  Activity,
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Flame,
  Target,
  Trophy,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  emptyProgress,
  loadProgress,
  type ProgressSnapshot,
} from "@/lib/activity";
import {
  emptyLearningProgress,
  hasStoredLearningProgress,
  loadLearningProgress,
  type LearningProgressSnapshot,
} from "@/lib/learning-progress";

type ProgressSource = "empty" | "saved";

function formatDate(dateKey: string) {
  return new Intl.DateTimeFormat("en", {
    weekday: "short",
  }).format(new Date(`${dateKey}T00:00:00Z`));
}

function getAverageQuiz(snapshot: LearningProgressSnapshot) {
  if (snapshot.quizScores.length === 0) return 0;
  const total = snapshot.quizScores.reduce(
    (sum, item) => sum + item.score / item.total,
    0,
  );
  return Math.round((total / snapshot.quizScores.length) * 100);
}

export function ProgressDashboard() {
  const [activity, setActivity] =
    useState<ProgressSnapshot>(emptyProgress);
  const [learning, setLearning] =
    useState<LearningProgressSnapshot>(emptyLearningProgress);
  const [source, setSource] = useState<ProgressSource>("empty");

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const savedActivity = loadProgress();
      const savedLearning = loadLearningProgress();
      setActivity(savedActivity ?? emptyProgress);
      setLearning(savedLearning);
      setSource(
        savedActivity || hasStoredLearningProgress() ? "saved" : "empty",
      );
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const completedLessons =
    learning.completedLessons.c.length +
    learning.completedLessons.python.length;
  const averageQuiz = getAverageQuiz(learning);
  const maxActivity = Math.max(
    ...activity.activity.map((item) => item.count),
    1,
  );
  const practiceHistory = learning.practiceHistory.slice(-5).reverse();

  const summaryCards = [
    {
      label: "Completed lessons",
      value: completedLessons,
      icon: CheckCircle2,
    },
    {
      label: "Learning streak",
      value: `${learning.streak} days`,
      icon: Flame,
    },
    {
      label: "Quiz attempts",
      value: learning.quizScores.length,
      icon: Trophy,
    },
    {
      label: "Practice entries",
      value: learning.practiceHistory.length,
      icon: Target,
    },
  ];

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            My progress
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-foreground">
            Your complete learning history
          </h2>
        </div>
        <span
          className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-2 text-[11px] font-medium ${
            source === "saved"
              ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              : "border-brand/20 bg-brand-soft text-brand"
          }`}
        >
          <span
            className={`size-1.5 rounded-full ${
              source === "saved" ? "bg-emerald-500" : "bg-brand"
            }`}
          />
          {source === "saved" ? "Stored locally" : "No local activity yet"}
        </span>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card) => (
          <article
            key={card.label}
            className="hover-lift glass-panel rounded-3xl p-5"
          >
            <span className="grid size-11 place-items-center rounded-2xl bg-brand-soft text-brand">
              <card.icon aria-hidden="true" className="size-5" />
            </span>
            <p className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-foreground">
              {card.value}
            </p>
            <p className="mt-1 text-xs text-muted">{card.label}</p>
          </article>
        ))}
      </section>

      <section className="mt-5 grid gap-5 lg:grid-cols-2">
        {(["c", "python"] as const).map((language) => {
          const completed = learning.completedLessons[language].length;
          const percent = Math.round((completed / 30) * 100);
          return (
            <article
              key={language}
              className="glass-panel-strong rounded-3xl p-6"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                    {language === "c" ? "C" : "Python"} course
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-foreground">
                    Day {learning.currentDay[language]} of 30
                  </h3>
                  <p className="mt-2 text-xs text-muted">
                    {completed} completed lesson{completed === 1 ? "" : "s"}
                  </p>
                </div>
                <span className="grid size-11 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <BookOpen aria-hidden="true" className="size-5" />
                </span>
              </div>
              <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-background">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand to-brand-bright"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <p className="mt-2 text-right text-xs text-muted">{percent}%</p>
            </article>
          );
        })}
      </section>

      <section className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.72fr]">
        <article className="glass-panel-strong rounded-3xl p-5 sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Learning activity
              </h3>
              <p className="mt-1 text-xs text-muted">
                Playground and debugging activity
              </p>
            </div>
            <span className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand">
              <BarChart3 aria-hidden="true" className="size-4" />
            </span>
          </div>

          {activity.activity.length > 0 ? (
            <div className="flex h-52 items-end gap-2 sm:gap-3">
              {activity.activity.map((item) => {
                const height = Math.max(
                  10,
                  Math.round((item.count / maxActivity) * 100),
                );
                return (
                  <div
                    key={item.date}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <span className="text-[10px] text-muted">
                      {item.count}
                    </span>
                    <div
                      title={`${item.count} activities`}
                      className="w-full max-w-10 rounded-t-xl bg-gradient-to-t from-brand to-brand-bright"
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-[10px] text-muted">
                      {formatDate(item.date)}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid h-52 place-items-center rounded-2xl border border-dashed border-border bg-background/40 text-center">
              <div>
                <Activity
                  aria-hidden="true"
                  className="mx-auto size-5 text-muted"
                />
                <p className="mt-3 text-xs text-muted">
                  Start a playground or debugging session.
                </p>
              </div>
            </div>
          )}
        </article>

        <article className="glass-panel-strong rounded-3xl p-5 sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Quiz performance
              </h3>
              <p className="mt-1 text-xs text-muted">
                Average score across saved quizzes
              </p>
            </div>
            <span className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand">
              <Trophy aria-hidden="true" className="size-4" />
            </span>
          </div>
          <div className="grid place-items-center">
            <div className="grid size-40 place-items-center rounded-full bg-gradient-to-br from-brand to-[#5b4cff] p-2">
              <div className="grid size-full place-items-center rounded-full bg-card-strong text-center">
                <div>
                  <p className="text-3xl font-semibold text-foreground">
                    {averageQuiz}%
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-muted">
                    average
                  </p>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-6 text-center text-xs text-muted">
            {learning.quizScores.length} saved quiz
            {learning.quizScores.length === 1 ? "" : "zes"}
          </p>
        </article>
      </section>

      <section className="mt-5 grid gap-5 lg:grid-cols-2">
        <article className="glass-panel rounded-3xl p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
              <CalendarDays aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Latest practice
              </h3>
              <p className="text-xs text-muted">
                Recent coding and revision entries
              </p>
            </div>
          </div>
          {practiceHistory.length > 0 ? (
            <div className="space-y-2">
              {practiceHistory.map((item, index) => (
                <div
                  key={`${item.date}-${item.topic}-${index}`}
                  className="flex items-center justify-between rounded-2xl border border-border bg-background/40 px-4 py-3"
                >
                  <div>
                    <p className="text-xs font-medium text-foreground">
                      {item.topic}
                    </p>
                    <p className="mt-1 text-[10px] text-muted">
                      {item.language === "c" ? "C" : "Python"} • {item.date}
                    </p>
                  </div>
                  <span className="text-[10px] font-medium capitalize text-brand">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs leading-5 text-muted">
              No practice history yet. Complete a challenge or revision test.
            </p>
          )}
        </article>

        <article className="glass-panel rounded-3xl p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
              <Target aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Saved quiz scores
              </h3>
              <p className="text-xs text-muted">
                Latest lesson and revision results
              </p>
            </div>
          </div>
          {learning.quizScores.length > 0 ? (
            <div className="space-y-2">
              {learning.quizScores
                .slice(-5)
                .reverse()
                .map((item, index) => (
                  <div
                    key={`${item.lessonId}-${item.date}-${index}`}
                    className="flex items-center justify-between rounded-2xl border border-border bg-background/40 px-4 py-3"
                  >
                    <div>
                      <p className="text-xs font-medium text-foreground">
                        {item.language === "c" ? "C" : "Python"} • Day{" "}
                        {item.day}
                      </p>
                      <p className="mt-1 text-[10px] text-muted">
                        {item.date}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-brand">
                      {item.score}/{item.total}
                    </span>
                  </div>
                ))}
            </div>
          ) : (
            <p className="text-xs leading-5 text-muted">
              Complete a daily lesson quiz to save a score.
            </p>
          )}
        </article>
      </section>
    </div>
  );
}
