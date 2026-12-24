import type { Metadata } from "next";
import { BarChart3, Sparkles } from "lucide-react";
import { ProgressDashboard } from "@/components/ProgressDashboard";

export const metadata: Metadata = {
  title: "Progress — SyntaxAI",
  description:
    "Track generated programs, solved problems, learning streaks, and language activity.",
};

export default function ProgressPage() {
  return (
    <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-16 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] top-24 size-72 rounded-full bg-brand/10 blur-[110px]"
      />

      <header className="relative mb-12 max-w-3xl">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft/70 px-3.5 py-2 text-xs font-medium text-brand">
          <Sparkles aria-hidden="true" className="size-3.5" />
          Learning progress
        </div>
        <h1 className="gradient-text text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
          See how far you&apos;ve come.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          Track generated programs, solved problems, learning streaks, and
          language activity in one clear dashboard.
        </p>
      </header>

      <div className="relative mb-5 flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand">
          <BarChart3 aria-hidden="true" className="size-4" />
        </span>
        <p className="text-xs text-muted">
          Progress is stored only in this browser
          <span className="text-brand"> • </span>
          no account or API is required
        </p>
      </div>

      <ProgressDashboard />
    </div>
  );
}
