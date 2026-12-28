export type Inline = { t: "text" | "strong" | "em" | "link"; v: string };
export type LessonBlock =
  | { type: "heading"; level: number; inline: Inline[] }
  | { type: "paragraph"; inline: Inline[] }
  | { type: "ul"; items: Inline[][] }
  | { type: "ol"; items: Inline[][] }
  | { type: "table"; header: Inline[][]; rows: Inline[][][] };
export function parseInline(source: unknown): Inline[];
export function parseLessonMarkdown(value: unknown): LessonBlock[];
export function inlineToText(inline: Inline[]): string;
