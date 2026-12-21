import { normalizeCertificateCode } from "@/lib/certificates/format";
import { renderCertificatePdf } from "@/lib/certificates/render-pdf";
import { createClient } from "@/lib/supabase/server";

// PDF del certificado: solo lo descarga quien tiene sesión y puede verlo (la propia persona, o la administración
// nacional / coordinación del distrito); la base lo decide con sus políticas de acceso. Un certificado revocado no se descarga.
// Diseño (T30, 20 dic 2026): opción A «Clásico institucional», en lib/certificates/render-pdf.ts.
// Las firmas (nombre y cargo) se cambian en lib/certificates/issuer.ts → CERTIFICATE_SIGNERS.

type CertificateRow = {
  holder_name: string;
  course_title: string;
  course_id: string | null;
  issued_at: string;
  status: "issued" | "revoked";
};

export async function GET(_request: Request, { params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  const code = normalizeCertificateCode(codigo);
  if (!code) return new Response("Certificado no disponible", { status: 404 });

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return new Response("Inicia sesión para descargar el certificado", { status: 401 });

  // La tabla de certificados aún no está en los tipos generados: tipado suelto solo aquí.
  const loose = supabase as unknown as {
    from: (table: string) => {
      select: (cols: string) => {
        eq: (
          col: string,
          value: string,
        ) => { maybeSingle: () => PromiseLike<{ data: CertificateRow | null; error: unknown }> };
      };
    };
  };
  const { data: row, error } = await loose
    .from("certificates")
    .select("holder_name,course_title,course_id,issued_at,status")
    .eq("code", code)
    .maybeSingle();
  if (error || !row || row.status !== "issued") {
    return new Response("Certificado no disponible", { status: 404 });
  }
  // Nivel del curso (opcional): si no se puede leer, el certificado sale sin esa línea.
  let level: string | null = null;
  if (row.course_id) {
    const { data: course } = await supabase
      .from("courses")
      .select("level")
      .eq("id", row.course_id)
      .maybeSingle();
    level = (course as { level?: string | null } | null)?.level ?? null;
  }

  const bytes = await renderCertificatePdf({
    code,
    holder: row.holder_name,
    course: row.course_title,
    level,
    issuedAt: row.issued_at,
  });
  return new Response(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="certificado-${code}.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
