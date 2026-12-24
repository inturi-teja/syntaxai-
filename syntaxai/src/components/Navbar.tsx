"use client";

import {
  Bug,
  BookOpen,
  BarChart3,
  Code2,
  Home,
  LayoutDashboard,
  Menu,
  RefreshCcw,
  Target,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggle } from "@/components/ThemeToggle";

const navigation = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/academy", label: "Academy", icon: BookOpen },
  { href: "/challenge", label: "Challenge", icon: Target },
  { href: "/revision", label: "Revision", icon: RefreshCcw },
  { href: "/playground", label: "Playground", icon: Code2 },
  { href: "/debugging", label: "Debugging", icon: Bug },
  { href: "/progress", label: "Progress", icon: BarChart3 },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  function isActive(href: string) {
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  }

  return (
    <>
      <aside className="glass-panel-strong fixed inset-y-0 left-0 z-40 hidden w-[17.5rem] flex-col overflow-y-auto border-y-0 border-l-0 px-4 py-5 md:flex">
        <div className="px-2">
          <BrandLogo />
        </div>

        <div className="mt-8 px-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
            Learning workspace
          </p>
        </div>

        <nav aria-label="Primary navigation" className="mt-3 space-y-1">
          {navigation.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all focus-ring ${
                  active
                    ? "bg-brand-soft text-brand shadow-sm"
                    : "text-muted hover:bg-brand-soft/60 hover:text-foreground"
                }`}
              >
                <Icon aria-hidden="true" className="size-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl border border-border bg-background/50 p-4">
          <p className="text-xs font-semibold text-foreground">
            Local-first learning
          </p>
          <p className="mt-1 text-[11px] leading-5 text-muted">
            No account or API key required. Your progress stays in this browser.
          </p>
          <div className="mt-4">
            <ThemeToggle />
          </div>
        </div>
      </aside>

      <header className="sticky top-0 z-50 flex h-[4.5rem] items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur-xl md:hidden">
        <BrandLogo />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
            className="grid size-10 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-card-strong focus-ring"
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="glass-panel-strong absolute inset-x-4 top-[5.25rem] max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl p-2"
          >
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors focus-ring ${
                    isActive(item.href)
                      ? "bg-brand-soft text-brand"
                      : "text-muted hover:bg-brand-soft/60 hover:text-foreground"
                  }`}
                >
                  <Icon aria-hidden="true" className="size-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>
    </>
  );
}
