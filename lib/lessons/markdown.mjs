// Lector mínimo del texto de las lecciones. Entiende lo que usa el contenido del curso:
// párrafos, **negrita**, *cursiva*, listas con «- » y «1. », tablas con «|» y títulos con «#».
// No produce HTML: devuelve una estructura simple que la pantalla dibuja con elementos de React,
// así que ningún texto de la base puede inyectar etiquetas.

/** @typedef {{ t: "text" | "strong" | "em" | "link", v: string }} Inline */

/** Convierte una línea en trozos de texto, negrita, cursiva y enlaces https. */
export function parseInline(source) {
  const text = String(source ?? "");
  /** @type {Inline[]} */
  const out = [];
  const pushText = (value) => {
    // Solo direcciones https:// completas; el signo final de la frase queda fuera del enlace.
    const url = /https:\/\/[^\s<>«»"'()|*]*[^\s<>«»"'()|*.,;:!?]/g;
    let from = 0;
    let found;
    while ((found = url.exec(value))) {
      if (found.index > from) out.push({ t: "text", v: value.slice(from, found.index) });
      out.push({ t: "link", v: found[0] });
      from = found.index + found[0].length;
    }
    if (from < value.length) out.push({ t: "text", v: value.slice(from) });
  };
  const withEmphasis = (segment) => {
    // *cursiva*: un asterisco que abre pegado a una letra y cierra pegado a una letra.
    const re = /\*(?!\s)([^*]+?)(?<!\s)\*/g;
    let last = 0;
    let m;
    while ((m = re.exec(segment))) {
      pushText(segment.slice(last, m.index));
      out.push({ t: "em", v: m[1] });
      last = m.index + m[0].length;
    }
    pushText(segment.slice(last));
  };
  const strong = /\*\*(?!\s)(.+?)(?<!\s)\*\*/g;
  let last = 0;
  let m;
  while ((m = strong.exec(text))) {
    withEmphasis(text.slice(last, m.index));
    out.push({ t: "strong", v: m[1] });
    last = m.index + m[0].length;
  }
  withEmphasis(text.slice(last));
  return out;
}

function splitRow(line) {
  let value = line.trim();
  if (value.startsWith("|")) value = value.slice(1);
  if (value.endsWith("|")) value = value.slice(0, -1);
  return value.split("|").map((cell) => cell.trim());
}

const isSeparator = (line) => /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?$/.test(line.trim());

/**
 * @param {unknown} value Texto de la lección.
 * @returns {Array<
 *   | { type: "heading"; level: number; inline: Inline[] }
 *   | { type: "paragraph"; inline: Inline[] }
 *   | { type: "ul" | "ol"; items: Inline[][] }
 *   | { type: "table"; header: Inline[][]; rows: Inline[][][] }
 * >}
 */
export function parseLessonMarkdown(value) {
  const lines = String(value ?? "")
    .replace(/\r\n?/g, "\n")
    .split("\n");
  const blocks = [];
  let paragraph = [];
  let list = null;
  let table = null;

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push({ type: "paragraph", inline: parseInline(paragraph.join(" ")) });
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list) {
      blocks.push(list);
      list = null;
    }
  };
  const flushTable = () => {
    if (table) {
      blocks.push({
        type: "table",
        header: table.header.map(parseInline),
        rows: table.rows.map((row) => row.map(parseInline)),
      });
      table = null;
    }
  };
  const flushAll = () => {
    flushParagraph();
    flushList();
    flushTable();
  };

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) {
      flushAll();
      continue;
    }
    if (trimmed.startsWith("|")) {
      flushParagraph();
      flushList();
      if (!table) {
        const next = lines[i + 1] ?? "";
        if (isSeparator(next)) {
          table = { header: splitRow(trimmed), rows: [] };
          i += 1;
        } else {
          table = { header: splitRow(trimmed), rows: [] };
        }
      } else if (!isSeparator(trimmed)) {
        table.rows.push(splitRow(trimmed));
      }
      continue;
    }
    flushTable();
    const heading = /^(#{1,4})\s+(.+)$/.exec(trimmed);
    if (heading) {
      flushParagraph();
      flushList();
      blocks.push({ type: "heading", level: heading[1].length, inline: parseInline(heading[2]) });
      continue;
    }
    const bullet = /^[-*•]\s+(.+)$/.exec(trimmed);
    const numbered = /^\d+[.)]\s+(.+)$/.exec(trimmed);
    if (bullet || numbered) {
      flushParagraph();
      const type = bullet ? "ul" : "ol";
      if (!list || list.type !== type) {
        flushList();
        list = { type, items: [] };
      }
      list.items.push(parseInline((bullet ?? numbered)[1]));
      continue;
    }
    flushList();
    paragraph.push(trimmed);
  }
  flushAll();
  return blocks;
}

/** Texto plano de una línea ya leída (para pruebas y lectores de pantalla). */
export function inlineToText(inline) {
  return inline.map((part) => part.v).join("");
}
