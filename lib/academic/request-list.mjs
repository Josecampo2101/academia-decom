// Lógica pura de la lista de solicitudes de ingreso: orden, repetidas y búsqueda.

const norm = (v) =>
  String(v ?? "")
    .trim()
    .toLowerCase();
const digits = (v) => String(v ?? "").replace(/\D/g, "");

/** Clave de persona: correo normalizado (o, si falta, el teléfono solo con dígitos). */
export function personKey(request) {
  const email = norm(request.email);
  if (email) return `e:${email}`;
  const phone = digits(request.phone);
  return phone ? `p:${phone}` : `id:${request.request_id}`;
}

/** Pendientes primero; dentro de cada grupo, la más antigua primero en pendientes y la más nueva en el resto. */
export function sortRequests(requests) {
  const rank = { pending: 0, approved: 1, rejected: 2 };
  return [...requests].sort((a, b) => {
    const ra = rank[a.request_status] ?? 3;
    const rb = rank[b.request_status] ?? 3;
    if (ra !== rb) return ra - rb;
    const ta = new Date(a.requested_at).getTime();
    const tb = new Date(b.requested_at).getTime();
    return a.request_status === "pending" ? ta - tb : tb - ta;
  });
}

/** Cuántas solicitudes tiene cada persona (por correo/teléfono) y cuántas de ellas están pendientes. */
export function duplicateInfo(requests) {
  const info = new Map();
  for (const r of requests) {
    const key = personKey(r);
    const cur = info.get(key) ?? { total: 0, pending: 0 };
    cur.total += 1;
    if (r.request_status === "pending") cur.pending += 1;
    info.set(key, cur);
  }
  return info;
}

/** Busca por nombre, correo, teléfono, congregación o distrito (sin tildes ni mayúsculas). */
export function filterRequests(requests, query) {
  const strip = (s) => norm(s).normalize("NFD").replace(/[̀-ͯ]/g, "");
  const q = strip(query);
  if (!q) return requests;
  return requests.filter((r) =>
    strip([r.full_name, r.email, r.phone, r.congregation_name, r.district_name].join(" ")).includes(
      q,
    ),
  );
}

/** Prepara la lista a mostrar: busca, ordena y añade cuántas veces pidió ingreso esa persona. */
export function prepareRequests(requests, query = "") {
  const info = duplicateInfo(requests);
  return sortRequests(filterRequests(requests, query)).map((r) => {
    const i = info.get(personKey(r)) ?? { total: 1, pending: 0 };
    return { request: r, repeated: i.total, repeatedPending: i.pending };
  });
}
