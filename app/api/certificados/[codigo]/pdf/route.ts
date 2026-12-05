import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import QRCode from "qrcode";
import { CERTIFICATE_ISSUER_LONG } from "@/lib/certificates/issuer";
import {
  formatCertificateDate,
  normalizeCertificateCode,
  verifyCertificate,
} from "@/lib/certificates/verify";
import { IPUC_LOGO_PNG_BASE64 } from "@/lib/brand/ipuc-logo-pdf";

// PDF público del certificado: solo contiene lo mismo que la página de verificación (nombre abreviado).
// Un certificado revocado no se descarga. Diseño PROVISIONAL hasta decidir T30.
// Espacio reservado (T30): dos firmas a la derecha del QR. El logo de la IPUC ya está arriba a la izquierda.
// Cuando haya diseño y firmas finales, basta con reemplazar los bloques marcados «ESPACIO».

export async function GET(request: Request, { params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  const code = normalizeCertificateCode(codigo);
  const cert = await verifyCertificate(codigo);
  if (!code || !cert || cert.status !== "issued") {
    return new Response("Certificado no disponible", { status: 404 });
  }

  const site = (process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin).replace(
    /\/+$/,
    "",
  );
  const verifyUrl = `${site}/verificar/${code}`;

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

  const qrPng = await QRCode.toBuffer(verifyUrl, { margin: 1, width: 240 });
  const qr = await pdf.embedPng(qrPng);
  page.drawImage(qr, { x: 60, y: 60, width: 110, height: 110 });
  page.drawText("Verifica este certificado:", {
    x: 185,
    y: 140,
    size: 10,
    font: bold,
    color: gray,
  });
  page.drawText(verifyUrl, { x: 185, y: 124, size: 9, font: regular, color: gray });
  page.drawText(`Código: ${code}`, { x: 185, y: 108, size: 10, font: bold, color: gray });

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
