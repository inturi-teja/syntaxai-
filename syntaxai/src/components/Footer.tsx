import { Heart } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-6 pb-8 pt-20">
      <div className="glass-panel flex flex-col items-center justify-between gap-5 rounded-2xl px-6 py-5 sm:flex-row">
        <BrandLogo />
        <p className="flex items-center gap-1.5 text-sm text-muted">
          Built for curious programmers with
          <Heart aria-hidden="true" className="size-3.5 fill-brand text-brand" />
        </p>
        <p className="text-xs text-muted">© 2026 SyntaxAI</p>
      </div>
    </footer>
  );
}
