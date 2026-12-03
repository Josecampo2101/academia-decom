import test from "node:test";
import assert from "node:assert/strict";
import {
  daysWaiting,
  isStale,
  summarizeSubmissions,
  waitingLabel,
} from "../../lib/academic/stale-submissions.mjs";

const NOW = Date.parse("2026-12-10T12:00:00Z");
const ago = (days, extraMs = 0) => new Date(NOW - days * 86400000 - extraMs).toISOString();

test("días de espera", () => {
  assert.equal(daysWaiting(ago(0), NOW), 0);
  assert.equal(daysWaiting(ago(1), NOW), 1);
  assert.equal(daysWaiting(ago(9, 3600000), NOW), 9);
  assert.equal(daysWaiting(null, NOW), 0);
  assert.equal(daysWaiting("basura", NOW), 0);
  assert.equal(daysWaiting(new Date(NOW + 86400000).toISOString(), NOW), 0); // fecha futura
});
test("'más de 7 días': 7 justos todavía no, 7 y un segundo sí", () => {
  assert.equal(isStale(ago(7), NOW), false);
  assert.equal(isStale(ago(7, 1000), NOW), true);
  assert.equal(isStale(ago(6), NOW), false);
  assert.equal(isStale(ago(30), NOW), true);
  assert.equal(isStale(null, NOW), false);
  assert.equal(isStale(ago(4), NOW, 3), true);
});
test("etiqueta de espera", () => {
  assert.equal(waitingLabel(ago(0), NOW), "Hoy");
  assert.equal(waitingLabel(ago(1), NOW), "Hace 1 día");
  assert.equal(waitingLabel(ago(9), NOW), "Hace 9 días");
});
test("resumen: orden de más antigua a más reciente, sin fecha al final", () => {
  const items = [
    { id: "a", submitted_at: ago(2) },
    { id: "b", submitted_at: null },
    { id: "c", submitted_at: ago(10) },
    { id: "d", submitted_at: ago(8) },
  ];
  const r = summarizeSubmissions(items, NOW);
  assert.deepEqual(
    r.sorted.map((x) => x.id),
    ["c", "d", "a", "b"],
  );
  assert.equal(r.total, 4);
  assert.equal(r.staleCount, 2);
  assert.equal(r.oldestDays, 10);
  assert.deepEqual(summarizeSubmissions([], NOW), {
    sorted: [],
    total: 0,
    staleCount: 0,
    oldestDays: 0,
  });
  assert.equal(summarizeSubmissions(null, NOW).total, 0);
  const original = [{ submitted_at: ago(1) }, { submitted_at: ago(5) }];
  summarizeSubmissions(original, NOW);
  assert.equal(original[0].submitted_at, ago(1)); // no modifica la lista de entrada
});
