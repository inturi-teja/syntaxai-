type LoadingStateProps = {
  label: string;
  compact?: boolean;
};

export function LoadingState({
  label,
  compact = false,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-center justify-center gap-3 text-muted ${
        compact ? "py-3" : "py-10"
      }`}
    >
      <span className="relative size-5">
        <span className="absolute inset-0 rounded-full border border-brand/20" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-brand" />
      </span>
      <span className="text-sm">{label}</span>
    </div>
  );
}
