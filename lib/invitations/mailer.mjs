// Proveedor de correo para las notificaciones de invitaciones.
// Prioridad: Gmail (GMAIL_USER + GMAIL_APP_PASSWORD) y, si no está configurado, Resend (RESEND_API_KEY + RESEND_FROM_EMAIL).
import nodemailer from "nodemailer";

const SENDER_NAME = "Escuela DECOM";

/** Decide qué proveedor usar según las variables de entorno. Devuelve null si no hay ninguno completo. */
export function resolveMailConfig(env) {
  const gmailUser = (env.GMAIL_USER ?? "").trim();
  // Google muestra la clave de aplicación en 4 grupos con espacios: se aceptan y se quitan.
  const gmailPassword = (env.GMAIL_APP_PASSWORD ?? "").replace(/\s+/g, "");
  if (gmailUser && gmailPassword) {
    return { provider: "gmail", user: gmailUser, password: gmailPassword };
  }
  const resendKey = (env.RESEND_API_KEY ?? "").trim();
  const resendFrom = (env.RESEND_FROM_EMAIL ?? "").trim();
  if (resendKey && resendFrom) {
    return { provider: "resend", apiKey: resendKey, from: resendFrom };
  }
  return null;
}

export const MAIL_CONFIG_ERROR =
  "Falta configurar el envío de correo: GMAIL_USER y GMAIL_APP_PASSWORD (o RESEND_API_KEY y RESEND_FROM_EMAIL) y APP_URL.";

let gmailTransport = null;
let gmailTransportKey = "";

function getGmailTransport(config) {
  const key = `${config.user}:${config.password}`;
  if (!gmailTransport || gmailTransportKey !== key) {
    gmailTransport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: config.user, pass: config.password },
      connectionTimeout: 15000,
      greetingTimeout: 15000,
      socketTimeout: 20000,
    });
    gmailTransportKey = key;
  }
  return gmailTransport;
}

/**
 * Versión de texto plano del HTML: los correos con solo HTML puntúan peor en los filtros de spam
 * y no se leen bien en clientes sencillos o con lector de pantalla. Los enlaces se conservan como "texto (URL)".
 */
export function htmlToText(html) {
  const decoded = String(html)
    .replace(/<a\s[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gis, (_m, href, label) => {
      const text = label.replace(/<[^>]+>/g, "").trim();
      return text && text !== href ? `${text}: ${href}` : href;
    })
    .replace(/<\/(p|div|h1|h2|h3|li|tr)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
  return decoded
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .filter((line, index, all) => line || (index > 0 && all[index - 1]))
    .join("\n")
    .trim();
}

/**
 * Envía un correo y devuelve el identificador del mensaje del proveedor.
 * Lanza un Error con un mensaje claro si el proveedor lo rechaza.
 */
export async function sendMail(config, { to, subject, html, idempotencyKey }) {
  if (config.provider === "gmail") {
    try {
      const info = await getGmailTransport(config).sendMail({
        from: `${SENDER_NAME} <${config.user}>`,
        to,
        subject,
        html,
        text: htmlToText(html),
      });
      if (!info.messageId) throw new Error("Gmail no devolvió el identificador del mensaje.");
      return info.messageId;
    } catch (error) {
      const detail = error instanceof Error ? error.message : "error del proveedor";
      throw new Error(`Gmail rechazó el envío: ${detail}`.slice(0, 900));
    }
  }

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify({ from: config.from, to: [to], subject, html, text: htmlToText(html) }),
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  const body = await resendResponse.json().catch(() => ({}));
  if (!resendResponse.ok || !body.id) {
    throw new Error(
      `Resend rechazó el envío (${resendResponse.status}): ${body.message ?? body.name ?? "error del proveedor"}`,
    );
  }
  return body.id;
}
