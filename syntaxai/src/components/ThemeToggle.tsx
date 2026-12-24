"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const THEME_KEY = "syntaxai-theme";

function resolveTheme(): Theme {
  const savedTheme = window.localStorage.getItem(THEME_KEY);

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      try {
        const resolvedTheme = resolveTheme();
        applyTheme(resolvedTheme);
        setTheme(resolvedTheme);
      } catch (error) {
        console.warn("SyntaxAI could not restore the saved theme.", error);
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);
    setTheme(nextTheme);

    try {
      window.localStorage.setItem(THEME_KEY, nextTheme);
    } catch (error) {
      console.warn("SyntaxAI could not save the theme preference.", error);
    }
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className="group relative grid size-10 place-items-center overflow-hidden rounded-full border border-border bg-card text-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-card-strong focus-ring"
    >
      <span className="absolute inset-0 bg-gradient-to-br from-brand/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {isDark ? (
        <Sun aria-hidden="true" className="relative size-4.5" />
      ) : (
        <Moon aria-hidden="true" className="relative size-4.5" />
      )}
    </button>
  );
}
