import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { CERTIFICATE_ISSUER_LONG } from "@/lib/certificates/issuer";
import { formatCertificateDate, normalizeCertificateCode } from "@/lib/certificates/format";
import { createClient } from "@/lib/supabase/server";
import { IPUC_LOGO_PNG_BASE64 } from "@/lib/brand/ipuc-logo-pdf";

// PDF del certificado: solo lo descarga quien tiene sesión y puede verlo (la propia persona, o la administración
// nacional / coordinación del distrito); la base lo decide con sus políticas de acceso. Un certificado revocado no se descarga. Diseño PROVISIONAL hasta decidir T30.
// Espacio reservado (T30): dos firmas en la parte inferior. El logo de la IPUC ya está arriba a la izquierda.
// Cuando haya diseño y firmas finales, basta con reemplazar los bloques marcados «ESPACIO».

type CertificateRow = {
  holder_name: string;
  course_title: string;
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
    .select("holder_name,course_title,issued_at,status")
    .eq("code", code)
    .maybeSingle();
  if (error || !row || row.status !== "issued") {
    return new Response("Certificado no disponible", { status: 404 });
  }
  const cert = { holder: row.holder_name, course: row.course_title, issuedAt: row.issued_at };

  const pdf = await PDFDocument.create();
  const page = pdf.addPage([842, 595]); // A4 horizontal
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const blue = rgb(0.1, 0.25, 0.55);
  const gray = rgb(0.35, 0.35, 0.35);

  const center = (text: string, y: number, size: number, font = regular, color = rgb(0, 0, 0)) => {
    const width = font.widthOfTextAtSize(text, size);
    page.drawText(text, { x: (842 - width) / 2, y, size, font, color });
  };

  page.drawRectangle({ x: 24, y: 24, width: 794, height: 547, borderColor: blue, borderWidth: 3 });
  // Logo de la IPUC arriba a la izquierda (≈ 90 × 62 pt).
  const logo = await pdf.embedPng(Buffer.from(IPUC_LOGO_PNG_BASE64, "base64"));
  page.drawImage(logo, { x: 48, y: 595 - 48 - 62, width: 90, height: 62 });
  center("ESCUELA DE COMUNICADORES D34 · IPUC", 510, 14, bold, blue);
  center("Certificado de aprobación", 460, 34, bold);
  center("Se certifica que", 410, 14, regular, gray);
  center(cert.holder, 365, 30, bold, blue);
  center("aprobó satisfactoriamente el curso", 325, 14, regular, gray);
  center(cert.course, 288, 24, bold);
  center(`Emitido el ${formatCertificateDate(cert.issuedAt)}`, 245, 13, regular, gray);
  center(`Emitido por ${CERTIFICATE_ISSUER_LONG}`, 225, 13, bold, blue);

  page.drawText(`Código: ${code}`, { x: 60, y: 60, size: 10, font: bold, color: gray });

  // ESPACIO FIRMAS: dos líneas con su rótulo; el nombre y el cargo se completan cuando se definan.
  const signatureLine = (x: number, label: string) => {
    page.drawLine({
      start: { x, y: 120 },
      end: { x: x + 190, y: 120 },
      thickness: 0.8,
      color: gray,
    });
    const width = regular.widthOfTextAtSize(label, 9);
    page.drawText(label, { x: x + (190 - width) / 2, y: 106, size: 9, font: regular, color: gray });
  };
  signatureLine(430, "Firma · Nombre y cargo");
  signatureLine(630, "Firma · Nombre y cargo");

  const bytes = await pdf.save();
  return new Response(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="certificado-${code}.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
