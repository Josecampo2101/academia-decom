import test from "node:test";
import assert from "node:assert/strict";
import {
  parseStartResult,
  parseSubmitResult,
  remainingSeconds,
  formatClock,
  findOpenAttempt,
  attemptsLeft,
} from "../../lib/academic/assessment-attempt.mjs";

test("inicio: intento nuevo, intentos agotados y respuestas raras", () => {
  assert.deepEqual(
    parseStartResult({ attempt_id: "a1", attempt_number: 2, expires_at: "2026-12-02T20:00:00Z" }),
    {
      kind: "started",
      attemptId: "a1",
      attemptNumber: 2,
      expiresAt: "2026-12-02T20:00:00Z",
    },
  );
  assert.equal(parseStartResult({ attempt_id: "a1" }).expiresAt, null);
  assert.deepEqual(parseStartResult({ status: "max_attempts_reached", attempt_number: 3 }), {
    kind: "max_attempts",
    attemptNumber: 3,
  });
  assert.equal(parseStartResult(null).kind, "error");
  assert.equal(parseStartResult({}).kind, "error");
});

test("entrega: vencida, en revisión, calificada y respuestas raras", () => {
  assert.equal(parseSubmitResult({ status: "expired", attempt_number: 1 }).kind, "expired");
  assert.deepEqual(
    parseSubmitResult({
      status: "review_pending",
      attempt_id: "a",
      attempt_number: 1,
      manual_pending: 2,
    }),
    {
      kind: "review_pending",
      attemptId: "a",
      attemptNumber: 1,
      pending: 2,
    },
  );
  const g = parseSubmitResult({
    status: "graded",
    attempt_id: "a",
    attempt_number: 1,
    score_percent: 80,
    passed: true,
  });
  assert.deepEqual(g, {
    kind: "graded",
    attemptId: "a",
    attemptNumber: 1,
    score: 80,
    passed: true,
  });
  assert.equal(
    parseSubmitResult({
      status: "graded",
      attempt_id: "a",
      attempt_number: 1,
      score_percent: 40,
      passed: false,
    }).passed,
    false,
  );
  assert.equal(parseSubmitResult(undefined).kind, "error");
  assert.equal(parseSubmitResult({ status: "otra" }).kind, "error");
});

test("tiempo restante y reloj", () => {
  const now = Date.parse("2026-12-02T20:00:00Z");
  assert.equal(remainingSeconds(null, now), null);
  assert.equal(remainingSeconds("basura", now), null);
  assert.equal(remainingSeconds("2026-12-02T20:01:30Z", now), 90);
  assert.equal(remainingSeconds("2026-12-02T19:59:00Z", now), 0);
  assert.equal(formatClock(90), "01:30");
  assert.equal(formatClock(3725), "1:02:05");
  assert.equal(formatClock(0), "00:00");
  assert.equal(formatClock(-5), "00:00");
});

test("retomar intento abierto solo si sigue vigente", () => {
  const now = Date.parse("2026-12-02T20:00:00Z");
  const vivo = { id: "1", status: "in_progress", expires_at: "2026-12-02T20:10:00Z" };
  const sinLimite = { id: "2", status: "in_progress", expires_at: null };
  const vencido = { id: "3", status: "in_progress", expires_at: "2026-12-02T19:00:00Z" };
  const hecho = { id: "4", status: "graded", expires_at: null };
  assert.equal(findOpenAttempt([hecho, vencido, vivo], now).id, "1");
  assert.equal(findOpenAttempt([sinLimite], now).id, "2");
  assert.equal(findOpenAttempt([hecho, vencido], now), null);
  assert.equal(findOpenAttempt(undefined, now), null);
});

test("intentos que quedan", () => {
  assert.equal(attemptsLeft(null, [1, 2]), null);
  assert.equal(attemptsLeft(3, [1]), 2);
  assert.equal(attemptsLeft(3, [1, 2, 3, 4]), 0);
});
