import {
  ArrowRight,
  BrainCircuit,
  Bug,
  CheckCircle2,
  Code2,
  Play,
  Route,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { FeatureCard } from "@/components/FeatureCard";

const featureCards = [
  {
    icon: Code2,
    title: "Rule-Based Code Generator",
    description:
      "Use local keyword rules and templates to create complete Python or C programs.",
  },
  {
    icon: BrainCircuit,
    title: "Interactive Code Explanation",
    description:
      "Select any line to understand what it does, why it matters, and how it fits the whole program.",
  },
  {
    icon: Bug,
    title: "Rule-Based Debugging",
    description:
      "Use simple syntax rules to find common beginner errors and receive focused guidance.",
  },
  {
    icon: TrendingUp,
    title: "Learning Progress",
    description:
      "Track completed lessons, quiz scores, streaks, and language activity in one dashboard.",
  },
];

const codeLines = [
  { number: "01", code: "def is_prime(number):", tone: "text-[#b68cff]" },
  { number: "02", code: "    if number < 2:", tone: "text-[#8aa6ff]" },
  { number: "03", code: "        return False", tone: "text-[#67d7b1]" },
  { number: "04", code: "    for divisor in range(2, number):", tone: "text-[#8aa6ff]" },
  { number: "05", code: "        if number % divisor == 0:", tone: "text-[#8aa6ff]" },
  { number: "06", code: "            return False", tone: "text-[#67d7b1]" },
  { number: "07", code: "    return True", tone: "text-[#67d7b1]" },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(var(--syntax-grid) 1px, transparent 1px), linear-gradient(90deg, var(--syntax-grid) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.75), transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-28 size-64 rounded-full bg-brand/15 blur-[90px] animate-[ambient-float_8s_ease-in-out_infinite]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[5%] top-72 size-72 rounded-full bg-[#4f46e5]/10 blur-[110px] animate-[ambient-float_10s_ease-in-out_infinite_reverse]"
      />

      <section className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:pb-28 lg:pt-28">
        <div className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft/70 px-3.5 py-2 text-xs font-medium text-brand backdrop-blur-xl">
            <Sparkles aria-hidden="true" className="size-3.5" />
            Your personal local coding mentor
          </div>

          <h1 className="gradient-text max-w-3xl text-balance text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-[4.4rem]">
            Learn C and Python Step by Step
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            A local-first coding mentor with structured lessons, examples,
            debugging practice, and progress tracking.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/academy"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-[#5b4cff] px-6 text-sm font-semibold text-white shadow-[0_16px_45px_rgba(124,60,255,0.34)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_20px_55px_rgba(124,60,255,0.42)] focus-ring"
            >
              Start Learning
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/playground"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-card-strong focus-ring"
            >
              <Play aria-hidden="true" className="size-4 fill-brand text-brand" />
              Explore Playground
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted">
            {["Python & C", "Line-by-line learning", "Rule-based debugging"].map(
              (item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2
                    aria-hidden="true"
                    className="size-3.5 text-brand-bright"
                  />
                  {item}
                </span>
              ),
            )}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-brand/20 via-transparent to-[#4f46e5]/15 blur-3xl" />
          <div className="glass-panel-strong relative overflow-hidden rounded-[2rem] p-2">
            <div className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-brand-bright to-transparent" />
            <div className="rounded-[1.55rem] border border-border bg-[#0d0b12]/95 p-4 sm:p-5">
              <div className="mb-5 flex items-center justify-between border-b border-white/8 pb-4">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-[#ff6b6b]" />
                  <span className="size-2.5 rounded-full bg-[#ffd166]" />
                  <span className="size-2.5 rounded-full bg-[#5bd6a5]" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-white/55">
                  <span className="size-1.5 rounded-full bg-[#67d7b1] animate-[pulse-soft_2s_ease-in-out_infinite]" />
                  LOCAL READY
                </span>
              </div>

              <div className="mb-4 flex items-center gap-2 text-xs text-white/45">
                <Code2 aria-hidden="true" className="size-4 text-[#a78bfa]" />
                <span>prime_checker.py</span>
              </div>

              <div className="space-y-1.5 font-mono text-[11px] leading-5 sm:text-xs">
                {codeLines.map((line) => (
                  <div
                    key={line.number}
                    className="grid grid-cols-[2rem_1fr] gap-3 rounded-lg px-2 py-1 transition-colors hover:bg-white/[0.035]"
                  >
                    <span className="select-none text-white/20">{line.number}</span>
                    <code className={line.tone}>{line.code}</code>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/8 bg-white/[0.035] p-3">
                  <span className="mb-1 block text-[10px] uppercase tracking-[0.16em] text-white/35">
                    Status
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#67d7b1]">
                    <Zap aria-hidden="true" className="size-3.5" />
                    Generated
                  </span>
                </div>
                <div className="rounded-xl border border-white/8 bg-white/[0.035] p-3">
                  <span className="mb-1 block text-[10px] uppercase tracking-[0.16em] text-white/35">
                    Language
                  </span>
                  <span className="text-xs text-white/75">Python 3</span>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-border bg-card-strong px-4 py-3 shadow-2xl backdrop-blur-xl sm:flex">
            <span className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand">
              <Target aria-hidden="true" className="size-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-foreground">Learn by doing</p>
              <p className="text-[10px] text-muted">Every line has a purpose</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand">
              One focused workspace
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
              Everything you need to grow
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted">
            From your first idea to a fully understood solution, SyntaxAI keeps
            every step clear and approachable.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {featureCards.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              {...feature}
              index={`0${index + 1}`}
            />
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24">
        <div className="glass-panel-strong relative overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:px-10 sm:py-14">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(circle at 50% 120%, rgba(124,60,255,0.24), transparent 48%)",
            }}
          />
          <div className="relative">
            <span className="mx-auto mb-5 grid size-12 place-items-center rounded-2xl border border-brand/20 bg-brand-soft text-brand">
              <Route aria-hidden="true" className="size-5" />
            </span>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
              Your next breakthrough starts with one question.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted">
              Open the playground, describe what you want to build, and learn
              the reasoning behind every line of code.
            </p>
            <Link
              href="/playground"
              className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] focus-ring"
            >
              Open the Playground
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
