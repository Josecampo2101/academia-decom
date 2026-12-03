import test from "node:test";
import assert from "node:assert/strict";
import { guidesFor, ALL_GUIDES } from "../../lib/help/guides.mjs";

const ids = (r) => guidesFor(r).map((g) => g.id);

test("cada rol recibe sus guías y siempre «Para todos» al final", () => {
  assert.deepEqual(ids(["member"]), ["student", "general"]);
  assert.deepEqual(ids(["tutor"]), ["tutor", "general"]);
  assert.deepEqual(ids(["district_coordinator"]), ["coordinator", "general"]);
  assert.deepEqual(ids(["academic_editor"]), ["admin", "general"]);
  assert.deepEqual(ids(["national_admin"]), ["coordinator", "admin", "general"]);
  assert.deepEqual(ids(["member", "tutor"]), ["student", "tutor", "general"]);
  assert.deepEqual(ids([]), ["general"]);
  assert.deepEqual(ids(undefined), ["general"]);
});

test("todas las guías tienen preguntas y respuestas con contenido", () => {
  for (const g of ALL_GUIDES) {
    assert.ok(g.topics.length >= 2, g.id);
    for (const t of g.topics) {
      assert.ok(t.q.trim().length > 5 && t.a.trim().length > 20, `${g.id}: ${t.q}`);
    }
  }
});

test("las guías no prometen correos, teléfonos ni enlaces inventados", () => {
  const text = JSON.stringify(ALL_GUIDES);
  assert.doesNotMatch(text, /@|https?:\/\/|\b3\d{9}\b/);
});
