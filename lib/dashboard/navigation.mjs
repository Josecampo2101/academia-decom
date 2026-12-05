// Navegación del dashboard: reglas puras (sin React ni Supabase), probadas con node:test.
// Reproducen EXACTAMENTE las reglas que antes vivían dentro de app/dashboard/page.tsx.

/** Roles con capacidades de gestión (coordinación, edición académica o responsabilidad local). */
const MANAGEMENT_ROLES = [
  "national_admin",
  "district_coordinator",
  "area_coordinator",
  "academic_editor",
  "local_responsible",
];

/** Módulos académicos del menú, en orden. */
export const ACADEMIC_MODULE_NAMES = [
  "Mi formación",
  "Biblioteca",
  "Evaluaciones",
  "Seguimiento",
  "Reconocimientos",
];

const STUDENT_DESTINATIONS = {
  "Mi formación": "/dashboard/estudiante/formacion",
  Biblioteca: "/dashboard/estudiante/biblioteca",
  Evaluaciones: "/dashboard/estudiante/evaluaciones",
  Seguimiento: "/dashboard/estudiante",
  Reconocimientos: "/dashboard/estudiante/reconocimientos",
};

/** Permisos de interfaz derivados de los roles (la protección real sigue en el backend y en RLS). */
export function permissionsFor(roleKeys) {
  const keys = roleKeys ?? [];
  const has = (role) => keys.includes(role);
  const isNationalAdmin = has("national_admin");
  const canManageLibrary = isNationalAdmin || has("academic_editor");
  return {
    isNationalAdmin,
    isStudent: has("member"),
    // Revisan (califican y acompañan): el tutor heredado y, desde la opción A del 3-dic-2026, los coordinadores.
    isTutor: keys.some((role) =>
      ["tutor", "district_coordinator", "area_coordinator", "academic_editor"].includes(role),
    ),
    hasManagementRole: keys.some((role) => MANAGEMENT_ROLES.includes(role)),
    canManageInvitations: keys.some((role) =>
      ["national_admin", "district_coordinator", "area_coordinator"].includes(role),
    ),
    canManageLibrary,
    // Inducción en video: la administran la administración nacional y la coordinación de distrito (RLS lo exige igual).
    canManageOnboarding: has("national_admin") || has("district_coordinator"),
    // Uso de la plataforma: lo ven la administración nacional y la coordinación de distrito (las funciones lo limitan por alcance).
    canViewUsage: has("national_admin") || has("district_coordinator"),
    canManageAcademicCatalog: canManageLibrary,
    canManageTutorAssignments: keys.some((role) =>
      ["national_admin", "academic_editor", "district_coordinator", "area_coordinator"].includes(
        role,
      ),
    ),
    canOpenAdminModule: canManageLibrary,
    // Registro de acciones críticas (T07/T48): lo leen administrador nacional y coordinación de distrito.
    // La lectura real la limita RLS por distrito; esto solo decide si se muestra el enlace.
    canViewAuditLog: has("national_admin") || has("district_coordinator"),
  };
}

/** Ruta a la que lleva un módulo académico según los roles, o null si no hay destino. */
export function academicDestination(moduleName, roleKeys) {
  const p = permissionsFor(roleKeys);

  if (p.canOpenAdminModule) {
    // T55: Mi formación y Biblioteca de quien administra son el catálogo y la biblioteca reales, no maquetas.
    if (moduleName === "Mi formación") return "/dashboard/administracion/catalogo";
    if (moduleName === "Biblioteca") return "/dashboard/administracion/biblioteca";
  }
  if (moduleName === "Seguimiento" && p.isTutor) return "/dashboard/tutor";
  if (moduleName === "Seguimiento" && p.hasManagementRole && !p.isTutor) {
    return "/dashboard/espacio";
  }
  if (moduleName === "Mi formación" && p.hasManagementRole && !p.isStudent) {
    return "/dashboard/espacio";
  }
  if (!p.isStudent) return null;
  return STUDENT_DESTINATIONS[moduleName] ?? null;
}

/** Disponibilidad visual de un módulo (debe coincidir con las rutas de academicDestination). */
export function canOpenAcademicModule(moduleName, roleKeys) {
  const p = permissionsFor(roleKeys);
  if (p.canOpenAdminModule && (moduleName === "Mi formación" || moduleName === "Biblioteca")) {
    return true;
  }
  if (moduleName === "Seguimiento" && p.isTutor) return true;
  if (
    (moduleName === "Seguimiento" || moduleName === "Mi formación") &&
    p.hasManagementRole &&
    !(moduleName === "Mi formación" && p.isStudent)
  ) {
    return true;
  }
  return p.isStudent;
}

