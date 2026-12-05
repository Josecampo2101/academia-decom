import { createAdminClient } from "@/lib/supabase/admin";
import { isNotificationStateCompatible } from "@/lib/invitations/notifications.mjs";
import { MAIL_CONFIG_ERROR, resolveMailConfig, sendMail } from "@/lib/invitations/mailer.mjs";

type ClaimedNotification = {
  notification_id: string;
  invitation_request_id: string;
  notification_type:
    "request_received" | "request_approved" | "request_rejected" | "request_admin_alert";
  recipient_email: string;
  attempt_number: number;
};

type RequestRecord = {
  id: string;
  full_name: string;
  email: string;
  status: "pending" | "approved" | "rejected";
  decision_note: string | null;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

type AdminClient = ReturnType<typeof createAdminClient>;
type MailConfig = NonNullable<ReturnType<typeof resolveMailConfig>>;

const MAX_ALERT_RECIPIENTS = 25;

/**
 * Aviso interno: una solicitud nueva llegó. Va a los coordinadores del distrito de la invitación y a los
 * administradores nacionales. Solo lleva nombre, congregación y rol pedido; el resto se ve en el panel.
 * Devuelve un identificador para la cola (el del primer envío, o «sin-destinatarios»).
 */
async function sendAdminAlert(
  supabase: AdminClient,
  mailConfig: MailConfig,
  record: RequestRecord,
  appUrl: string,
  notificationId: string,
) {
  const { data: details } = await supabase
    .from("invitation_requests")
    .select("invitation_id, requested_congregation_id, requested_role_id")
    .eq("id", record.id)
    .maybeSingle();
  if (!details) throw new Error("No se encontró la solicitud para el aviso interno.");

  const [{ data: invitation }, { data: congregation }, { data: requestedRole }, { data: roles }] =
    await Promise.all([
      supabase
        .from("invitations")
        .select("district_id")
        .eq("id", details.invitation_id)
        .maybeSingle(),
      details.requested_congregation_id
        ? supabase
            .from("congregations")
            .select("name")
            .eq("id", details.requested_congregation_id)
            .maybeSingle()
        : Promise.resolve({ data: null }),
      details.requested_role_id
        ? supabase.from("roles").select("name").eq("id", details.requested_role_id).maybeSingle()
        : Promise.resolve({ data: null }),
      supabase
        .from("roles")
        .select("id, role_key")
        .in("role_key", ["district_coordinator", "national_admin"]),
    ]);

  const districtId = invitation?.district_id ?? null;
  const roleKeyById = new Map((roles ?? []).map((role) => [role.id, role.role_key]));
  const { data: assignments } = roleKeyById.size
    ? await supabase
        .from("user_role_assignments")
        .select("user_id, role_id, district_id")
        .in("role_id", [...roleKeyById.keys()])
    : { data: [] };

  const recipientIds = new Set<string>();
  for (const assignment of assignments ?? []) {
    const key = roleKeyById.get(assignment.role_id);
    const national = key === "national_admin" && !assignment.district_id;
    const district =
      key === "district_coordinator" &&
      districtId !== null &&
      assignment.district_id === districtId;
    if (national || district) recipientIds.add(assignment.user_id);
  }

  const emails: string[] = [];
  for (const userId of [...recipientIds].slice(0, MAX_ALERT_RECIPIENTS)) {
    const { data: userData } = await supabase.auth.admin.getUserById(userId);
    const address = userData.user?.email?.trim().toLowerCase();
    if (address) emails.push(address);
  }
  if (emails.length === 0) return "sin-destinatarios";

  const email = buildAdminAlertEmail(
    record,
    congregation?.name ?? "No indicada",
    requestedRole?.name ?? "Integrante",
    appUrl,
  );

  let firstId: string | null = null;
  let failures = 0;
  for (const to of emails) {
    try {
      const id = await sendMail(mailConfig, {
        to,
        subject: email.subject,
        html: email.html,
        idempotencyKey: `academia-decom/invitation-notification/${notificationId}/${to}`,
      });
      firstId = firstId ?? id;
    } catch {
      failures += 1;
    }
  }
  // Si nadie recibió el aviso se reintenta; si al menos uno lo recibió, la cola lo da por enviado.
  if (firstId === null) {
    throw new Error(`No se pudo enviar el aviso interno a ${failures} destinatario(s).`);
  }
  return firstId;
}

function buildAdminAlertEmail(
  request: RequestRecord,
  congregationName: string,
  roleName: string,
  appUrl: string,
) {
  const name = escapeHtml(request.full_name || "Una persona");
  const link = escapeHtml(new URL("/dashboard/invitaciones", appUrl).toString());
  return {
    subject: `Nueva solicitud de ingreso: ${request.full_name || "persona nueva"}`,
    html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#102D4D">
      <div style="background:#102D4D;padding:24px;border-radius:16px 16px 0 0;color:white">
        <p style="margin:0;color:#55D1C4;font-size:12px;letter-spacing:2px;font-weight:bold">ESCUELA DE COMUNICADORES D34</p>
        <h1 style="margin:12px 0 0;font-size:22px">Nueva solicitud de ingreso</h1>
      </div>
      <div style="padding:24px;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 16px 16px">
        <p><strong>${name}</strong> pidió unirse a la escuela.</p>
        <p style="margin:0">Congregación: <strong>${escapeHtml(congregationName)}</strong></p>
        <p style="margin:4px 0 0">Rol solicitado: <strong>${escapeHtml(roleName)}</strong></p>
        <p style="margin:24px 0">
          <a href="${link}" style="display:inline-block;background:#087DB5;color:white;text-decoration:none;padding:14px 22px;border-radius:10px;font-weight:bold">Revisar solicitud</a>
        </p>
        <p style="font-size:12px;color:#64748b;word-break:break-all">Si el botón no funciona, copia este enlace: ${link}</p>
      </div>
    </div>`,
  };
}

function buildEmail(notification: ClaimedNotification, request: RequestRecord, appUrl: string) {
  const name = escapeHtml(request.full_name || "integrante");
  const brand = "Escuela de Comunicadores D34";
  // Logo blanco alojado en la propia plataforma (algunos programas de correo piden permiso para mostrar imágenes).
  const logoHtml = `<img src="${escapeHtml(appUrl)}/brand/ipuc-blanco-compacto.png" alt="IPUC" width="88" style="display:block;height:auto;margin:0 0 16px">`;

  if (notification.notification_type === "request_received") {
    return {
      subject: "Recibimos tu solicitud — Escuela de Comunicadores D34",
      html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#102D4D">
        <div style="background:#102D4D;padding:28px;border-radius:16px 16px 0 0;color:white">
          ${logoHtml}
          <p style="margin:0;color:#55D1C4;font-size:12px;letter-spacing:2px;font-weight:bold">ESCUELA DE COMUNICADORES D34</p>
          <h1 style="margin:14px 0 0;font-size:24px">Solicitud recibida</h1>
        </div>
        <div style="padding:28px;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 16px 16px">
          <p>Hola, <strong>${name}</strong>.</p>
          <p>Hemos recibido tu solicitud de vinculación a ${brand}. Nuestro equipo administrativo revisará la información.</p>
          <p>Te enviaremos otro correo cuando exista una decisión. Por ahora no necesitas realizar ninguna otra acción.</p>
          <p style="color:#64748b;font-size:12px;margin-top:28px">Este mensaje confirma la recepción de tu solicitud; no significa que tu cuenta ya esté aprobada o activa.</p>
        </div>
      </div>`,
    };
  }

  if (notification.notification_type === "request_approved") {
    const activationUrl = new URL("/activar", appUrl);
    activationUrl.searchParams.set("request_id", request.id);
    const link = escapeHtml(activationUrl.toString());

    return {
      subject: "Tu solicitud fue aprobada — Escuela de Comunicadores D34",
      html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#102D4D">
        <div style="background:#102D4D;padding:28px;border-radius:16px 16px 0 0;color:white">
          ${logoHtml}
          <p style="margin:0;color:#55D1C4;font-size:12px;letter-spacing:2px;font-weight:bold">ESCUELA DE COMUNICADORES D34</p>
          <h1 style="margin:14px 0 0;font-size:24px">¡Tu solicitud fue aprobada!</h1>
        </div>
        <div style="padding:28px;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 16px 16px">
          <p>Hola, <strong>${name}</strong>.</p>
          <p>La administración aprobó tu solicitud de vinculación. Para continuar, crea tu cuenta con este mismo correo o inicia sesión si ya tienes una.</p>
          <p style="margin:28px 0">
            <a href="${link}" style="display:inline-block;background:#087DB5;color:white;text-decoration:none;padding:14px 22px;border-radius:10px;font-weight:bold">Activar mi cuenta</a>
          </p>
          <p style="font-size:13px;color:#64748b">El enlace te llevará al proceso de activación. La cuenta se habilitará después de verificar tu correo y completar el proceso.</p>
          <p style="font-size:12px;color:#64748b;word-break:break-all">Si el botón no funciona, copia este enlace: ${link}</p>
        </div>
      </div>`,
    };
  }

  const note = request.decision_note?.trim();
  return {
    subject: "Actualización de tu solicitud — Escuela de Comunicadores D34",
    html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#102D4D">
      <div style="background:#102D4D;padding:28px;border-radius:16px 16px 0 0;color:white">
        ${logoHtml}
        <p style="margin:0;color:#55D1C4;font-size:12px;letter-spacing:2px;font-weight:bold">ESCUELA DE COMUNICADORES D34</p>
        <h1 style="margin:14px 0 0;font-size:24px">Actualización de solicitud</h1>
      </div>
      <div style="padding:28px;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 16px 16px">
        <p>Hola, <strong>${name}</strong>.</p>
        <p>Después de revisar tu solicitud, la administración no pudo aprobarla en esta ocasión.</p>
        ${note ? `<div style="background:#f8fafc;border-left:4px solid #087DB5;padding:14px;margin:20px 0"><strong>Observación:</strong><p style="margin:8px 0 0;white-space:pre-wrap">${escapeHtml(note)}</p></div>` : ""}
        <p>Si necesitas aclarar la decisión, comunícate con la administración de tu distrito.</p>
      </div>
    </div>`,
  };
}

/**
 * Reclama y envia las notificaciones pendientes (maximo 10 por llamada).
 * La usan el cron (respaldo/reintentos) y los puntos donde nace una notificacion
 * (solicitud recibida, aprobada, rechazada) para que el correo salga en segundos.
 */
export async function processPendingNotifications(): Promise<{
  status: number;
  body: Record<string, unknown>;
}> {
  const mailConfig = resolveMailConfig(process.env);
  const appUrl = process.env.APP_URL;

  if (!mailConfig || !appUrl) {
    return { status: 503, body: { error: MAIL_CONFIG_ERROR } };
  }

  let parsedAppUrl: URL;
  try {
    parsedAppUrl = new URL(appUrl);
    if (parsedAppUrl.protocol !== "https:" && parsedAppUrl.hostname !== "localhost") {
      return { status: 503, body: { error: "APP_URL debe utilizar HTTPS." } };
    }
  } catch {
    return { status: 503, body: { error: "APP_URL no es una URL válida." } };
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase.rpc("claim_invitation_notifications", {
    p_batch_size: 10,
  });

  if (error) {
    return {
      status: 503,
      body: { error: "No fue posible reclamar las notificaciones pendientes." },
    };
  }

  const claimed = (data ?? []) as ClaimedNotification[];
  const results: Array<{ id: string; status: "sent" | "failed" }> = [];

  for (const notification of claimed) {
    try {
      const { data: requestRecord, error: requestError } = await supabase
        .from("invitation_requests")
        .select("id, full_name, email, status, decision_note")
        .eq("id", notification.invitation_request_id)
        .maybeSingle();

      if (requestError || !requestRecord) {
        throw new Error("No se encontró la solicitud asociada a la notificación.");
      }

      const record = requestRecord as RequestRecord;
      if (!isNotificationStateCompatible(notification.notification_type, record.status)) {
        throw new Error("El estado de la solicitud no coincide con la notificación.");
      }

      let providerMessageId: string;
      if (notification.notification_type === "request_admin_alert") {
        providerMessageId = await sendAdminAlert(
          supabase,
          mailConfig,
          record,
          parsedAppUrl.toString(),
          notification.notification_id,
        );
      } else {
        if (record.email.toLowerCase() !== notification.recipient_email.toLowerCase()) {
          throw new Error("El destinatario no coincide con el correo de la solicitud.");
        }

        const email = buildEmail(notification, record, parsedAppUrl.toString());
        providerMessageId = await sendMail(mailConfig, {
          to: notification.recipient_email,
          subject: email.subject,
          html: email.html,
          idempotencyKey: `academia-decom/invitation-notification/${notification.notification_id}`,
        });
      }

      const { error: updateError } = await supabase
        .from("invitation_notifications")
        .update({
          status: "sent",
          provider_message_id: providerMessageId,
          sent_at: new Date().toISOString(),
          processing_started_at: null,
          error_message: null,
          updated_at: new Date().toISOString(),
        })
        .eq("id", notification.notification_id)
        .eq("status", "processing");

      if (updateError) {
        // El proveedor ya aceptó el correo. Dejar que la recuperación de
        // procesos atascados vuelva a reclamarlo (con Resend, usando la misma clave idempotente).
        throw new Error("El correo fue aceptado, pero no se pudo actualizar la cola.");
      }

      results.push({ id: notification.notification_id, status: "sent" });
    } catch (error) {
      const message = error instanceof Error ? error.message.slice(0, 900) : "Error desconocido";
      const delayMinutes = Math.min(60 * 24, 5 * 2 ** Math.max(0, notification.attempt_number - 1));

      await supabase
        .from("invitation_notifications")
        .update({
          status: "failed",
          error_message: message,
          next_attempt_at: new Date(Date.now() + delayMinutes * 60_000).toISOString(),
          processing_started_at: null,
          updated_at: new Date().toISOString(),
        })
        .eq("id", notification.notification_id)
        .eq("status", "processing");

      results.push({ id: notification.notification_id, status: "failed" });
    }
  }

  return {
    status: 200,
    body: {
      claimed: claimed.length,
      sent: results.filter((item) => item.status === "sent").length,
      failed: results.filter((item) => item.status === "failed").length,
      results,
    },
  };
}
