export type SyntaxKind =
  | "keyword"
  | "string"
  | "comment"
  | "number"
  | "function";

export type SyntaxToken = {
  text: string;
  kind?: SyntaxKind;
};

const TOKEN_PATTERN =
  /(#[^\n]*|\/\/.*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:def|return|if|else|elif|for|while|in|range|import|from|as|class|try|except|with|and|or|not|True|False|None|int|float|char|void|include|stdio|printf|scanf|main|auto|break|case|const|continue|default|do|enum|extern|goto|long|register|short|signed|sizeof|static|struct|switch|typedef|union|unsigned|volatile)\b|\b\d+(?:\.\d+)?\b|[A-Za-z_][A-Za-z0-9_]*)/g;

export function tokenizeCodeLine(line: string): SyntaxToken[] {
  const tokens: SyntaxToken[] = [];
  let cursor = 0;

  for (const match of line.matchAll(TOKEN_PATTERN)) {
    const index = match.index ?? 0;

    if (index > cursor) {
      tokens.push({ text: line.slice(cursor, index) });
    }

    const text = match[0];
    let kind: SyntaxKind | undefined;

    if (text.startsWith("#") || text.startsWith("//")) {
      kind = "comment";
    } else if (text.startsWith('"') || text.startsWith("'")) {
      kind = "string";
    } else if (/^\d/.test(text)) {
      kind = "number";
    } else {
      kind = "keyword";
    }

    tokens.push({ text, kind });
    cursor = index + text.length;
  }

  if (cursor < line.length) {
    tokens.push({ text: line.slice(cursor) });
  }

  return tokens;
}
