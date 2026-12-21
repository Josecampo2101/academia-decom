/** Quién emite los certificados. Se usa en el PDF y en la página pública de verificación. */
export const CERTIFICATE_ISSUER = "DECOM · Distrito 34";
export const CERTIFICATE_ISSUER_LONG = "DECOM · Distrito 34 · IPUC";

/**
 * Firmas del certificado (T30). Mientras no se definan quiénes firman, el PDF muestra la línea con
 * «Nombre de quien firma» y el cargo. Para poner las firmas reales, cambia name y role aquí.
 */
export const CERTIFICATE_SIGNERS: ReadonlyArray<{ name: string; role: string }> = [
  { name: "Nombre de quien firma", role: "Coordinación general DECOM · Distrito 34" },
  { name: "Nombre de quien firma", role: "Supervisión · Distrito 34" },
];
