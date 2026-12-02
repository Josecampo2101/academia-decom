// Lógica pura de plazos de actividades (sin React ni reloj interno: `now` siempre se recibe).
// Así es fácil de probar y no rompe la regla de pureza de React 19 (nada de Date.now() en render).

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** Ventana en la que se avisa "vence pronto": 48 horas o menos. */
export const SOON_WINDOW_MS = 48 * HOUR;

function toMs(value) {
  if (value === null || value === undefined || value === "") return null;
  const ms =
    value instanceof Date ? value.getTime() : typeof value === "number" ? value : Date.parse(value);
  return Number.isFinite(ms) ? ms : null;
}

/**
 * Estado del plazo.
 * kind: "none" (sin fecha) | "open" (falta más de 48 h) | "soon" (48 h o menos) | "overdue" (ya venció).
 * En el instante exacto del vencimiento ya se considera vencido.
 */
export function deadlineState(dueAt, now) {
  const due = toMs(dueAt);
  const current = toMs(now);
  if (due === null || current === null) return { kind: "none", msLeft: null };
  const msLeft = due - current;
  if (msLeft <= 0) return { kind: "overdue", msLeft };
  if (msLeft <= SOON_WINDOW_MS) return { kind: "soon", msLeft };
  return { kind: "open", msLeft };
}

function plural(n, one, many) {
  return `${n} ${n === 1 ? one : many}`;
}

/** Frase corta en español para mostrar junto al plazo. Devuelve "" si no hay fecha. */
export function describeDeadline(dueAt, now) {
  const { kind, msLeft } = deadlineState(dueAt, now);
  if (kind === "none") return "";
  if (kind === "overdue") {
    const ago = -msLeft;
    if (ago < HOUR) return "Plazo vencido hace unos minutos";
    if (ago < DAY) return `Plazo vencido hace ${plural(Math.floor(ago / HOUR), "hora", "horas")}`;
    return `Plazo vencido hace ${plural(Math.floor(ago / DAY), "día", "días")}`;
  }
  if (msLeft < HOUR) return "Vence en menos de una hora";
  if (msLeft < DAY) return `Vence en ${plural(Math.floor(msLeft / HOUR), "hora", "horas")}`;
  return `Vence en ${plural(Math.floor(msLeft / DAY), "día", "días")}`;
}

/** true si la entrega se hizo después del plazo. Sin plazo o sin fecha de entrega: false. */
export function isLateSubmission({ dueAt, submittedAt }) {
  const due = toMs(dueAt);
  const sent = toMs(submittedAt);
  if (due === null || sent === null) return false;
  return sent > due;
}
