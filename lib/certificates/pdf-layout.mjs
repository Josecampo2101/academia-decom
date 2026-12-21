// Utilidades de maquetación del certificado en PDF (T30, diseño A «Clásico institucional»).
// Son funciones puras para poder probarlas sin generar el PDF.

/**
 * Deja solo caracteres que las fuentes estándar del PDF pueden dibujar (Latin-1).
 * Las tildes y la ñ se conservan; emojis u otros símbolos se quitan para que el PDF no falle.
 * @param {string | null | undefined} text
 * @returns {string}
 */
export function pdfSafeText(text) {
  if (!text) return "";
  return text
    .normalize("NFC")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D«»]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[^\u0020-\u007E\u00A0-\u00FF·]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Tamaño de letra más grande (entre min y max) con el que el texto cabe en maxWidth.
 * @param {(text: string, size: number) => number} widthAt  ancho del texto a un tamaño dado
 * @param {string} text
 * @param {number} max
 * @param {number} min
 * @param {number} maxWidth
 */
export function fitFontSize(widthAt, text, max, min, maxWidth) {
  for (let size = max; size > min; size -= 0.5) {
    if (widthAt(text, size) <= maxWidth) return size;
  }
  return min;
}

/**
 * Parte el texto en líneas que no pasen de maxWidth (por palabras). Como máximo maxLines;
 * si no cabe, la última línea termina en «…».
 * @param {(text: string) => number} widthOf
 * @param {string} text
 * @param {number} maxWidth
 * @param {number} [maxLines]
 * @returns {string[]}
 */
export function wrapLines(widthOf, text, maxWidth, maxLines = 2) {
  const words = text.split(" ").filter(Boolean);
  const lines = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (widthOf(candidate) <= maxWidth || !current) current = candidate;
    else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  let last = `${kept[maxLines - 1]} ${lines.slice(maxLines).join(" ")}`;
  while (last.length > 1 && widthOf(`${last}…`) > maxWidth) last = last.slice(0, -1).trimEnd();
  kept[maxLines - 1] = `${last}…`;
  return kept;
}
