// Borrador local: copia del texto que el estudiante escribe, guardada en el navegador
// (localStorage) para no perderlo si se cae la conexión o se cierra la pestaña.
// Todo es puro o recibe el almacenamiento por parámetro; nunca lanza excepciones.

export const DRAFT_VERSION = 1;
/** Un borrador local más viejo que esto se descarta (14 días). */
export const DEFAULT_MAX_AGE_MS = 14 * 24 * 60 * 60 * 1000;
const FUTURE_TOLERANCE_MS = 24 * 60 * 60 * 1000;

/** Clave de almacenamiento. Devuelve null si falta un dato o contiene espacios. */
export function buildDraftKey({ userId, scope, id, variant } = {}) {
  const parts = [userId, scope, id];
  if (variant !== undefined && variant !== null && variant !== "") parts.push(variant);
  const clean = parts.map((p) => (p === undefined || p === null ? "" : String(p)));
  if (clean.slice(0, 3).some((p) => p === "")) return null;
  if (clean.some((p) => /\s/.test(p))) return null;
  return `decom:draft:v${DRAFT_VERSION}:${clean.join(":")}`;
}

/** true si algún campo tiene texto real (ignora espacios). */
export function hasContent(fields) {
  if (!fields || typeof fields !== "object") return false;
  return Object.values(fields).some((v) => typeof v === "string" && v.trim() !== "");
}

export function serializeDraft(fields, now = Date.now()) {
  return JSON.stringify({ v: DRAFT_VERSION, savedAt: now, fields });
}

/** Lee un borrador guardado. Devuelve { fields, savedAt } o null si no sirve. */
export function parseDraft(raw, now = Date.now(), maxAgeMs = DEFAULT_MAX_AGE_MS) {
  if (typeof raw !== "string" || raw === "") return null;
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!data || typeof data !== "object" || data.v !== DRAFT_VERSION) return null;
  if (typeof data.savedAt !== "number" || !Number.isFinite(data.savedAt)) return null;
  if (!data.fields || typeof data.fields !== "object" || Array.isArray(data.fields)) return null;
  if (now - data.savedAt > maxAgeMs) return null;
  if (data.savedAt - now > FUTURE_TOLERANCE_MS) return null;
  return { fields: data.fields, savedAt: data.savedAt };
}

const norm = (v) => (typeof v === "string" ? v.trim() : "");

/**
 * Decide si hay que ofrecer restaurar el borrador local.
 * "offer" solo si el local tiene contenido y difiere (ignorando espacios al borde) del servidor.
 */
export function planRestore(local, server) {
  if (!local || !hasContent(local.fields)) return "none";
  const keys = new Set([...Object.keys(local.fields), ...Object.keys(server ?? {})]);
  for (const k of keys) {
    if (norm(local.fields[k]) !== norm(server?.[k])) return "offer";
  }
  return "none";
}

/** "hace un momento", "hace 5 minutos", "hace 2 horas", "hace 3 días". */
export function formatSavedAgo(savedAt, now = Date.now()) {
  const diff = Math.max(0, now - savedAt);
  const min = Math.floor(diff / 60000);
  if (min < 1) return "hace un momento";
  if (min < 60) return `hace ${min} ${min === 1 ? "minuto" : "minutos"}`;
  const h = Math.floor(min / 60);
  if (h < 24) return `hace ${h} ${h === 1 ? "hora" : "horas"}`;
  const d = Math.floor(h / 24);
  return `hace ${d} ${d === 1 ? "día" : "días"}`;
}

/**
 * Almacén de borradores. `getStorage` devuelve un objeto tipo Storage (o null si no hay).
 * Ninguna operación lanza: si el navegador bloquea el almacenamiento, simplemente no guarda.
 */
export function createDraftStore(getStorage, options = {}) {
  const maxAge = options.maxAgeMs ?? DEFAULT_MAX_AGE_MS;
  const storage = () => {
    try {
      return getStorage?.() ?? null;
    } catch {
      return null;
    }
  };
  return {
    load(key, now = Date.now()) {
      const s = storage();
      if (!s || !key) return null;
      try {
        const raw = s.getItem(key);
        if (raw === null || raw === undefined) return null;
        const parsed = parseDraft(raw, now, maxAge);
        if (!parsed) s.removeItem(key); // dañado, de otra versión o vencido
        return parsed;
      } catch {
        return null;
      }
    },
    save(key, fields, now = Date.now()) {
      const s = storage();
      if (!s || !key) return false;
      try {
        if (!hasContent(fields)) {
          s.removeItem(key); // texto vacío: no vale la pena guardar
          return false;
        }
        s.setItem(key, serializeDraft(fields, now));
        return true;
      } catch {
        return false;
      }
    },
    clear(key) {
      const s = storage();
      if (!s || !key) return;
      try {
        s.removeItem(key);
      } catch {
        /* nada que hacer */
      }
    },
  };
}
