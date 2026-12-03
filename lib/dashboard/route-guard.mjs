// Guardia de servidor para las pantallas de gestión (T54).
// Quien solo tiene el rol base «member» (o ningún rol) no debe ni ver la interfaz de gestión:
// antes el permiso se decidía en el navegador y se alcanzaba a mostrar la pantalla un instante.
// La guardia es deliberadamente conservadora: solo bloquea a quien no tiene NINGÚN rol de gestión,
// y cada pantalla sigue aplicando su regla fina (coordinador de distrito, tutor asignado, etc.).

export const MANAGEMENT_PREFIXES = [
  "/dashboard/invitaciones",
  "/dashboard/matriculas",
  "/dashboard/revision-academica",
  "/dashboard/reubicaciones",
  "/dashboard/planificador",
  "/dashboard/congregaciones",
  "/dashboard/reportes",
  "/dashboard/administracion",
  "/dashboard/tutor",
];

const BASE_ROLES = new Set(["member"]);

export function isManagementPath(pathname) {
  return MANAGEMENT_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(prefix + "/"),
  );
}

export function hasManagementRole(roleKeys) {
  return (roleKeys ?? []).some((key) => !BASE_ROLES.has(key));
}

/** true si hay que bloquear: ruta de gestión y la persona no tiene ningún rol de gestión. */
export function shouldBlockManagementPath(pathname, roleKeys) {
  return isManagementPath(pathname) && !hasManagementRole(roleKeys);
}
