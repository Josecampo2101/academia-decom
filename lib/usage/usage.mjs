// Registro de uso de la plataforma (lado del navegador): reglas puras, probadas con node:test.
// Se mide SOLO el tiempo ACTIVO en cada pantalla (pestaña visible y con actividad reciente).
// No se guarda qué escribe o responde la persona: solo ruta, segundos y hora (la base limpia la ruta otra vez).

/** Tiempo sin tocar nada (ratón, teclado, desplazamiento o toque) a partir del cual se deja de contar. */
export const IDLE_LIMIT_MS = 5 * 60 * 1000;

/** Cuánto se recuerda en la pestaña si el registro está encendido (para enterarse de un cambio sin recargar siempre). */
export const ENABLED_CACHE_TTL_MS = 15 * 60 * 1000;

/** Menos de esto es un parpadeo (cambio rápido de pantalla): no se envía. */
export const MIN_SECONDS_TO_REPORT = 2;

/** Tope por visita que acepta la base (30 minutos). */
export const MAX_SECONDS_PER_VISIT = 1800;

/** Solo se registran pantallas del panel. */
export function isTrackablePath(pathname) {
  return typeof pathname === "string" && /^\/dashboard(\/|$)/.test(pathname);
}

/** Segundos enteros listos para enviar, o 0 si no vale la pena enviarlos. */
export function secondsToReport(rawSeconds) {
  const n = Math.round(Number(rawSeconds));
  if (!Number.isFinite(n) || n < MIN_SECONDS_TO_REPORT) return 0;
  return Math.min(n, MAX_SECONDS_PER_VISIT);
}

/** Cronómetro de tiempo activo. El reloj se inyecta para poder probarlo. */
export function createActiveTimer(now = () => Date.now()) {
  let startedAt = null;
  let accumulatedMs = 0;
  return {
    /** Empieza (o sigue) contando. */
    start() {
      if (startedAt === null) startedAt = now();
    },
    /** Deja de contar y suma lo transcurrido. */
    pause() {
      if (startedAt !== null) {
        accumulatedMs += Math.max(0, now() - startedAt);
        startedAt = null;
      }
    },
    /** Segundos activos hasta ahora (sin detener el conteo). */
    seconds() {
      const live = startedAt === null ? 0 : Math.max(0, now() - startedAt);
      return Math.round((accumulatedMs + live) / 1000);
    },
    /** Pone el contador en cero; si estaba contando, sigue contando desde ahora. */
    reset() {
      accumulatedMs = 0;
      if (startedAt !== null) startedAt = now();
    },
    isRunning() {
      return startedAt !== null;
    },
  };
}

/** Lee si el registro está encendido desde la caché de la pestaña (null = no se sabe o venció). Nunca lanza. */
export function readEnabledCache(storage, key, now = Date.now(), ttlMs = ENABLED_CACHE_TTL_MS) {
  try {
    const raw = storage?.getItem(key);
    if (!raw) return null;
    const entry = JSON.parse(raw);
    if (!entry || typeof entry.t !== "number" || typeof entry.v !== "boolean") return null;
    if (now - entry.t > ttlMs || now - entry.t < 0) return null;
    return entry.v;
  } catch {
    return null;
  }
}

/** Guarda si el registro está encendido. Nunca lanza. */
export function writeEnabledCache(storage, key, value, now = Date.now()) {
  try {
    storage?.setItem(key, JSON.stringify({ t: now, v: value === true }));
  } catch {
    // Sin almacenamiento: simplemente se vuelve a preguntar.
  }
}

/** Identificador de la sesión del navegador (solo agrupa visitas; no identifica a la persona ni el equipo). */
export function ensureSessionId(storage, key, makeId) {
  try {
    const current = storage?.getItem(key);
    if (
      current &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(current)
    ) {
      return current;
    }
    const fresh = makeId();
    storage?.setItem(key, fresh);
    return fresh;
  } catch {
    return makeId();
  }
}
