import type { Metadata } from "next";
import { BookOpen, Sparkles } from "lucide-react";
import { LearningAcademy } from "@/components/LearningAcademy";

export const metadata: Metadata = {
  title: "Learning Academy — SyntaxAI",
  description:
    "Explore separate 30-day C and Python learning paths with local progress states.",
};

export default function AcademyPage() {
  return (
    <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-16 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-24 size-72 rounded-full bg-brand/10 blur-[110px]"
      />

      <header className="relative mb-10 max-w-3xl">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft/70 px-3.5 py-2 text-xs font-medium text-brand">
          <Sparkles aria-hidden="true" className="size-3.5" />
          Learning Academy
        </div>
        <h1 className="gradient-text text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
          Two paths. One clear journey.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          Switch between the 30-day C and Python roadmaps. Completed, current,
          and locked topics are calculated from your locally saved progress.
        </p>
      </header>

      <div className="relative mb-5 flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand">
          <BookOpen aria-hidden="true" className="size-4" />
        </span>
        <p className="text-xs text-muted">
          Structured local course content
          <span className="text-brand"> • </span>
          supplied outline preserved
        </p>
      </div>

      <LearningAcademy />
    </div>
  );
}
