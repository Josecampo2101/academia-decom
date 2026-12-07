// T64: avisos de logros. Lógica pura (sin React ni Supabase) para poder probarla con node:test.
// Los avisos los crea la base (migración 30); aquí solo se ordenan, se reparten y se describen.
import { BADGE_CATALOG } from "../recognitions/engine.mjs";

/** Evento del navegador que piden las pantallas después de un logro para revisar avisos nuevos al instante. */
export const ACHIEVEMENTS_EVENT = "escuela:revisar-logros";

/** Cuántos avisos se muestran en la campana (los más recientes). */
export const BELL_LIMIT = 30;

/** Cada cuánto se revisan avisos nuevos mientras la pestaña está visible (ms). */
export const POLL_INTERVAL_MS = 45_000;

/** Cuántos avisos pequeños se ven a la vez en pantalla. */
export const MAX_VISIBLE_TOASTS = 3;

/** Cuánto tiempo queda visible un aviso pequeño antes de cerrarse solo (ms). */
export const TOAST_DURATION_MS = 7_000;

export type NotificationKind =
  | "lesson_completed"
  | "course_lessons_done"
  | "activity_submitted"
  | "activity_graded"
  | "activity_changes"
  | "assessment_passed"
  | "course_completed"
  | "level_completed"
  | "program_completed"
  | "badge_earned";

export type StudentNotification = {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string | null;
  link: string | null;
  payload: Record<string, unknown> | null;
  created_at: string;
  shown_at: string | null;
  read_at: string | null;
};

export type BadgeVisual = {
  title: string;
  description: string;
  icon: string;
  tier: "bronze" | "silver" | "gold";
};

/** Logros grandes: además del aviso pequeño, merecen un tono de celebración. */
const MILESTONE_KINDS: ReadonlySet<NotificationKind> = new Set([
  "course_completed",
  "level_completed",
  "program_completed",
  "assessment_passed",
]);

export function isMilestone(kind: NotificationKind): boolean {
  return MILESTONE_KINDS.has(kind);
}

/** Avisos que todavía no han salido en pantalla, del más viejo al más nuevo (orden en que ocurrieron). */
export function pendingToShow(items: readonly StudentNotification[]): StudentNotification[] {
  return items
    .filter((item) => !item.shown_at)
    .slice()
    .sort((a, b) => a.created_at.localeCompare(b.created_at));
}

/**
 * Reparte los avisos pendientes: las insignias van a la ventana de celebración (una por una)
 * y todo lo demás a los avisos pequeños de la esquina.
 */
export function splitPending(items: readonly StudentNotification[]): {
  badges: StudentNotification[];
  toasts: StudentNotification[];
} {
  const pending = pendingToShow(items);
  return {
    badges: pending.filter((item) => item.kind === "badge_earned"),
    toasts: pending.filter((item) => item.kind !== "badge_earned"),
  };
}

/** Cantidad para el globo de la campana ("9+" desde 10). Vacío si no hay nada sin leer. */
export function unreadLabel(items: readonly StudentNotification[]): string {
  const count = items.filter((item) => !item.read_at).length;
  if (count === 0) return "";
  return count > 9 ? "9+" : String(count);
}

export function unreadCount(items: readonly StudentNotification[]): number {
  return items.filter((item) => !item.read_at).length;
}

/** Datos visuales de una insignia a partir del aviso; si la insignia no está en el catálogo, una genérica. */
export function badgeVisualFor(
  notification: Pick<StudentNotification, "payload" | "body">,
): BadgeVisual {
  const badgeId =
    typeof notification.payload?.badge_id === "string" ? notification.payload.badge_id : "";
  const badge = BADGE_CATALOG.find((item) => item.id === badgeId);
  if (!badge) {
    return {
      title: "Insignia nueva",
      description: notification.body ?? "Obtuviste una insignia.",
      icon: "Medal",
      tier: "bronze",
    };
  }
  return {
    title: badge.title,
    description: badge.description,
    icon: badge.icon,
    tier: badge.tier as BadgeVisual["tier"],
  };
}

/** Une avisos recién leídos con los que ya se tenían, sin duplicados y del más nuevo al más viejo. */
export function mergeNotifications(
  current: readonly StudentNotification[],
  incoming: readonly StudentNotification[],
  limit = BELL_LIMIT,
): StudentNotification[] {
  const byId = new Map<string, StudentNotification>();
  for (const item of current) byId.set(item.id, item);
  for (const item of incoming) byId.set(item.id, item);
  return [...byId.values()]
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, limit);
}

/** Marca localmente como vistos o leídos (para que la interfaz responda sin esperar a la base). */
export function markLocally(
  items: readonly StudentNotification[],
  ids: readonly string[] | null,
  field: "shown_at" | "read_at",
  nowIso: string,
): StudentNotification[] {
  const target = ids ? new Set(ids) : null;
  return items.map((item) => {
    if (target && !target.has(item.id)) return item;
    if (field === "read_at") {
      return item.read_at ? item : { ...item, read_at: nowIso, shown_at: item.shown_at ?? nowIso };
    }
    return item.shown_at ? item : { ...item, shown_at: nowIso };
  });
}

/** "Hace un momento", "Hace 5 min", "Hace 3 h", "Ayer", "Hace 4 días" o la fecha corta (hora de Colombia). */
export function relativeTime(iso: string, now: Date = new Date()): string {
  const time = new Date(iso).getTime();
  if (Number.isNaN(time)) return "";
  const seconds = Math.max(0, Math.round((now.getTime() - time) / 1000));
  if (seconds < 60) return "Hace un momento";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `Hace ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `Hace ${hours} h`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Ayer";
  if (days < 7) return `Hace ${days} días`;
  return new Intl.DateTimeFormat("es-CO", {
    day: "numeric",
    month: "short",
    timeZone: "America/Bogota",
  }).format(new Date(time));
}

/** Pide a la campana que revise avisos nuevos ya (después de terminar una lección, entregar, etc.). */
export function requestAchievementsCheck(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(ACHIEVEMENTS_EVENT));
}
