"use client";

import {
  CheckCircle2,
  ChevronRight,
  LockKeyhole,
  PlayCircle,
  Route,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  getLearningPath,
  type LearningLanguage,
  type LearningTopic,
} from "@/data/learning-paths";
import {
  emptyLearningProgress,
  loadLearningProgress,
  type LearningProgressSnapshot,
} from "@/lib/learning-progress";

type LessonStatus = "completed" | "unlocked" | "locked";

function getStatus(
  topic: LearningTopic,
  progress: LearningProgressSnapshot,
  language: LearningLanguage,
): LessonStatus {
  if (progress.completedLessons[language].includes(topic.day)) {
    return "completed";
  }

  return topic.day <= progress.currentDay[language]
    ? "unlocked"
    : "locked";
}

export function LearningAcademy() {
  const [language, setLanguage] = useState<LearningLanguage>("c");
  const [progress, setProgress] =
    useState<LearningProgressSnapshot>(emptyLearningProgress);
  const [selectedDay, setSelectedDay] = useState(1);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const saved = loadLearningProgress();
      setProgress(saved);
      setSelectedDay(saved.currentDay.c);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const path = getLearningPath(language);
  const selectedTopic =
    path.topics.find((topic) => topic.day === selectedDay) ?? path.topics[0];
  const selectedStatus = getStatus(selectedTopic, progress, language);
  const completedCount = progress.completedLessons[language].length;

  function selectLanguage(nextLanguage: LearningLanguage) {
    setLanguage(nextLanguage);
    setSelectedDay(progress.currentDay[nextLanguage]);
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <section className="glass-panel-strong rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              30-day learning path
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground">
              {path.label} course roadmap
            </h2>
          </div>

          <div className="inline-flex rounded-xl border border-border bg-background p-1">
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
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {path.topics.map((topic) => {
            const status = getStatus(topic, progress, language);
            const selected = topic.day === selectedDay;

            return (
              <button
                key={topic.day}
                type="button"
                onClick={() => setSelectedDay(topic.day)}
                aria-pressed={selected}
                className={`group rounded-2xl border p-4 text-left transition-all focus-ring ${
                  selected
                    ? "border-brand/50 bg-brand-soft"
                    : "border-border bg-background/40 hover:-translate-y-0.5 hover:border-brand/30 hover:bg-card"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-xl ${
                      status === "completed"
                        ? "bg-emerald-500/10 text-emerald-500"
                        : status === "unlocked"
                          ? "bg-brand-soft text-brand"
                          : "bg-background text-muted"
                    }`}
                  >
                    {status === "completed" ? (
                      <CheckCircle2 aria-hidden="true" className="size-4" />
                    ) : status === "locked" ? (
                      <LockKeyhole aria-hidden="true" className="size-4" />
                    ) : (
                      <PlayCircle aria-hidden="true" className="size-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                        Day {topic.day}
                      </span>
                      <span
                        className={`text-[10px] font-medium ${
                          status === "completed"
                            ? "text-emerald-500"
                            : status === "locked"
                              ? "text-muted"
                              : "text-brand"
                        }`}
                      >
                        {status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium leading-5 text-foreground">
                      {topic.title}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <aside className="space-y-5">
        <section className="glass-panel-strong rounded-3xl p-5">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-brand-soft text-brand">
              <Route aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Selected topic
              </h2>
              <p className="text-xs text-muted">
                Day {selectedTopic.day} • {path.label}
              </p>
            </div>
          </div>

          <p className="text-lg font-semibold text-foreground">
            {selectedTopic.title}
          </p>
          <p className="mt-3 text-xs leading-5 text-muted">
            This topic is part of the supplied 30-day course outline. The
            roadmap is structured locally so it can later be linked to lesson
            content and supplied college notes.
          </p>

          <div className="mt-5 flex items-center justify-between rounded-2xl border border-border bg-background/40 p-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.14em] text-muted">
                Status
              </p>
              <p className="mt-1 text-sm font-medium capitalize text-foreground">
                {selectedStatus}
              </p>
            </div>
            <ChevronRight aria-hidden="true" className="size-4 text-brand" />
          </div>

          {selectedStatus !== "locked" && (
            <Link
              href={`/academy/${language}/${selectedTopic.day}`}
              className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-[#5b4cff] px-5 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(124,60,255,0.24)] transition-all hover:-translate-y-0.5 focus-ring"
            >
              Open lesson
              <ChevronRight aria-hidden="true" className="size-4" />
            </Link>
          )}
        </section>

        <section className="glass-panel rounded-3xl p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            Course progress
          </p>
          <p className="mt-3 text-3xl font-semibold text-foreground">
            {completedCount}/{path.topics.length}
          </p>
          <p className="mt-1 text-xs text-muted">lessons completed</p>
          <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-background">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand to-brand-bright"
              style={{
                width: `${Math.round(
                  (completedCount / path.topics.length) * 100,
                )}%`,
              }}
            />
          </div>
        </section>
      </aside>
    </div>
  );
}
