// Resumen de gestión del panel principal: qué tiene pendiente la coordinación al entrar.
// Aquí solo hay reglas puras (sin Supabase) para poder probarlas.

const DAY_MS = 86_400_000;
/** Con cuántos días de anticipación se avisa que un enlace general va a vencer. */
export const EXPIRING_DAYS = 7;

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

const shortDate = (iso) =>
  new Intl.DateTimeFormat("es-CO", {
    day: "numeric",
    month: "short",
    timeZone: "America/Bogota",
  }).format(new Date(iso));

/**
 * Enlaces generales vigentes: cuántos hay, cuántos vencen pronto y hasta cuándo sirve el más largo.
 * Cuenta solo los reutilizables, que son los que se comparten en grupos.
 */
export function invitationStatus(invitations, now = Date.now()) {
  const live = (invitations ?? [])
    .filter((i) => i.reusable && !i.accepted_at && !i.revoked_at && Date.parse(i.expires_at) > now)
    .sort((a, b) => Date.parse(a.expires_at) - Date.parse(b.expires_at));
  return {
    active: live.length,
    expiring: live.filter((i) => Date.parse(i.expires_at) - now <= EXPIRING_DAYS * DAY_MS).length,
    nextExpiry: live[0]?.expires_at ?? null,
    lastExpiry: live.at(-1)?.expires_at ?? null,
  };
}

/**
 * Tarjetas del resumen. Un dato en null significa que no se pudo leer: se muestra «—», nunca un cero falso.
 * attention = requiere acción de la coordinación.
 */
export function summaryCards({ requests, submissions, assessments, students, activeWeek, links }) {
  const cards = [];

  cards.push({
    id: "requests",
    label: "Solicitudes por aprobar",
    value: requests,
    detail:
      requests === null
        ? "No se pudo consultar"
        : requests > 0
          ? "Personas esperando tu respuesta"
          : "Todo al día",
    href: "/dashboard/invitaciones",
    attention: (requests ?? 0) > 0,
  });

  const known = submissions !== null && assessments !== null;
  const toReview = known ? submissions + assessments : null;
  cards.push({
    id: "review",
    label: "Entregas por calificar",
    value: toReview,
    detail: !known
      ? "No se pudo consultar"
      : toReview > 0
        ? `${plural(submissions, "actividad", "actividades")} · ${plural(assessments, "evaluación", "evaluaciones")}`
        : "Todo al día",
    // Si lo único pendiente son evaluaciones, se abre directamente su bandeja.
    href:
      known && submissions === 0 && assessments > 0
        ? "/dashboard/tutor/evaluaciones"
        : "/dashboard/administracion/entregas-pendientes",
    attention: (toReview ?? 0) > 0,
  });

  cards.push({
    id: "students",
    label: "Estudiantes",
    value: students,
    detail:
      students === null
        ? "No se pudo consultar"
        : activeWeek === null
          ? "Matriculados"
          : `${plural(activeWeek, "persona entró", "personas entraron")} esta semana`,
    href: "/dashboard/reportes",
    attention: false,
  });

  let linkDetail = "No se pudo consultar";
  if (links) {
    if (links.active === 0) linkDetail = "Crea uno para recibir estudiantes";
    else if (links.expiring === links.active)
      linkDetail = `Vence el ${shortDate(links.lastExpiry)}: crea uno nuevo`;
    else if (links.expiring > 0)
      linkDetail = `${links.expiring} vence${links.expiring === 1 ? "" : "n"} pronto · otro sirve hasta el ${shortDate(links.lastExpiry)}`;
    else linkDetail = `Vigente hasta el ${shortDate(links.lastExpiry)}`;
  }
  cards.push({
    id: "links",
    label: "Enlaces de invitación",
    value: links ? links.active : null,
    detail: linkDetail,
    href: "/dashboard/invitaciones",
    // Solo es urgente si pronto no quedará ningún enlace general sirviendo.
    attention: Boolean(links) && links.expiring === links.active,
  });

  return cards;
}
