// Presentación de las métricas de uso: formatos y filtros puros, probados con node:test.

export const RANGE_OPTIONS = [
  { days: 7, label: "Últimos 7 días" },
  { days: 30, label: "Últimos 30 días" },
  { days: 90, label: "Últimos 90 días" },
];

/** "45 s", "12 min", "1 h 05 min". Valores raros dan "0 min". */
export function formatSeconds(rawSeconds) {
  const total = Math.round(Number(rawSeconds));
  if (!Number.isFinite(total) || total <= 0) return "0 min";
  if (total < 60) return `${total} s`;
  const minutes = Math.round(total / 60);
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h} h ${String(m).padStart(2, "0")} min`;
}

/** Minutos (con decimales) a texto: 0 → "0 min", 5.4 → "5 min", 75 → "1 h 15 min". */
export function formatMinutes(rawMinutes) {
  const n = Number(rawMinutes);
  if (!Number.isFinite(n) || n <= 0) return "0 min";
  return formatSeconds(n * 60);
}

/** Porcentaje (0-100) de un valor respecto al máximo, para el ancho de una barra. Nunca sale de 0-100. */
export function barPercent(value, max) {
  const v = Number(value);
  const m = Number(max);
  if (!Number.isFinite(v) || !Number.isFinite(m) || m <= 0 || v <= 0) return 0;
  return Math.min(100, Math.round((v / m) * 100));
}

/** Máximo de una lista de números (0 si está vacía o trae valores no numéricos). */
export function maxOf(values) {
  let max = 0;
  for (const raw of values ?? []) {
    const n = Number(raw);
    if (Number.isFinite(n) && n > max) max = n;
  }
  return max;
}

/** "2026-12-04" → "vie 4 dic". Si no es una fecha válida, devuelve el texto tal cual. */
export function shortDay(isoDay) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDay ?? ""));
  if (!m) return String(isoDay ?? "");
  const date = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  if (Number.isNaN(date.getTime())) return String(isoDay);
  const days = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
  const months = [
    "ene",
    "feb",
    "mar",
    "abr",
    "may",
    "jun",
    "jul",
    "ago",
    "sep",
    "oct",
    "nov",
    "dic",
  ];
  return `${days[date.getUTCDay()]} ${date.getUTCDate()} ${months[date.getUTCMonth()]}`;
}

/** Hora 0-23 → "6 a. m.", "12 p. m.", "11 p. m.". */
export function hourLabel(hour) {
  const h = Number(hour);
  if (!Number.isInteger(h) || h < 0 || h > 23) return "";
  const suffix = h < 12 ? "a. m." : "p. m.";
  const base = h % 12 === 0 ? 12 : h % 12;
  return `${base} ${suffix}`;
}

/** Filtra personas por nombre o rol (sin tildes ni mayúsculas). */
export function filterPeople(people, query) {
  const fold = (t) =>
    String(t ?? "")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase();
  const q = fold(query).trim();
  const list = Array.isArray(people) ? people : [];
  if (!q) return list;
  return list.filter((p) => fold(p.full_name).includes(q) || fold(p.role_names).includes(q));
}

/** "hace 5 min", "hace 3 h", "hace 2 días" o "Nunca". La hora actual se inyecta para probarlo. */
export function relativeTime(isoDate, now = Date.now()) {
  if (!isoDate) return "Nunca";
  const t = new Date(isoDate).getTime();
  if (Number.isNaN(t)) return "Nunca";
  const diff = Math.max(0, now - t);
  const min = Math.floor(diff / 60000);
  if (min < 1) return "hace un momento";
  if (min < 60) return `hace ${min} min`;
  const h = Math.floor(min / 60);
  if (h < 24) return `hace ${h} h`;
  const d = Math.floor(h / 24);
  return d === 1 ? "hace 1 día" : `hace ${d} días`;
}
