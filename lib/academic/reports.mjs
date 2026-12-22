// Reportes de coordinación: reglas puras (sin React ni Supabase), probadas con node:test.
// Solo cuentan lo que el usuario ya puede leer; nunca inventan cifras.

const pct = (part, whole) => (whole > 0 ? Math.round((part / whole) * 100) : null);

/**
 * Resumen por congregación.
 * - congregations: [{id, name}]
 * - memberships: [{user_id, congregation_id, member_status}]
 * - enrollments: [{user_id, course_id, status}]
 * - submissions: [{user_id, status}]
 * Una persona se cuenta en la congregación donde tiene membresía ACTIVA (si tuviera varias, en la primera).
 */
export function buildCongregationReport(congregations, memberships, enrollments, submissions) {
  const congregationOf = new Map();
  for (const m of memberships ?? []) {
    if (m.member_status === "active" && !congregationOf.has(m.user_id)) {
      congregationOf.set(m.user_id, m.congregation_id);
    }
  }
  const rows = new Map(
    (congregations ?? []).map((c) => [
      c.id,
      {
        id: c.id,
        name: c.name,
        members: 0,
        enrolledPeople: 0,
        activeEnrollments: 0,
        completedEnrollments: 0,
        submitted: 0,
        changesRequested: 0,
        graded: 0,
        completionRate: null,
      },
    ]),
  );
  const peopleEnrolled = new Map();
  for (const [userId, congregationId] of congregationOf) {
    const row = rows.get(congregationId);
    if (row) row.members += 1;
    void userId;
  }
  let unassigned = { enrollments: 0, submissions: 0 };
  for (const e of enrollments ?? []) {
    const row = rows.get(congregationOf.get(e.user_id));
    if (!row) {
      unassigned.enrollments += 1;
      continue;
    }
    if (e.status === "active") row.activeEnrollments += 1;
    if (e.status === "completed") row.completedEnrollments += 1;
    if (e.status !== "withdrawn") {
      const set = peopleEnrolled.get(row.id) ?? new Set();
      set.add(e.user_id);
      peopleEnrolled.set(row.id, set);
    }
  }
  for (const s of submissions ?? []) {
    const row = rows.get(congregationOf.get(s.user_id));
    if (!row) {
      unassigned.submissions += 1;
      continue;
    }
    if (s.status === "submitted") row.submitted += 1;
    if (s.status === "changes_requested") row.changesRequested += 1;
    if (s.status === "graded") row.graded += 1;
  }
  const list = [...rows.values()].map((r) => {
    const enrolledPeople = peopleEnrolled.get(r.id)?.size ?? 0;
    return {
      ...r,
      enrolledPeople,
      completionRate: pct(r.completedEnrollments, r.activeEnrollments + r.completedEnrollments),
    };
  });
  list.sort((a, b) => a.name.localeCompare(b.name, "es"));
  const totals = list.reduce(
    (t, r) => ({
      members: t.members + r.members,
      enrolledPeople: t.enrolledPeople + r.enrolledPeople,
      activeEnrollments: t.activeEnrollments + r.activeEnrollments,
      completedEnrollments: t.completedEnrollments + r.completedEnrollments,
      submitted: t.submitted + r.submitted,
      changesRequested: t.changesRequested + r.changesRequested,
      graded: t.graded + r.graded,
    }),
    {
      members: 0,
      enrolledPeople: 0,
      activeEnrollments: 0,
      completedEnrollments: 0,
      submitted: 0,
      changesRequested: 0,
      graded: 0,
    },
  );
  return {
    rows: list,
    totals: {
      ...totals,
      completionRate: pct(
        totals.completedEnrollments,
        totals.activeEnrollments + totals.completedEnrollments,
      ),
    },
    unassigned,
  };
}

/** Lunes (00:00 UTC) de la semana de una fecha, como "AAAA-MM-DD". */
export function weekStart(isoDate) {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return null;
  const day = (d.getUTCDay() + 6) % 7; // lunes = 0
  d.setUTCDate(d.getUTCDate() - day);
  return d.toISOString().slice(0, 10);
}

/**
 * Personas distintas con actividad (entregas enviadas) por semana, de la más reciente a la más antigua.
 * events: [{user_id, at}] ; weeks: cuántas semanas mostrar (incluye semanas sin actividad).
 */
export function weeklyActivity(events, nowIso, weeks = 8) {
  const current = weekStart(nowIso);
  if (!current) return [];
  const byWeek = new Map();
  for (const e of events ?? []) {
    const w = weekStart(e.at);
    if (!w) continue;
    const set = byWeek.get(w) ?? new Set();
    set.add(e.user_id);
    byWeek.set(w, set);
  }
  const out = [];
  for (let i = 0; i < weeks; i += 1) {
    const d = new Date(`${current}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - 7 * i);
    const w = d.toISOString().slice(0, 10);
    out.push({ week: w, people: byWeek.get(w)?.size ?? 0 });
  }
  return out;
}

/** Texto CSV (con BOM aparte en la descarga) de la tabla por congregación. */
export function congregationReportCsv(report) {
  const esc = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`;
  const head = [
    "Congregación",
    "Miembros activos",
    "Personas matriculadas",
    "Matrículas activas",
    "Matrículas completadas",
    "% completado",
    "Entregas por revisar",
    "Con cambios pedidos",
    "Calificadas",
  ];
  const lines = [head.map(esc).join(",")];
  for (const r of report.rows) {
    lines.push(
      [
        r.name,
        r.members,
        r.enrolledPeople,
        r.activeEnrollments,
        r.completedEnrollments,
        r.completionRate === null ? "" : r.completionRate,
        r.submitted,
        r.changesRequested,
        r.graded,
      ]
        .map(esc)
        .join(","),
    );
  }
  return lines.join("\r\n");
}

/** Congregaciones por página en la tabla de reportes. */
export const REPORT_PAGE_SIZE = 10;

const searchable = (text) =>
  String(text ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

/**
 * Una página de la tabla por congregación: primero las que tienen gente o movimiento, luego las demás,
 * cada grupo en el orden en que venía. La búsqueda ignora tildes y mayúsculas.
 * El reporte descargable no pasa por aquí: siempre lleva todas las filas.
 */
export function congregationPage(rows, { query = "", page = 1, size = REPORT_PAGE_SIZE } = {}) {
  const hasData = (r) =>
    r.members + r.enrolledPeople + r.submitted + r.changesRequested + r.graded > 0;
  const words = searchable(query).split(/\s+/).filter(Boolean);
  const found = (rows ?? []).filter((r) => {
    const name = searchable(r.name);
    return words.every((w) => name.includes(w));
  });
  const ordered = [...found.filter(hasData), ...found.filter((r) => !hasData(r))];
  const pages = Math.max(1, Math.ceil(ordered.length / size));
  const current = Math.min(Math.max(1, page), pages);
  const start = (current - 1) * size;
  const items = ordered.slice(start, start + size);
  return {
    items,
    page: current,
    pages,
    total: ordered.length,
    from: items.length ? start + 1 : 0,
    to: start + items.length,
  };
}
