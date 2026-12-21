import test from "node:test";
import assert from "node:assert/strict";
import { fitFontSize, pdfSafeText, wrapLines } from "../../lib/certificates/pdf-layout.mjs";

// Ancho simulado: cada carácter mide 0.5 × el tamaño de letra.
const widthAt = (text, size) => text.length * size * 0.5;

test("pdfSafeText conserva tildes y ñ, y quita emojis", () => {
  assert.equal(pdfSafeText("José Peña Muñoz 🎉"), "José Peña Muñoz");
  assert.equal(pdfSafeText("  María   Ángel  "), "María Ángel");
  assert.equal(pdfSafeText("«Curso» — final"), '"Curso" - final');
  assert.equal(pdfSafeText(null), "");
});

test("fitFontSize usa el tamaño máximo si el texto cabe", () => {
  assert.equal(fitFontSize(widthAt, "Ana Ruiz", 38, 22, 600), 38);
});

test("fitFontSize reduce la letra para nombres largos y respeta el mínimo", () => {
  const long = "María Fernanda de los Ángeles Rodríguez Castañeda";
  const size = fitFontSize(widthAt, long, 38, 22, 600);
  assert.ok(size < 38 && size >= 22);
  assert.ok(widthAt(long, size) <= 600);
  assert.equal(fitFontSize(widthAt, "x".repeat(200), 38, 22, 600), 22);
});

test("wrapLines deja en una línea lo que cabe", () => {
  assert.deepEqual(
    wrapLines((t) => t.length, "Diseño gráfico", 40),
    ["Diseño gráfico"],
  );
});

test("wrapLines parte por palabras sin pasar el ancho", () => {
  const lines = wrapLines(
    (t) => t.length,
    "Estrategia de contenidos, campañas y comunicación integrada",
    40,
  );
  assert.equal(lines.length, 2);
  for (const l of lines) assert.ok(l.length <= 40);
  assert.equal(lines.join(" "), "Estrategia de contenidos, campañas y comunicación integrada");
});

test("wrapLines recorta con «…» si no cabe en el máximo de líneas", () => {
  const lines = wrapLines((t) => t.length, "uno dos tres cuatro cinco seis siete ocho", 10, 2);
  assert.equal(lines.length, 2);
  assert.ok(lines[1].endsWith("…"));
  assert.ok(lines[1].length <= 10);
});
