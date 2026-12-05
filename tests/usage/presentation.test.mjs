import test from "node:test";
import assert from "node:assert/strict";
import {
  barPercent,
  filterPeople,
  formatMinutes,
  formatSeconds,
  hourLabel,
  maxOf,
  relativeTime,
  shortDay,
} from "../../lib/usage/presentation.mjs";

test("formatSeconds: segundos, minutos y horas", () => {
  assert.equal(formatSeconds(0), "0 min");
  assert.equal(formatSeconds(-3), "0 min");
  assert.equal(formatSeconds("x"), "0 min");
  assert.equal(formatSeconds(45), "45 s");
  assert.equal(formatSeconds(60), "1 min");
  assert.equal(formatSeconds(750), "13 min");
  assert.equal(formatSeconds(3900), "1 h 05 min");
});

test("formatMinutes convierte a texto legible", () => {
  assert.equal(formatMinutes(0), "0 min");
  assert.equal(formatMinutes(null), "0 min");
  assert.equal(formatMinutes(5.4), "5 min");
  assert.equal(formatMinutes(75), "1 h 15 min");
});

test("barPercent nunca sale de 0-100", () => {
  assert.equal(barPercent(5, 10), 50);
  assert.equal(barPercent(20, 10), 100);
  assert.equal(barPercent(0, 10), 0);
  assert.equal(barPercent(5, 0), 0);
  assert.equal(barPercent("a", 10), 0);
  assert.equal(barPercent(-1, 10), 0);
});

test("maxOf ignora valores no numéricos", () => {
  assert.equal(maxOf([1, 7, "3", null, "x"]), 7);
  assert.equal(maxOf([]), 0);
  assert.equal(maxOf(undefined), 0);
});

test("shortDay y hourLabel", () => {
  assert.equal(shortDay("2026-12-04"), "vie 4 dic");
  assert.equal(shortDay("no-fecha"), "no-fecha");
  assert.equal(hourLabel(0), "12 a. m.");
  assert.equal(hourLabel(9), "9 a. m.");
  assert.equal(hourLabel(12), "12 p. m.");
  assert.equal(hourLabel(23), "11 p. m.");
  assert.equal(hourLabel(24), "");
  assert.equal(hourLabel("a"), "");
});

test("filterPeople busca sin tildes ni mayúsculas, por nombre o rol", () => {
  const people = [
    { full_name: "José Ángel Pérez", role_names: "Tutor" },
    { full_name: "María López", role_names: "Coordinador de distrito" },
    { full_name: null, role_names: null },
  ];
  assert.equal(filterPeople(people, "jose angel").length, 1);
  assert.equal(filterPeople(people, "COORDINADOR").length, 1);
  assert.equal(filterPeople(people, "  ").length, 3);
  assert.equal(filterPeople(people, "zzz").length, 0);
  assert.deepEqual(filterPeople(null, "a"), []);
});

test("relativeTime", () => {
  const now = Date.parse("2026-12-04T12:00:00Z");
  assert.equal(relativeTime(null, now), "Nunca");
  assert.equal(relativeTime("basura", now), "Nunca");
  assert.equal(relativeTime("2026-12-04T11:59:40Z", now), "hace un momento");
  assert.equal(relativeTime("2026-12-04T11:30:00Z", now), "hace 30 min");
  assert.equal(relativeTime("2026-12-04T09:00:00Z", now), "hace 3 h");
  assert.equal(relativeTime("2026-12-03T11:00:00Z", now), "hace 1 día");
  assert.equal(relativeTime("2026-12-01T12:00:00Z", now), "hace 3 días");
  assert.equal(relativeTime("2026-12-05T12:00:00Z", now), "hace un momento");
});
