import type { createClient } from "@/lib/supabase/client";
import { activityDates, buildProgress, streakStatus } from "@/lib/recognitions/engine.mjs";
import type { StreakStatus, StudentProgress } from "@/lib/recognitions/engine.mjs";

type Supabase = ReturnType<typeof createClient>;

/**
 * Lee el progreso REAL del estudiante (solo lectura) y lo convierte en las métricas del motor de insignias.
 * Todas las consultas se filtran por el propio usuario y dependen de las políticas RLS existentes;
 * no se crea ni se modifica ninguna tabla.
 */
export async function loadStudentProgress(
  supabase: Supabase,
  userId: string,
): Promise<StudentProgress> {
  return (await loadStudentActivity(supabase, userId)).progress;
}

/**
 * Progreso + racha actual (T28) con una sola ronda de consultas.
 * La racha se muestra en Inicio y en Reconocimientos.
 */
export async function loadStudentActivity(
  supabase: Supabase,
  userId: string,
  now: Date = new Date(),
): Promise<{ progress: StudentProgress; streak: StreakStatus }> {
  const { data: enrollments, error: enrollmentsError } = await supabase
    .from("course_enrollments")
    .select("id,course_id,status,completed_at")
    .eq("user_id", userId);
  if (enrollmentsError) throw enrollmentsError;

  const enrollmentIds = (enrollments ?? []).map((row) => row.id);

  // T28: el código de cada curso aprobado dice a qué nivel pertenece (insignias por nivel).
  const courseIds = [...new Set((enrollments ?? []).map((row) => row.course_id).filter(Boolean))];
  const codeById = new Map<string, string>();
  if (courseIds.length > 0) {
    const { data: courses } = await supabase.from("courses").select("id,code").in("id", courseIds);
    for (const course of courses ?? []) if (course.code) codeById.set(course.id, course.code);
  }

  const [lessons, submissions, attempts] = await Promise.all([
    enrollmentIds.length > 0
      ? supabase
          .from("lesson_progress")
          .select("completed_at")
          .in("enrollment_id", enrollmentIds)
          .eq("status", "completed")
      : Promise.resolve({ data: [] as { completed_at: string | null }[], error: null }),
    supabase
      .from("academic_activity_submissions")
      .select("assignment_id,status,submitted_at")
      .eq("user_id", userId),
    supabase
      .from("academic_assessment_attempts")
      .select("assessment_id,passed,submitted_at")
      .eq("user_id", userId),
  ]);

  if (lessons.error) throw lessons.error;
  if (submissions.error) throw submissions.error;
  if (attempts.error) throw attempts.error;

  const lessonCompletedAt = (lessons.data ?? []).map((row) => row.completed_at);
  const streak = streakStatus(
    activityDates({
      lessonCompletedAt,
      submissions: submissions.data ?? [],
      attempts: attempts.data ?? [],
    }),
    now,
  );
  const progress = buildProgress({
    lessonCompletedAt,
    submissions: submissions.data ?? [],
    attempts: attempts.data ?? [],
    enrollments: (enrollments ?? []).map((row) => ({
      ...row,
      course_code: codeById.get(row.course_id) ?? null,
    })),
  });
  return { progress, streak };
}

/**
 * Guarda las insignias que la persona ya merece (la base verifica el progreso real) y devuelve
 * la fecha de obtención de cada una: { idDeInsignia: fechaIso }.
 * Es "mejor esfuerzo": si la base todavía no tiene esta función o falla, devuelve {} y la pantalla
 * sigue mostrando las insignias calculadas, como hasta ahora.
 */
export async function syncAndLoadEarnedBadges(
  supabase: Supabase,
  userId: string,
): Promise<Record<string, string>> {
  // Los tipos generados aún no incluyen la tabla/función de T29 (migración pendiente): tipado suelto local.
  type LooseClient = {
    rpc: (fn: string) => PromiseLike<{ error: unknown }>;
    from: (table: string) => {
      select: (cols: string) => {
        eq: (
          col: string,
          value: string,
        ) => PromiseLike<{
          data: Array<{ badge_id: string; earned_at: string }> | null;
          error: unknown;
        }>;
      };
    };
  };
  const loose = supabase as unknown as LooseClient;
  try {
    const { error: syncError } = await loose.rpc("sync_my_badges");
    if (syncError) return {};
    const { data, error } = await loose
      .from("student_badges")
      .select("badge_id,earned_at")
      .eq("user_id", userId);
    if (error) return {};
    return Object.fromEntries((data ?? []).map((row) => [row.badge_id, row.earned_at]));
  } catch {
    return {};
  }
}
