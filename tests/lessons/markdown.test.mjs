import test from "node:test";
import assert from "node:assert/strict";
import { inlineToText, parseInline, parseLessonMarkdown } from "../../lib/lessons/markdown.mjs";

test("la negrita y la cursiva salen sin asteriscos", () => {
  const parts = parseInline("**1. Identificación.** Nivel I y *6.1 Capacidad.* fin");
  assert.deepEqual(
    parts.map((p) => p.t),
    ["strong", "text", "em", "text"],
  );
  assert.equal(inlineToText(parts).includes("*"), false);
});

test("un asterisco suelto no se convierte en cursiva", () => {
  assert.equal(inlineToText(parseInline("2 * 3 = 6 y 5*4")), "2 * 3 = 6 y 5*4");
});

test("agrupa listas con guion y numeradas", () => {
  const blocks = parseLessonMarkdown("Intro:\n\n- uno\n- **dos**\n\n1. primero\n2. segundo");
  assert.deepEqual(
    blocks.map((b) => b.type),
    ["paragraph", "ul", "ol"],
  );
  assert.equal(blocks[1].items.length, 2);
  assert.equal(blocks[2].items.length, 2);
});

test("lee tablas con encabezado y filas", () => {
  const md = "| A | B |\n| --- | --- |\n| 1 | **2** |\n| 3 | 4 |";
  const [table] = parseLessonMarkdown(md);
  assert.equal(table.type, "table");
  assert.equal(inlineToText(table.header[1]), "B");
  assert.equal(table.rows.length, 2);
  assert.equal(table.rows[0][1][0].t, "strong");
});

test("las líneas seguidas de un párrafo se unen", () => {
  const [p] = parseLessonMarkdown("una línea\notra línea");
  assert.equal(inlineToText(p.inline), "una línea otra línea");
});

test("no interpreta HTML: lo deja como texto", () => {
  const [p] = parseLessonMarkdown("<script>alert(1)</script>");
  assert.equal(p.inline[0].t, "text");
  assert.equal(p.inline[0].v, "<script>alert(1)</script>");
});

test("texto vacío o nulo no rompe", () => {
  assert.deepEqual(parseLessonMarkdown(""), []);
  assert.deepEqual(parseLessonMarkdown(null), []);
});

test("reconoce enlaces https y deja fuera el punto final", () => {
  const parts = parseInline("Léelos en https://ipuc.org.co/en-que-creemos. Luego **sigue**.");
  assert.deepEqual(parts.map((p) => [p.t, p.v]).slice(0, 3), [
    ["text", "Léelos en "],
    ["link", "https://ipuc.org.co/en-que-creemos"],
    ["text", ". Luego "],
  ]);
});

test("no convierte en enlace otros esquemas", () => {
  for (const raro of ["javascript:alert(1)", "http://sitio.co", "data:text/html,x"])
    assert.equal(
      parseInline(raro).some((p) => p.t === "link"),
      false,
    );
});
