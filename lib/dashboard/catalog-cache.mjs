// Caché corta del catálogo de formación (cursos, módulos y lecciones) en la sesión del navegador.
// Por qué: ese catálogo casi no cambia y cada lectura pasa por políticas de seguridad costosas en la base.
// v2 (21 dic 2026): el catálogo incluye el código del curso (tarjetas coleccionables).
// Reglas: es solo una ayuda. Si el almacenamiento falla, está lleno o el dato está vencido o dañado,
// se ignora y se consulta la base como siempre. NUNCA se guarda el progreso del estudiante.

export const CATALOG_TTL_MS = 5 * 60 * 1000;

/** Clave por usuario y por el conjunto de cursos matriculados (si cambia la matrícula, cambia la clave). */
export function catalogKey(userId, courseIds) {
  const ids = [...new Set(courseIds ?? [])].map(String).sort();
  return `decom-catalogo-v2:${userId}:${ids.join(",")}`;
}

/** Devuelve el valor guardado o null si no existe, está vencido o es inválido. Nunca lanza. */
export function readCatalogCache(storage, key, now = Date.now(), ttlMs = CATALOG_TTL_MS) {
  try {
    const raw = storage?.getItem(key);
    if (!raw) return null;
    const entry = JSON.parse(raw);
    if (!entry || typeof entry.t !== "number" || entry.v === undefined || entry.v === null)
      return null;
    if (now - entry.t > ttlMs || now - entry.t < 0) return null;
    return entry.v;
  } catch {
    return null;
  }
}

/** Guarda el valor con su hora. Devuelve false si no se pudo (almacenamiento lleno o bloqueado). Nunca lanza. */
export function writeCatalogCache(storage, key, value, now = Date.now()) {
  try {
    if (!storage) return false;
    storage.setItem(key, JSON.stringify({ t: now, v: value }));
    return true;
  } catch {
    return false;
  }
}
