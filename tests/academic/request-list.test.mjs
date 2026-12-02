import test from "node:test";
import assert from "node:assert/strict";
import {
  filterRequests,
  personKey,
  prepareRequests,
  sortRequests,
} from "../../lib/academic/request-list.mjs";

const r = (id, o = {}) => ({
  request_id: id,
  full_name: "Ana",
  email: "ana@x.co",
  phone: null,
  request_status: "pending",
  requested_at: "2026-11-01T10:00:00Z",
  congregation_name: "Central",
  district_name: "D34",
  ...o,
});

test("misma persona por correo (mayúsculas y espacios no importan)", () => {
  assert.equal(personKey(r("1", { email: " ANA@x.co " })), personKey(r("2")));
  assert.notEqual(personKey(r("1")), personKey(r("2", { email: "otra@x.co" })));
});
test("sin correo usa el teléfono; sin nada, la solicitud sola", () => {
  assert.equal(personKey(r("1", { email: "", phone: "+57 300-1" })), "p:573001");
  assert.equal(personKey(r("9", { email: "", phone: null })), "id:9");
});
test("pendientes primero; las pendientes de la más antigua a la más nueva", () => {
  const out = sortRequests([
    r("ap", { request_status: "approved" }),
    r("p2", { requested_at: "2026-11-05T00:00:00Z" }),
    r("rj", { request_status: "rejected" }),
    r("p1", { requested_at: "2026-11-02T00:00:00Z" }),
  ]).map((x) => x.request_id);
  assert.deepEqual(out, ["p1", "p2", "ap", "rj"]);
});
test("detecta repetidas y cuántas siguen pendientes", () => {
  const out = prepareRequests([
    r("1"),
    r("2", { requested_at: "2026-11-03T00:00:00Z" }),
    r("3", { email: "b@x.co", full_name: "Beto" }),
    r("4", { request_status: "rejected" }),
  ]);
  const ana = out.filter((x) => x.request.email === "ana@x.co");
  assert.equal(ana.length, 3);
  assert.ok(ana.every((x) => x.repeated === 3 && x.repeatedPending === 2));
  assert.equal(out.find((x) => x.request.full_name === "Beto").repeated, 1);
});
test("búsqueda ignora tildes y mayúsculas, y busca en varios campos", () => {
  const list = [
    r("1", { full_name: "José Pérez", congregation_name: "Belén" }),
    r("2", { full_name: "Luis", email: "luis@x.co", phone: "300 555" }),
  ];
  assert.equal(filterRequests(list, "jose perez").length, 1);
  assert.equal(filterRequests(list, "BELEN").length, 1);
  assert.equal(filterRequests(list, "300 555").length, 1);
  assert.equal(filterRequests(list, "").length, 2);
  assert.equal(filterRequests(list, "zzz").length, 0);
});
