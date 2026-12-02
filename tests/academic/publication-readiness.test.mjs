import test from "node:test";
import assert from "node:assert/strict";
import { courseReadiness } from "../../lib/academic/publication-readiness.mjs";

const lesson = (status, md = "# Hola") => ({ status, content: { markdown: md } });
test("sin módulos: no está listo", () => {
  assert.equal(courseReadiness({ modules: [] }).ready, false);
  assert.match(courseReadiness({ modules: [] }).reason, /módulo/);
  assert.equal(courseReadiness(null).ready, false);
});
test("módulos sin publicar o sin lecciones publicadas: no está listo", () => {
  assert.match(
    courseReadiness({ modules: [{ status: "draft", lessons: [lesson("published")] }] }).reason,
    /módulo/,
  );
  assert.match(
    courseReadiness({ modules: [{ status: "published", lessons: [lesson("draft")] }] }).reason,
    /lección/,
  );
  assert.match(
    courseReadiness({ modules: [{ status: "published", lessons: [] }] }).reason,
    /lección/,
  );
});
test("lección publicada pero sin contenido no cuenta", () => {
  assert.equal(
    courseReadiness({ modules: [{ status: "published", lessons: [lesson("published", "  ")] }] })
      .ready,
    false,
  );
});
test("módulo publicado con lección publicada y contenido: listo", () => {
  const r = courseReadiness({
    modules: [
      { status: "draft", lessons: [] },
      { status: "published", lessons: [lesson("published")] },
    ],
  });
  assert.deepEqual(r, { ready: true, reason: "" });
});
