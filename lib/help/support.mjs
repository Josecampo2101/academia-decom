// Canal único de soporte de la Escuela de Comunicadores D34 (T38).
// Decisión del 20 dic 2026: todas las dudas de soporte llegan al correo del Distrito 34.
// Si algún día cambia el canal, se cambia solo aquí.

/** Correo oficial de soporte. */
export const SUPPORT_EMAIL = "rsdistrito34@gmail.com";

/** Nombre visible del canal de soporte. */
export const SUPPORT_NAME = "Soporte del Distrito 34";

/**
 * Arma un enlace «mailto:» al correo de soporte con asunto y, si se da, un cuerpo
 * de ejemplo que guía a la persona a contar qué pasó.
 * @param {string} [subject]
 * @param {string} [body]
 */
export function supportMailto(subject, body) {
  const params = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${SUPPORT_EMAIL}${params.length ? `?${params.join("&")}` : ""}`;
}

/**
 * Enlace para reportar un error: incluye el código de referencia en el asunto
 * para que el equipo lo encuentre en los registros.
 * @param {string} [digest]
 */
export function supportErrorMailto(digest) {
  const subject = digest
    ? `Escuela D34 · Error (código ${digest})`
    : "Escuela D34 · Error en la plataforma";
  const body =
    "Hola, tuve un problema en la Escuela de Comunicadores D34.\n\n" +
    "Qué estaba haciendo:\n\n" +
    "Qué mensaje apareció:\n\n" +
    (digest ? `Código de referencia: ${digest}\n` : "");
  return supportMailto(subject, body);
}
