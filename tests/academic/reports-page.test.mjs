import test from "node:test";
import assert from "node:assert/strict";
import { congregationPage } from "../../lib/academic/reports.mjs";

const row = (name, members = 0) => ({
  id: name,
  name,
  members,
  enrolledPeople: members,
  submitted: 0,
  changesRequested: 0,
  graded: 0,
});
const rows = Array.from({ length: 23 }, (_, i) =>
  row(`C${String(i + 1).padStart(2, "0")}`, i === 20 ? 3 : 0),
);

test("parte la lista en páginas sin perder ni repetir congregaciones", () => {
  const seen = [1, 2, 3].flatMap((page) => congregationPage(rows, { page }).items);
  assert.equal(seen.length, 23);
  assert.equal(new Set(seen.map((r) => r.id)).size, 23);
  const last = congregationPage(rows, { page: 3 });
  assert.deepEqual([last.pages, last.from, last.to, last.total], [3, 21, 23, 23]);
});

test("muestra primero las congregaciones con gente", () => {
  assert.deepEqual(
    congregationPage(rows)
      .items.slice(0, 2)
      .map((r) => r.name),
    ["C21", "C01"],
  );
});

test("la búsqueda ignora tildes y mayúsculas", () => {
  const list = [row("EL RETÉN, MAGD"), row("LA COLOMBIA EL RETEN MAGD"), row("BOMBA MAGD")];
  assert.equal(congregationPage(list, { query: "reten" }).total, 2);
  assert.equal(congregationPage(list, { query: " Retén colombia " }).total, 1);
  const none = congregationPage(list, { query: "zzz" });
  assert.deepEqual([none.total, none.pages, none.from, none.to], [0, 1, 0, 0]);
});

test("una página fuera de rango se ajusta", () => {
  assert.equal(congregationPage(rows, { page: 99 }).page, 3);
  assert.equal(congregationPage(rows, { page: 0 }).page, 1);
  assert.equal(congregationPage([], {}).items.length, 0);
});
