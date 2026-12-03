import { createClient } from "@/lib/supabase/server";

export type CertificateCheck = {
  holder: string;
  course: string;
  issuedAt: string;
  status: "issued" | "revoked";
  revokedAt: string | null;
};

/** Normaliza el código escrito por una persona (mayúsculas, sin espacios). Devuelve "" si no tiene forma válida. */
export function normalizeCertificateCode(raw: string): string {
  const code = decodeURIComponent(raw).trim().toUpperCase();
  return /^[A-Z0-9]{8,32}$/.test(code) ? code : "";
}

/**
 * Consulta pública (sin sesión) a la función `verify_certificate`: solo devuelve nombre abreviado,
 * curso, fecha y estado. Devuelve null si el código no existe o la consulta falla.
 * Los tipos generados aún no incluyen la función (migración pendiente), por eso el tipado suelto.
 */
export async function verifyCertificate(rawCode: string): Promise<CertificateCheck | null> {
  const code = normalizeCertificateCode(rawCode);
  if (!code) return null;
  try {
    const supabase = await createClient();
    type Row = {
      holder_name_masked: string;
      course_title: string;
      issued_at: string;
      status: "issued" | "revoked";
      revoked_at: string | null;
    };
    const loose = supabase as unknown as {
      rpc: (fn: string, args: object) => PromiseLike<{ data: Row[] | null; error: unknown }>;
    };
    const { data, error } = await loose.rpc("verify_certificate", { p_code: code });
    if (error || !data || data.length === 0) return null;
    const row = data[0];
    return {
      holder: row.holder_name_masked,
      course: row.course_title,
      issuedAt: row.issued_at,
      status: row.status,
      revokedAt: row.revoked_at,
    };
  } catch (error) {
    console.error("No fue posible verificar el certificado:", error);
    return null;
  }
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
