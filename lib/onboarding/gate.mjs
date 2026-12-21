// Reglas de la puerta de la inducción (puras, probadas con node:test).

export const WELCOME_PATH = "/dashboard/bienvenida";

/** Pantallas que siempre se pueden abrir, aunque falte ver la inducción. */
// El aviso de datos (T35) también es libre: si falta aceptarlo se atiende primero.
const EXEMPT_PATHS = [WELCOME_PATH, "/dashboard/ayuda"];

/**
 * ¿Hay que llevar a la persona a la bienvenida? Solo dentro del panel y fuera de las pantallas libres.
 * La decisión de si le toca inducción (hay videos publicados sin ver) se toma aparte.
 */
export function shouldRedirectToWelcome(pathname) {
  const path = String(pathname ?? "").replace(/\/+$/, "");
  if (path !== "/dashboard" && !path.startsWith("/dashboard/")) return false;
  return !EXEMPT_PATHS.some((exempt) => path === exempt || path.startsWith(`${exempt}/`));
}

/**
 * Cada cuánto se vuelve a consultar la inducción cuando la persona NO tenía pendientes.
 * Así, si se publican videos nuevos mientras la plataforma está abierta, aparecen al cambiar
 * de pantalla (sin recargar), pero sin consultar la base en cada clic.
 */
export const ONBOARDING_RECHECK_MS = 5 * 60 * 1000;

/**
 * ¿Hay que consultar la inducción al cambiar de pantalla?
 * - pending === null: aún no se sabe → sí.
 * - pending === true: sigue pendiente → sí, mientras la pantalla no sea libre.
 * - pending === false: no tenía pendientes → solo si pasó ONBOARDING_RECHECK_MS desde la última consulta.
 */
export function shouldCheckOnboarding(pending, lastCheckedAt, now, pathname) {
  if (pending === null) return true;
  if (pending === true) return shouldRedirectToWelcome(pathname);
  return !lastCheckedAt || now - lastCheckedAt >= ONBOARDING_RECHECK_MS;
}
