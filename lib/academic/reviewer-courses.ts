import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Quién puede revisar (calificar, ver estudiantes) y sobre qué cursos.
 * Decisión del 3 de diciembre de 2026: el coordinador de distrito cumple las
 * funciones del tutor sobre todos los cursos de su distrito, sin asignación por curso.
 * La base lo aplica con private.can_review_course; esta función solo decide qué
 * mostrar en pantalla y debe coincidir con ella.
 */

/** Roles de distrito que revisan todos los cursos de su distrito. */
export const DISTRICT_REVIEWER_ROLES = [
  "district_coordinator",
  "area_coordinator",
  "academic_editor",
] as const;

/** Todos los roles que pueden entrar a las pantallas de revisión. */
export const REVIEWER_ROLES = ["tutor", "national_admin", ...DISTRICT_REVIEWER_ROLES] as const;

export type ReviewableCourse = {
  id: string;
  title: string;
  status: string;
  district_id: string;
};

export type ReviewerAccess = {
  allowed: boolean;
  roleKeys: string[];
  courses: ReviewableCourse[];
};

export function canReview(roleKeys: string[]): boolean {
  return roleKeys.some((key) => (REVIEWER_ROLES as readonly string[]).includes(key));
}

// Cliente mínimo: acepta el cliente tipado de la app sin atarse a su esquema.
type AnyClient = SupabaseClient<any, any, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

export async function loadReviewerAccess(
  supabase: AnyClient,
  userId: string,
): Promise<ReviewerAccess> {
  const { data: assignmentRows, error: assignmentError } = await supabase
    .from("user_role_assignments")
    .select("role_id,district_id,congregation_id")
    .eq("user_id", userId);
  if (assignmentError) throw assignmentError;
  const assignments = (assignmentRows ?? []) as {
    role_id: string;
    district_id: string | null;
    congregation_id: string | null;
  }[];
  const roleIds = [...new Set(assignments.map((a) => a.role_id))];
  if (!roleIds.length) return { allowed: false, roleKeys: [], courses: [] };

  const { data: roleRecords, error: rolesError } = await supabase
    .from("roles")
    .select("id,role_key")
    .in("id", roleIds);
  if (rolesError) throw rolesError;
  const keyById = new Map(
    ((roleRecords ?? []) as { id: string; role_key: string }[]).map((r) => [r.id, r.role_key]),
  );
  const roleKeys = [...new Set([...keyById.values()])];
  if (!canReview(roleKeys)) return { allowed: false, roleKeys, courses: [] };

  const found = new Map<string, ReviewableCourse>();
  const add = (rows: ReviewableCourse[] | null) => {
    for (const row of rows ?? []) found.set(row.id, row);
  };

  // 1) Administrador nacional: todos los cursos publicados.
  if (roleKeys.includes("national_admin")) {
    const { data, error } = await supabase
      .from("courses")
      .select("id,title,status,district_id")
      .eq("status", "published");
    if (error) throw error;
    add(data as ReviewableCourse[] | null);
  }

  // 2) Coordinadores y editor académico: cursos publicados de su distrito (rol sin congregación).
  const districtIds = [
    ...new Set(
      assignments
        .filter(
          (a) =>
            a.district_id &&
            a.congregation_id === null &&
            (DISTRICT_REVIEWER_ROLES as readonly string[]).includes(keyById.get(a.role_id) ?? ""),
        )
        .map((a) => a.district_id as string),
    ),
  ];
  if (districtIds.length) {
    const { data, error } = await supabase
      .from("courses")
      .select("id,title,status,district_id")
      .eq("status", "published")
      .in("district_id", districtIds);
    if (error) throw error;
    add(data as ReviewableCourse[] | null);
  }

  // 3) Vía heredada: tutor con asignación activa a un curso.
  if (roleKeys.includes("tutor")) {
    const { data, error } = await supabase
      .from("academic_course_tutor_assignments")
      .select(
        "course_id,district_id,courses!academic_course_tutor_assignments_course_district_fk(id,title,status)",
      )
      .eq("tutor_user_id", userId)
      .eq("status", "active");
    if (error) throw error;
    for (const row of (data ?? []) as unknown as {
      district_id: string;
      courses: { id: string; title: string; status: string } | null;
    }[]) {
      if (row.courses) found.set(row.courses.id, { ...row.courses, district_id: row.district_id });
    }
  }

  return {
    allowed: true,
    roleKeys,
    courses: [...found.values()].sort((a, b) => a.title.localeCompare(b.title, "es")),
  };
}
