// Reglas puras del intento de evaluación (sin React ni Supabase), probadas con node:test.
// La base es quien decide (tiempo, intentos, calificación); aquí solo se interpreta su respuesta.

/** Respuesta de start_academic_assessment_attempt. */
export function parseStartResult(data) {
  if (!data || typeof data !== "object") return { kind: "error" };
  if (data.status === "max_attempts_reached") {
    return { kind: "max_attempts", attemptNumber: data.attempt_number ?? null };
  }
  if (typeof data.attempt_id !== "string") return { kind: "error" };
  return {
    kind: "started",
    attemptId: data.attempt_id,
    attemptNumber: data.attempt_number ?? null,
    expiresAt: data.expires_at ?? null,
  };
}

/** Respuesta de submit_academic_assessment. */
export function parseSubmitResult(data) {
  if (!data || typeof data !== "object") return { kind: "error" };
  if (data.status === "expired")
    return { kind: "expired", attemptNumber: data.attempt_number ?? null };
  if (data.status === "review_pending") {
    return {
      kind: "review_pending",
      attemptId: data.attempt_id,
      attemptNumber: data.attempt_number,
      pending: data.manual_pending ?? 0,
    };
  }
  if (data.status === "graded") {
    return {
      kind: "graded",
      attemptId: data.attempt_id,
      attemptNumber: data.attempt_number,
      score: data.score_percent ?? null,
      passed: data.passed === true,
    };
  }
  return { kind: "error" };
}

/** Segundos que quedan (0 si ya venció). null si el intento no tiene límite de tiempo. */
export function remainingSeconds(expiresAt, nowMs) {
  if (!expiresAt) return null;
  const end = new Date(expiresAt).getTime();
  if (Number.isNaN(end)) return null;
  return Math.max(0, Math.ceil((end - nowMs) / 1000));
}

/** "mm:ss" o "h:mm:ss". */
export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds ?? 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const two = (n) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${two(m)}:${two(sec)}` : `${two(m)}:${two(sec)}`;
}

/** Intento abierto y vigente (para retomarlo al volver a entrar), o null. */
export function findOpenAttempt(attempts, nowMs) {
  const open = (attempts ?? []).filter((a) => a.status === "in_progress");
  for (const a of open) {
    const left = remainingSeconds(a.expires_at, nowMs);
    if (left === null || left > 0) return a;
  }
  return null;
}

/** ¿Quedan intentos? (los vencidos y en curso también cuentan, como en la base). */
export function attemptsLeft(maxAttempts, attempts) {
  if (!maxAttempts) return null;
  return Math.max(0, maxAttempts - (attempts ?? []).length);
}
