import type { Metadata } from "next";
import { BookOpen, Sparkles } from "lucide-react";
import { RevisionCentreWorkspace } from "@/components/RevisionCentreWorkspace";

export const metadata: Metadata = {
  title: "Revision Centre — SyntaxAI",
  description:
    "Review C and Python definitions, syntax summaries, FAQs, and practice tests.",
};

export default function RevisionPage() {
  return (
    <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-16 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] top-24 size-72 rounded-full bg-brand/10 blur-[110px]"
      />

      <header className="relative mb-10 max-w-3xl">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft/70 px-3.5 py-2 text-xs font-medium text-brand">
          <Sparkles aria-hidden="true" className="size-3.5" />
          Revision Centre
        </div>
        <h1 className="gradient-text text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
          Review what matters.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          Revisit important definitions, syntax summaries, frequently asked
          questions, and short practice tests for C and Python.
        </p>
      </header>

      <div className="relative mb-5 flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand">
          <BookOpen aria-hidden="true" className="size-4" />
        </span>
        <p className="text-xs text-muted">
          Local revision content
          <span className="text-brand"> • </span>
          no account required
        </p>
      </div>

      <RevisionCentreWorkspace />
    </div>
  );
}
