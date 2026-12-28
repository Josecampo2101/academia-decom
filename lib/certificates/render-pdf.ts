// T30 · Diseño A «Clásico institucional» del certificado (A4 horizontal, 842 × 595 pt).
// Doble marco azul IPUC y dorado, logo centrado, título y nombre con letra de estilo tradicional (Times),
// textos de apoyo en Helvetica. Solo usa fuentes estándar del PDF: no depende de archivos externos.
// Se separa de la ruta para poder generar un PDF de muestra sin base de datos.
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { IPUC_LOGO_PNG_BASE64 } from "../brand/ipuc-logo-pdf.ts";
import { formatCertificateDate } from "./format.ts";
import { CERTIFICATE_ISSUER_LONG, CERTIFICATE_SIGNERS } from "./issuer.ts";
import { fitFontSize, pdfSafeText, wrapLines } from "./pdf-layout.mjs";

export type CertificatePdfData = {
  code: string;
  holder: string;
  course: string;
  /** Nivel del curso, p. ej. «Nivel I · Fundamentos del comunicador cristiano». Opcional. */
  level?: string | null;
  issuedAt: string;
};

const W = 842;
const H = 595;
// Colores institucionales de la IPUC.
const NAVY = rgb(0, 0x33 / 255, 0x8d / 255); // #00338D
const GOLD = rgb(0xf0 / 255, 0xab / 255, 0); // #F0AB00
const INK = rgb(0x10 / 255, 0x2d / 255, 0x4d / 255); // #102D4D
const MUTED = rgb(0x5a / 255, 0x6b / 255, 0x7d / 255); // #5A6B7D
const BODY = rgb(0x3c / 255, 0x50 / 255, 0x68 / 255); // #3C5068
const PAPER = rgb(1, 0xfd / 255, 0xf7 / 255); // #FFFDF7

/** Texto centrado en la página. */
function center(page: PDFPage, text: string, y: number, size: number, font: PDFFont, color = INK) {
  const width = font.widthOfTextAtSize(text, size);
  page.drawText(text, { x: (W - width) / 2, y, size, font, color });
  return width;
}

/** Texto centrado con espacio entre letras (las fuentes estándar no lo traen): se dibuja letra por letra. */
function centerSpaced(
  page: PDFPage,
  text: string,
  y: number,
  size: number,
  font: PDFFont,
  spacing: number,
  color = NAVY,
) {
  const chars = [...text];
  const total =
    chars.reduce((s, c) => s + font.widthOfTextAtSize(c, size), 0) + spacing * (chars.length - 1);
  let x = (W - total) / 2;
  for (const c of chars) {
    page.drawText(c, { x, y, size, font, color });
    x += font.widthOfTextAtSize(c, size) + spacing;
  }
}

export async function renderCertificatePdf(data: CertificatePdfData): Promise<Uint8Array> {
  const holder = pdfSafeText(data.holder) || "Estudiante";
  const course = pdfSafeText(data.course);
  const level = pdfSafeText(data.level);
  const code = pdfSafeText(data.code);

  const pdf = await PDFDocument.create();
  pdf.setTitle(`Certificado · ${holder} · ${course}`);
  pdf.setAuthor(CERTIFICATE_ISSUER_LONG);
  pdf.setSubject("Escuela de Comunicadores D34");
  const page = pdf.addPage([W, H]);
  const sans = await pdf.embedFont(StandardFonts.Helvetica);
  const sansBold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const serifBold = await pdf.embedFont(StandardFonts.TimesRomanBold);
  const serifItalic = await pdf.embedFont(StandardFonts.TimesRomanItalic);

  // Fondo y doble marco.
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: PAPER });
  page.drawRectangle({
    x: 21.5,
    y: 21.5,
    width: W - 43,
    height: H - 43,
    borderColor: NAVY,
    borderWidth: 3,
  });
  page.drawRectangle({
    x: 29.5,
    y: 29.5,
    width: W - 59,
    height: H - 59,
    borderColor: GOLD,
    borderWidth: 1,
  });

  // Logo de la IPUC centrado arriba (proporción del PNG: 450 × 312).
  const logo = await pdf.embedPng(Buffer.from(IPUC_LOGO_PNG_BASE64, "base64"));
  const logoW = 86;
  const logoH = (logoW * 312) / 450;
  page.drawImage(logo, { x: (W - logoW) / 2, y: H - 58 - logoH, width: logoW, height: logoH });

  centerSpaced(page, "ESCUELA DE COMUNICADORES D34", 452, 11.5, sansBold, 3.4);
  center(page, "Certificado", 392, 50, serifBold, NAVY);
  center(page, "de aprobación otorgado a", 357, 16, serifItalic, MUTED);

  // Nombre: se achica si es muy largo; línea dorada debajo.
  const nameSize = fitFontSize((t, s) => serifBold.widthOfTextAtSize(t, s), holder, 38, 22, 620);
  const nameW = center(page, holder, 305, nameSize, serifBold, INK);
  const lineW = Math.max(440, nameW + 50);
  page.drawLine({
    start: { x: (W - lineW) / 2, y: 290 },
    end: { x: (W + lineW) / 2, y: 290 },
    thickness: 1.5,
    color: GOLD,
  });

  center(page, "por haber aprobado satisfactoriamente el curso", 258, 14, sans, BODY);
  const courseLines = wrapLines((t) => sansBold.widthOfTextAtSize(t, 14), course, 640, 2);
  let y = 237;
  for (const line of courseLines) {
    center(page, line, y, 14, sansBold, NAVY);
    y -= 19;
  }
  if (level) center(page, level, y - 2, 13, sans, BODY);

  // Firmas (T30): nombre y cargo vienen de CERTIFICATE_SIGNERS.
  const sigW = 190;
  const signers = CERTIFICATE_SIGNERS.slice(0, 2);
  // Una sola firma va centrada; dos, a los lados del centro.
  const xs = signers.length === 1 ? [(W - sigW) / 2] : [W / 2 - 25 - sigW, W / 2 + 25];
  signers.forEach((signer, i) => {
    const x = xs[i];
    page.drawLine({
      start: { x, y: 128 },
      end: { x: x + sigW, y: 128 },
      thickness: 0.8,
      color: MUTED,
    });
    const name = pdfSafeText(signer.name);
    const role = pdfSafeText(signer.role);
    const nw = sansBold.widthOfTextAtSize(name, 10.5);
    page.drawText(name, { x: x + (sigW - nw) / 2, y: 114, size: 10.5, font: sansBold, color: INK });
    const rs = fitFontSize((t, s) => sans.widthOfTextAtSize(t, s), role, 8.5, 6.5, sigW + 20);
    const rw = sans.widthOfTextAtSize(role, rs);
    page.drawText(role, { x: x + (sigW - rw) / 2, y: 102, size: rs, font: sans, color: MUTED });
  });

  // Pie: fecha y emisor a la izquierda, código a la derecha.
  const foot = `Expedido el ${formatCertificateDate(data.issuedAt)} · ${CERTIFICATE_ISSUER_LONG}`;
  page.drawText(pdfSafeText(foot), { x: 50, y: 48, size: 9, font: sans, color: MUTED });
  const codeText = `Código: ${code}`;
  const cw = sans.widthOfTextAtSize(codeText, 9);
  page.drawText(codeText, { x: W - 50 - cw, y: 48, size: 9, font: sans, color: MUTED });

  return pdf.save();
}
