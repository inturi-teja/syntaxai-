import type { Metadata } from "next";
import { Bug, Sparkles } from "lucide-react";
import { DebuggingWorkspace } from "@/components/DebuggingWorkspace";
import { DebuggingLabWorkspace } from "@/components/DebuggingLabWorkspace";

export const metadata: Metadata = {
  title: "Debugging — SyntaxAI",
  description:
    "Debug Python and C programs with corrected code, error explanations, and improvement suggestions.",
};

export default function DebuggingPage() {
  return (
    <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-16 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-24 size-72 rounded-full bg-brand/10 blur-[110px]"
      />

      <header className="relative mb-10 max-w-3xl">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft/70 px-3.5 py-2 text-xs font-medium text-brand">
          <Sparkles aria-hidden="true" className="size-3.5" />
          Smart debugging workspace
        </div>
        <h1 className="gradient-text text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
          Fix the bug. Learn the why.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          Paste broken code, describe the error, and receive a corrected
          solution with a beginner-friendly explanation.
        </p>
      </header>

      <div className="relative mb-5 flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand">
          <Bug aria-hidden="true" className="size-4" />
        </span>
        <p className="text-xs text-muted">
          Python and C debugging <span className="text-brand">•</span> Root
          cause, corrected code, and next steps
        </p>
      </div>

      <div className="space-y-5">
        <DebuggingLabWorkspace />
        <DebuggingWorkspace />
      </div>
    </div>
  );
}
