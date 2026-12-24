import { Braces, RotateCcw } from "lucide-react";

type DebugCodeEditorProps = {
  code: string;
  language: "python" | "c";
  onChange: (code: string) => void;
  onReset: () => void;
};

export function DebugCodeEditor({
  code,
  language,
  onChange,
  onReset,
}: DebugCodeEditorProps) {
  const lineCount = code.split("\n").length;

  return (
    <section className="glass-panel-strong overflow-hidden rounded-3xl">
      <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-brand-soft text-brand">
            <Braces aria-hidden="true" className="size-4" />
          </span>
          <div>
            <p className="text-sm font-medium text-foreground">Broken code</p>
            <p className="text-[10px] uppercase tracking-[0.15em] text-muted">
              {language === "python" ? "Python 3" : "C"}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex h-9 items-center gap-2 rounded-xl border border-border bg-card px-3 text-xs font-medium text-muted transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:text-foreground focus-ring"
        >
          <RotateCcw aria-hidden="true" className="size-3.5" />
          Reset
        </button>
      </div>

      <div className="grid min-h-[26rem] grid-cols-[3.25rem_1fr] bg-[#0d0b12]">
        <div
          aria-hidden="true"
          className="select-none border-r border-white/8 py-5 text-right font-mono text-xs leading-6 text-white/25"
        >
          {Array.from({ length: lineCount }, (_, index) => (
            <div key={index} className="pr-3">
              {String(index + 1).padStart(2, "0")}
            </div>
          ))}
        </div>
        <textarea
          value={code}
          onChange={(event) => onChange(event.target.value)}
          aria-label="Broken code editor"
          spellCheck={false}
          className="min-h-[26rem] resize-y bg-transparent px-4 py-5 font-mono text-xs leading-6 text-white/80 caret-brand-bright outline-none placeholder:text-white/25 sm:text-[13px]"
          placeholder="Paste the code that needs debugging..."
        />
      </div>
    </section>
  );
}
