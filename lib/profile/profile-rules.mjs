// Reglas del perfil institucional (única fuente: pantalla de perfil, panel y proxy).

export const NAME_MIN = 3;
export const NAME_MAX = 120;
export const PHONE_MIN_DIGITS = 7;
export const PHONE_MAX_DIGITS = 15; // máximo internacional (E.164)

/** Quita espacios sobrantes y repetidos. */
export function cleanName(value) {
  return String(value ?? "")
    .trim()
    .replace(/\s+/g, " ");
}

/** Quita espacios sobrantes del teléfono (la validación está en validatePhone). */
export function cleanPhone(value) {
  return String(value ?? "")
    .trim()
    .replace(/\s+/g, " ");
}

const countDigits = (v) => String(v ?? "").replace(/\D/g, "").length;

/** @returns {string|null} mensaje de error en español, o null si es válido */
export function validateName(value) {
  const n = cleanName(value);
  if (n.length < NAME_MIN || n.length > NAME_MAX)
    return `Escribe tu nombre completo (entre ${NAME_MIN} y ${NAME_MAX} caracteres).`;
  return null;
}

/** @returns {string|null} */
export function validatePhone(value) {
  const p = cleanPhone(value);
  if (!/^[+\d\s().-]+$/.test(p) || /[a-zA-Z]/.test(p))
    return "El WhatsApp solo puede tener números, espacios y los signos + - ( ).";
  const d = countDigits(p);
  if (d < PHONE_MIN_DIGITS || d > PHONE_MAX_DIGITS)
    return `Escribe un número de WhatsApp válido (entre ${PHONE_MIN_DIGITS} y ${PHONE_MAX_DIGITS} dígitos, con indicativo si es de otro país).`;
  return null;
}

/** ¿El perfil ya tiene lo mínimo para usar la plataforma? (nombre y WhatsApp) */
export function isProfileComplete(profile) {
  if (!profile) return false;
  return (
    cleanName(profile.full_name).length >= NAME_MIN &&
    countDigits(profile.phone) >= PHONE_MIN_DIGITS
  );
}

/** Rutas desde las que se puede completar el perfil (no se redirigen a sí mismas). */
export function needsProfileRedirect(pathname, profile) {
  if (!pathname.startsWith("/dashboard")) return false;
  if (pathname === "/dashboard/perfil" || pathname.startsWith("/dashboard/perfil/")) return false;
  return !isProfileComplete(profile);
}
