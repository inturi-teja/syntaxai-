import type { LucideIcon } from "lucide-react";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  index: string;
};

export function FeatureCard({
  icon: Icon,
  title,
  description,
  index,
}: FeatureCardProps) {
  return (
    <article className="hover-lift glass-panel group relative overflow-hidden rounded-3xl p-6 sm:p-7">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-bright/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="mb-5 flex items-center justify-between">
        <span className="grid size-11 place-items-center rounded-2xl border border-brand/15 bg-brand-soft text-brand transition-transform duration-300 group-hover:scale-105">
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <span className="font-mono text-xs text-muted">{index}</span>
      </div>
      <h3 className="mb-2 text-lg font-semibold tracking-[-0.02em] text-foreground">
        {title}
      </h3>
      <p className="text-sm leading-6 text-muted">{description}</p>
    </article>
  );
}
