import { Clipboard, Eraser, FileCode2 } from "lucide-react";
import { tokenizeCodeLine } from "@/lib/syntax";

type CodeEditorProps = {
  code: string;
  language: "python" | "c";
  selectedLine: number | null;
  copied: boolean;
  copyError: string;
  onSelectLine: (lineNumber: number, line: string) => void;
  onCopy: () => void;
  onClear: () => void;
};

const syntaxClasses = {
  keyword: "text-[#b68cff]",
  string: "text-[#67d7b1]",
  comment: "text-white/35 italic",
  number: "text-[#ffca80]",
  function: "text-[#8aa6ff]",
};

export function CodeEditor({
  code,
  language,
  selectedLine,
  copied,
  copyError,
  onSelectLine,
  onCopy,
  onClear,
}: CodeEditorProps) {
  const lines = code.length > 0 ? code.split("\n") : [];

  return (
    <section className="glass-panel-strong overflow-hidden rounded-3xl">
      <div className="flex flex-col gap-3 border-b border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-brand-soft text-brand">
            <FileCode2 aria-hidden="true" className="size-4" />
          </span>
          <div>
            <p className="text-sm font-medium text-foreground">
              {language === "python" ? "main.py" : "main.c"}
            </p>
            <p className="text-[10px] uppercase tracking-[0.15em] text-muted">
              {language === "python" ? "Python 3" : "C"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCopy}
            disabled={lines.length === 0}
            className="inline-flex h-9 items-center gap-2 rounded-xl border border-border bg-card px-3 text-xs font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-brand/40 disabled:cursor-not-allowed disabled:opacity-40 focus-ring"
          >
            <Clipboard aria-hidden="true" className="size-3.5" />
            {copied ? "Copied" : "Copy"}
          </button>
          <button
            type="button"
            onClick={onClear}
            disabled={lines.length === 0}
            className="inline-flex h-9 items-center gap-2 rounded-xl border border-border bg-card px-3 text-xs font-medium text-muted transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40 focus-ring"
          >
            <Eraser aria-hidden="true" className="size-3.5" />
            Clear
          </button>
        </div>
      </div>

      {copyError && (
        <p role="alert" className="border-b border-red-500/20 bg-red-500/10 px-5 py-2 text-xs text-red-500">
          {copyError}
        </p>
      )}

      <div className="min-h-[30rem] bg-[#0d0b12] p-3 sm:p-5">
        {lines.length > 0 ? (
          <div className="font-mono text-xs leading-6 sm:text-[13px]">
            {lines.map((line, index) => {
              const lineNumber = index + 1;
              const selected = selectedLine === lineNumber;

              return (
                <button
                  key={`${lineNumber}-${line}`}
                  type="button"
                  onClick={() => onSelectLine(lineNumber, line)}
                  aria-label={`Explain line ${lineNumber}`}
                  className={`group grid w-full grid-cols-[2.25rem_1fr] gap-3 rounded-lg px-2 text-left transition-colors focus-ring ${
                    selected
                      ? "bg-brand/15"
                      : "hover:bg-white/[0.045]"
                  }`}
                >
                  <span
                    className={`select-none text-right ${
                      selected ? "text-brand-bright" : "text-white/25"
                    }`}
                  >
                    {String(lineNumber).padStart(2, "0")}
                  </span>
                  <code className="min-w-0 whitespace-pre text-white/80">
                    {tokenizeCodeLine(line).map((token, tokenIndex) => (
                      <span
                        key={`${tokenIndex}-${token.text}`}
                        className={
                          token.kind ? syntaxClasses[token.kind] : undefined
                        }
                      >
                        {token.text}
                      </span>
                    ))}
                    {line.length === 0 && "\u00a0"}
                  </code>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="grid min-h-[26rem] place-items-center text-center">
            <div>
              <span className="mx-auto grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-white/45">
                <FileCode2 aria-hidden="true" className="size-5" />
              </span>
              <p className="mt-4 text-sm font-medium text-white/70">
                Your generated code will appear here.
              </p>
              <p className="mt-1 text-xs text-white/35">
                Describe a program, choose a language, and generate.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