/** Enlaces de administración visibles según los permisos, en el orden del menú. */
export function adminNavItems(roleKeys) {
  const p = permissionsFor(roleKeys);
  const items = [];
  if (p.canManageTutorAssignments) {
    items.push({
      id: "pending",
      label: "Entregas sin revisar",
      href: "/dashboard/administracion/entregas-pendientes",
      icon: "ClipboardCheck",
    });
  }
  if (p.canManageAcademicCatalog) {
    items.push({
      id: "activities",
      label: "Actividades y evaluaciones",
      href: "/dashboard/administracion/actividades",
      icon: "ClipboardCheck",
    });
    items.push({
      id: "catalog",
      label: "Catálogo académico",
      href: "/dashboard/administracion/catalogo",
      icon: "BookOpen",
    });
  }
  if (p.canManageLibrary) {
    items.push({
      id: "library",
      label: "Administrar biblioteca",
      href: "/dashboard/administracion/biblioteca",
      icon: "Library",
    });
  }
  if (p.canManageOnboarding) {
    items.push({
      id: "onboarding",
      label: "Inducción en video",
      href: "/dashboard/administracion/induccion",
      icon: "CirclePlay",
    });
  }
  if (p.canManageInvitations) {
    items.push({
      id: "invitations",
      label: "Invitaciones",
      href: "/dashboard/invitaciones",
      icon: "Mail",
    });
  }
  if (p.canManageInvitations) {
    items.push({
      id: "enrollments",
      label: "Matrículas",
      href: "/dashboard/matriculas",
      icon: "Users",
    });
  }
  if (p.canManageInvitations) {
    items.push({
      id: "reports",
      label: "Reportes",
      href: "/dashboard/reportes",
      icon: "ClipboardCheck",
    });
  }
  if (p.canViewUsage) {
    items.push({
      id: "usage",
      label: "Uso de la plataforma",
      href: "/dashboard/administracion/uso",
      icon: "ChartColumn",
    });
  }
  if (p.canViewAuditLog) {
    items.push({
      id: "certificates",
      label: "Certificados",
      href: "/dashboard/administracion/certificados",
      icon: "Award",
    });
    items.push({
      id: "audit",
      label: "Registro de acciones",
      href: "/dashboard/administracion/registro",
      icon: "ScrollText",
    });
  }
  return items;
}

/** Títulos de página para la barra superior. Se elige la coincidencia más específica por segmentos. */
const PAGE_TITLES = [
  ["/dashboard", "Panel principal"],
  ["/dashboard/perfil", "Mi perfil"],
  ["/dashboard/espacio", "Mi espacio"],
  ["/dashboard/congregaciones", "Congregaciones"],
  ["/dashboard/invitaciones", "Invitaciones"],
  ["/dashboard/matriculas", "Matrículas"],
  ["/dashboard/reportes", "Reportes"],
  ["/dashboard/ayuda", "Ayuda"],
  ["/dashboard/bienvenida", "Bienvenida"],
  ["/dashboard/planificador", "Planner académico"],
  ["/dashboard/revision-academica", "Revisión académica"],
  ["/dashboard/biblioteca", "Biblioteca"],
  ["/dashboard/formacion", "Mi formación"],
  ["/dashboard/formacion/identidad-corporativa", "Identidad corporativa"],
  ["/dashboard/administracion/registro", "Registro de acciones"],
  ["/dashboard/administracion/certificados", "Certificados"],
  ["/dashboard/administracion/tutores", "Asignación de tutores"],
  ["/dashboard/administracion/entregas-pendientes", "Entregas sin revisar"],
  ["/dashboard/administracion/actividades", "Actividades y evaluaciones"],
  ["/dashboard/administracion/catalogo", "Catálogo académico"],
  ["/dashboard/administracion/biblioteca", "Administrar biblioteca"],
  ["/dashboard/administracion/induccion", "Inducción en video"],
  ["/dashboard/administracion/uso", "Uso de la plataforma"],
  ["/dashboard/estudiante", "Panel del estudiante"],
  ["/dashboard/estudiante/formacion", "Mi aprendizaje"],
  ["/dashboard/estudiante/actividades", "Mis actividades"],
  ["/dashboard/estudiante/biblioteca", "Biblioteca"],
  ["/dashboard/estudiante/evaluaciones", "Evaluaciones"],
  ["/dashboard/estudiante/reconocimientos", "Reconocimientos"],
  ["/dashboard/estudiante/seguimiento", "Mi seguimiento"],
  ["/dashboard/tutor", "Panel del tutor"],
  ["/dashboard/tutor/calificaciones", "Calificaciones"],
  ["/dashboard/tutor/evaluaciones", "Revisión de evaluaciones"],
  ["/dashboard/tutor/evaluaciones/claves", "Claves de los exámenes"],
  ["/dashboard/tutor/evaluaciones/crear", "Constructor de evaluaciones"],
  ["/dashboard/tutor/planificaciones", "Espacio del tutor"],
  ["/dashboard/tutor/estudiantes", "Seguimiento individual"],
];

export function pageTitleFor(pathname) {
  const path = String(pathname ?? "").replace(/\/+$/, "") || "/";
  let best = "Panel";
  let bestLength = -1;
  for (const [prefix, title] of PAGE_TITLES) {
    const matches = path === prefix || path.startsWith(`${prefix}/`);
    if (matches && prefix.length > bestLength) {
      best = title;
      bestLength = prefix.length;
    }
  }
  return best;
}

/** Rutas "centro" que solo se marcan activas con coincidencia exacta (no con sus subpáginas). */
const HUB_PATHS = ["/dashboard", "/dashboard/estudiante", "/dashboard/espacio", "/dashboard/tutor"];

/** ¿El enlace debe verse activo para la ruta actual? */
export function isActivePath(pathname, href) {
  if (!href) return false;
  const path = String(pathname ?? "").replace(/\/+$/, "") || "/";
  if (HUB_PATHS.includes(href)) return path === href;
  return path === href || path.startsWith(`${href}/`);
}
