import { Braces } from "lucide-react";
import Link from "next/link";

type BrandLogoProps = {
  compact?: boolean;
};

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="SyntaxAI home"
      className="group inline-flex items-center gap-2.5 rounded-xl focus-ring"
    >
      <span className="relative grid size-9 place-items-center overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-brand-bright via-brand to-[#4f46e5] text-white shadow-[0_10px_30px_rgba(124,60,255,0.34)] transition-transform duration-300 group-hover:scale-105">
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.55),transparent_36%)]" />
        <Braces aria-hidden="true" className="relative size-5" strokeWidth={2.4} />
      </span>
      {!compact && (
        <span className="text-[1.08rem] font-semibold tracking-[-0.03em] text-foreground">
          Syntax<span className="text-brand-bright">AI</span>
        </span>
      )}
    </Link>
  );
}
