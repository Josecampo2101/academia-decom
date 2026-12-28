/** Quién emite los certificados. Se usa en el PDF y en la página pública de verificación. */
export const CERTIFICATE_ISSUER = "DECOM · Distrito 34";
export const CERTIFICATE_ISSUER_LONG = "DECOM · Distrito 34 · IPUC";

/**
 * Quiénes firman el certificado (T30). Con una sola firma, el PDF la centra; con dos, las pone
 * lado a lado. Para cambiar o agregar una firma, edita name y role aquí (máximo dos).
 */
export const CERTIFICATE_SIGNERS: ReadonlyArray<{ name: string; role: string }> = [
  { name: "Pastor Javier Torres", role: "Coordinador general DECOM · Distrito 34" },
];
