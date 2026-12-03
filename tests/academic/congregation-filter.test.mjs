import test from "node:test";
import assert from "node:assert/strict";
import { filterCongregations, hasActiveFilters } from "../../lib/academic/congregation-filter.mjs";

const L = [
  { district_id: "d1", name: "IPUC Bastidas", city: "Santa Marta", status: "active" },
  { district_id: "d1", name: "IPUC Belén", city: "Ciénaga", status: "inactive" },
  { district_id: "d2", name: "IPUC Central", city: null, status: "active" },
];
test("sin filtros devuelve todo", () => assert.equal(filterCongregations(L).length, 3));
test("por distrito y por estado", () => {
  assert.equal(filterCongregations(L, { district: "d1" }).length, 2);
  assert.deepEqual(
    filterCongregations(L, { status: "inactive" }).map((c) => c.name),
    ["IPUC Belén"],
  );
  assert.equal(filterCongregations(L, { district: "d1", status: "active" }).length, 1);
});
test("texto: nombre o ciudad, sin tildes ni mayúsculas", () => {
  assert.equal(filterCongregations(L, { query: "belen" }).length, 1);
  assert.equal(filterCongregations(L, { query: "CIENAGA" }).length, 1);
  assert.equal(filterCongregations(L, { query: "santa marta" })[0].name, "IPUC Bastidas");
  assert.equal(filterCongregations(L, { query: "  " }).length, 3);
  assert.equal(filterCongregations(L, { query: "zzz" }).length, 0);
});
test("ciudad nula no rompe la búsqueda", () =>
  assert.equal(filterCongregations(L, { query: "central" }).length, 1));
test("hasActiveFilters", () => {
  assert.equal(hasActiveFilters({}), false);
  assert.equal(hasActiveFilters({ query: "a" }), true);
  assert.equal(hasActiveFilters({ status: "active" }), true);
  assert.equal(hasActiveFilters({ district: "d1" }, true), true);
  assert.equal(hasActiveFilters({ district: "d1" }, false), false);
});
