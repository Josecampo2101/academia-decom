import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { processPendingNotifications } from "@/lib/invitations/process-notifications";

// Envia de inmediato las notificaciones en cola despues de aprobar o rechazar una solicitud.
// Solo para usuarios con sesion; no devuelve datos de las notificaciones.
export async function POST() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    return NextResponse.json(
      { error: "No autorizado." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const result = await processPendingNotifications();
  const body = result.status === 200 ? { ok: true } : { ok: false };
  return NextResponse.json(body, {
    status: result.status,
    headers: { "Cache-Control": "no-store" },
  });
}
