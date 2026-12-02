// Lógica pura de la matrícula por lote (sin React ni Supabase).
// Regla de seguridad: el lote NUNCA reactiva una matrícula "completada" ni duplica una activa;
// solo crea las nuevas y reactiva las retiradas.

/** Clasifica a los estudiantes elegidos según su matrícula actual en ese curso. */
export function planBulkEnrollment({ memberIds = [], courseId, enrollments = [] }) {
  const byUser = new Map();
  for (const e of enrollments) if (e.course_id === courseId) byUser.set(e.user_id, e.status);
  const plan = { toCreate: [], toReactivate: [], alreadyActive: [], completed: [] };
  for (const id of [...new Set(memberIds)]) {
    const status = byUser.get(id);
    if (status === undefined) plan.toCreate.push(id);
    else if (status === "withdrawn") plan.toReactivate.push(id);
    else if (status === "active") plan.alreadyActive.push(id);
    else plan.completed.push(id); // completada u otro estado final: no se toca
  }
  return plan;
}

/** Parte una lista en tramos (para no mandar cientos de filas en una sola petición). */
export function chunk(list, size = 100) {
  const n = Math.max(1, Math.floor(size));
  const out = [];
  for (let i = 0; i < list.length; i += n) out.push(list.slice(i, i + n));
  return out;
}

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/** Resumen en español del resultado (o de la vista previa) del lote. */
export function describeBulkPlan(plan, { done = false } = {}) {
  const parts = [];
  const created = plan.toCreate.length;
  const reactivated = plan.toReactivate.length;
  if (created)
    parts.push(
      `${done ? "matriculados" : "se matricularán"} ${plural(created, "estudiante nuevo", "estudiantes nuevos")}`,
    );
  if (reactivated)
    parts.push(
      `${done ? "reactivadas" : "se reactivarán"} ${plural(reactivated, "matrícula retirada", "matrículas retiradas")}`,
    );
  if (plan.alreadyActive.length)
    parts.push(`${plural(plan.alreadyActive.length, "ya estaba activo", "ya estaban activos")}`);
  if (plan.completed.length)
    parts.push(
      `${plural(plan.completed.length, "ya completó el curso", "ya completaron el curso")} (no se modifican)`,
    );
  if (!parts.length) return "No hay estudiantes seleccionados.";
  const text = parts.join(" · ");
  return text.charAt(0).toUpperCase() + text.slice(1) + ".";
}
