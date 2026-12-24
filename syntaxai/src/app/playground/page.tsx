import type { Metadata } from "next";
import { Code2, Sparkles } from "lucide-react";
import { PlaygroundWorkspace } from "@/components/PlaygroundWorkspace";

export const metadata: Metadata = {
  title: "Playground — SyntaxAI",
  description:
    "Generate, inspect, and understand Python or C programs in the SyntaxAI playground.",
};

export default function PlaygroundPage() {
  return (
    <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-16 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-20 size-72 -translate-x-1/2 rounded-full bg-brand/10 blur-[110px]"
      />

      <header className="relative mb-10 max-w-3xl">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft/70 px-3.5 py-2 text-xs font-medium text-brand">
          <Sparkles aria-hidden="true" className="size-3.5" />
          Local rule-based workspace
        </div>
        <h1 className="gradient-text text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
          Build it. Understand it.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          Describe a program, generate clean source code, and click any line to
          understand how it works.
        </p>
      </header>

      <div className="relative mb-5 flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand">
          <Code2 aria-hidden="true" className="size-4" />
        </span>
        <p className="text-xs text-muted">
          Python and C workspace <span className="text-brand">•</span> Click
          individual lines for explanations
        </p>
      </div>

      <PlaygroundWorkspace />
    </div>
  );
}
