// Reglas de la puerta de la inducción (puras, probadas con node:test).

export const WELCOME_PATH = "/dashboard/bienvenida";

/** Pantallas que siempre se pueden abrir, aunque falte ver la inducción. */
// El aviso de datos (T35) también es libre: si falta aceptarlo se atiende primero.
const EXEMPT_PATHS = [WELCOME_PATH, "/dashboard/ayuda", "/dashboard/aviso-de-datos"];

/**
 * ¿Hay que llevar a la persona a la bienvenida? Solo dentro del panel y fuera de las pantallas libres.
 * La decisión de si le toca inducción (hay videos publicados sin ver) se toma aparte.
 */
export function shouldRedirectToWelcome(pathname) {
  const path = String(pathname ?? "").replace(/\/+$/, "");
  if (path !== "/dashboard" && !path.startsWith("/dashboard/")) return false;
  return !EXEMPT_PATHS.some((exempt) => path === exempt || path.startsWith(`${exempt}/`));
}
