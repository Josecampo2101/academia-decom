// Entregas esperando revisión: cuánto llevan y cuáles ya pasaron el umbral (PRD: más de 7 días).
// Puro: recibe "ahora" por parámetro.

export const STALE_AFTER_DAYS = 7;
const DAY = 24 * 60 * 60 * 1000;

function toMs(value) {
  if (value === null || value === undefined || value === "") return null;
  const ms =
    value instanceof Date ? value.getTime() : typeof value === "number" ? value : Date.parse(value);
  return Number.isFinite(ms) ? ms : null;
}

/** Días completos que lleva esperando (0 si es de hoy o no hay fecha válida). */
export function daysWaiting(submittedAt, now) {
  const sent = toMs(submittedAt);
  const current = toMs(now);
  if (sent === null || current === null) return 0;
  return Math.max(0, Math.floor((current - sent) / DAY));
}

/** true cuando lleva MÁS de `limitDays` días (7 días justos todavía no cuenta). */
export function isStale(submittedAt, now, limitDays = STALE_AFTER_DAYS) {
  const sent = toMs(submittedAt);
  const current = toMs(now);
  if (sent === null || current === null) return false;
  return current - sent > limitDays * DAY;
}

/** "Hoy", "Hace 1 día", "Hace 9 días" (para mostrar en la lista). */
export function waitingLabel(submittedAt, now) {
  const d = daysWaiting(submittedAt, now);
  if (d === 0) return "Hoy";
  return `Hace ${d} ${d === 1 ? "día" : "días"}`;
}

/**
 * Ordena de la más antigua a la más reciente (las sin fecha al final) y devuelve el resumen.
 * items: [{ submitted_at, tutorIds?: string[] }, ...]
 */
export function summarizeSubmissions(items, now, limitDays = STALE_AFTER_DAYS) {
  const list = [...(items ?? [])].sort((a, b) => {
    const A = toMs(a.submitted_at);
    const B = toMs(b.submitted_at);
    if (A === null && B === null) return 0;
    if (A === null) return 1;
    if (B === null) return -1;
    return A - B;
  });
  const stale = list.filter((x) => isStale(x.submitted_at, now, limitDays));
  const oldest = list.find((x) => toMs(x.submitted_at) !== null);
  return {
    sorted: list,
    total: list.length,
    staleCount: stale.length,
    oldestDays: oldest ? daysWaiting(oldest.submitted_at, now) : 0,
  };
}
