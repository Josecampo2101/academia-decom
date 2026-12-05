/** Normaliza el código escrito por una persona (mayúsculas, sin espacios). Devuelve "" si no tiene forma válida. */
export function normalizeCertificateCode(raw: string): string {
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return "";
  }
  const code = decoded.trim().toUpperCase();
  return /^[A-Z0-9]{8,32}$/.test(code) ? code : "";
}

/** Fecha larga en español, en hora de Colombia. */
export function formatCertificateDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Bogota",
  });
}
