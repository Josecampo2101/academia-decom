// Reglas de la puerta de aceptación de datos (puras, probadas con node:test).

export const CONSENT_PATH = "/dashboard/aviso-de-datos";

/** Pantallas que siempre se pueden abrir, aunque falte aceptar el aviso. */
const EXEMPT_PATHS = [CONSENT_PATH, "/dashboard/ayuda"];

/** ¿Hay que llevar a la persona al aviso? Solo dentro del panel y fuera de las pantallas libres. */
export function shouldRedirectToConsent(pathname) {
  const path = String(pathname ?? "").replace(/\/+$/, "");
  if (path !== "/dashboard" && !path.startsWith("/dashboard/")) return false;
  return !EXEMPT_PATHS.some((exempt) => path === exempt || path.startsWith(`${exempt}/`));
}

/** Decide con la respuesta de la base: solo bloquea si se exige y aún no aceptó. Ante dudas, no bloquea. */
export function mustAcceptConsent(status) {
  return Boolean(status && status.required === true && status.accepted === false);
}
