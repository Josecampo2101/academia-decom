import test from "node:test";
import assert from "node:assert/strict";
import { deadlineState, describeDeadline, isLateSubmission } from "../../lib/academic/deadline.mjs";

const NOW = Date.parse("2026-12-02T12:00:00Z");
const at = (ms) => new Date(NOW + ms).toISOString();
const H = 3600 * 1000;

test("sin fecha no hay estado ni frase", () => {
  assert.equal(deadlineState(null, NOW).kind, "none");
  assert.equal(deadlineState("basura", NOW).kind, "none");
  assert.equal(describeDeadline(undefined, NOW), "");
});
test("estados: abierto, pronto, vencido", () => {
  assert.equal(deadlineState(at(5 * 24 * H), NOW).kind, "open");
  assert.equal(deadlineState(at(48 * H), NOW).kind, "soon");
  assert.equal(deadlineState(at(48 * H + 1000), NOW).kind, "open");
  assert.equal(deadlineState(at(H), NOW).kind, "soon");
  assert.equal(deadlineState(at(0), NOW).kind, "overdue");
  assert.equal(deadlineState(at(-1000), NOW).kind, "overdue");
});
test("acepta Date, número y texto para now", () => {
  assert.equal(deadlineState(at(H), new Date(NOW)).kind, "soon");
  assert.equal(deadlineState(at(H), new Date(NOW).toISOString()).kind, "soon");
});
test("frases de tiempo restante", () => {
  assert.equal(describeDeadline(at(30 * 60 * 1000), NOW), "Vence en menos de una hora");
  assert.equal(describeDeadline(at(H), NOW), "Vence en 1 hora");
  assert.equal(describeDeadline(at(5 * H + 10), NOW), "Vence en 5 horas");
  assert.equal(describeDeadline(at(24 * H), NOW), "Vence en 1 día");
  assert.equal(describeDeadline(at(3 * 24 * H), NOW), "Vence en 3 días");
});
test("frases de plazo vencido", () => {
  assert.equal(describeDeadline(at(-10 * 60 * 1000), NOW), "Plazo vencido hace unos minutos");
  assert.equal(describeDeadline(at(-H), NOW), "Plazo vencido hace 1 hora");
  assert.equal(describeDeadline(at(-7 * H), NOW), "Plazo vencido hace 7 horas");
  assert.equal(describeDeadline(at(-24 * H), NOW), "Plazo vencido hace 1 día");
  assert.equal(describeDeadline(at(-4 * 24 * H), NOW), "Plazo vencido hace 4 días");
});
test("entrega tardía", () => {
  const due = "2026-12-01T00:00:00Z";
  assert.equal(isLateSubmission({ dueAt: due, submittedAt: "2026-12-01T00:00:01Z" }), true);
  assert.equal(isLateSubmission({ dueAt: due, submittedAt: "2026-11-30T23:59:59Z" }), false);
  assert.equal(isLateSubmission({ dueAt: due, submittedAt: due }), false);
  assert.equal(isLateSubmission({ dueAt: null, submittedAt: due }), false);
  assert.equal(isLateSubmission({ dueAt: due, submittedAt: null }), false);
});
