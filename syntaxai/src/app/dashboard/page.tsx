import type { Metadata } from "next";
import { LayoutDashboard, Sparkles } from "lucide-react";
import { DashboardWorkspace } from "@/components/DashboardWorkspace";

export const metadata: Metadata = {
  title: "Dashboard — SyntaxAI",
  description:
    "View C and Python learning progress, current days, streaks, and study activity.",
};

export default function DashboardPage() {
  return (
    <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-16 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] top-24 size-72 rounded-full bg-brand/10 blur-[110px]"
      />

      <header className="relative mb-10 max-w-3xl">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft/70 px-3.5 py-2 text-xs font-medium text-brand">
          <Sparkles aria-hidden="true" className="size-3.5" />
          Learning dashboard
        </div>
        <h1 className="gradient-text text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
          Your learning overview
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          See both learning paths, your current day, completed lessons, and
          local practice activity.
        </p>
      </header>

      <div className="relative mb-5 flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand">
          <LayoutDashboard aria-hidden="true" className="size-4" />
        </span>
        <p className="text-xs text-muted">
          Progress is stored locally
          <span className="text-brand"> • </span>
          no account required
        </p>
      </div>

      <DashboardWorkspace />
    </div>
  );
}
