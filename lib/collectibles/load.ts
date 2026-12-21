import type { createClient } from "@/lib/supabase/client";
import { collectedNumbers, normalizeCourseCode } from "@/lib/collectibles/catalog.mjs";

type Supabase = ReturnType<typeof createClient>;

export type CollectionState = {
  /** Números de tarjeta ganados (una por clase completada). */
  collected: Set<number>;
  /** Códigos de los cursos con todas sus clases publicadas completadas. */
  completedCourses: Set<string>;
};

/**
 * Lee (solo lectura, con las políticas RLS del propio estudiante) qué clases completó
 * y las convierte en tarjetas ganadas y cursos terminados. No crea ni modifica datos.
 */
export async function loadCollection(supabase: Supabase, userId: string): Promise<CollectionState> {
  const empty: CollectionState = { collected: new Set(), completedCourses: new Set() };

  const { data: enrollments, error: enrollmentError } = await supabase
    .from("course_enrollments")
    .select("id,course_id")
    .eq("user_id", userId);
  if (enrollmentError) throw enrollmentError;
  if (!enrollments?.length) return empty;

  const courseIds = [...new Set(enrollments.map((row) => row.course_id).filter(Boolean))];
  const courseByEnrollment = new Map(enrollments.map((row) => [row.id, row.course_id]));

  const [courses, progress, modules] = await Promise.all([
    supabase.from("courses").select("id,code").in("id", courseIds),
    supabase
      .from("lesson_progress")
      .select("enrollment_id,lesson_id")
      .in(
        "enrollment_id",
        enrollments.map((row) => row.id),
      )
      .eq("status", "completed"),
    supabase
      .from("course_modules")
      .select("id,course_id")
      .in("course_id", courseIds)
      .eq("status", "published"),
  ]);
  if (courses.error) throw courses.error;
  if (progress.error) throw progress.error;
  if (modules.error) throw modules.error;

  const codeByCourse = new Map(
    (courses.data ?? []).map((row) => [row.id, normalizeCourseCode(row.code)]),
  );
  const courseByModule = new Map((modules.data ?? []).map((row) => [row.id, row.course_id]));

  const moduleIds = [...courseByModule.keys()];
  const { data: lessons, error: lessonError } = moduleIds.length
    ? await supabase
        .from("lessons")
        .select("id,module_id,title")
        .in("module_id", moduleIds)
        .eq("status", "published")
    : { data: [] as { id: string; module_id: string; title: string }[], error: null };
  if (lessonError) throw lessonError;

  const lessonById = new Map((lessons ?? []).map((row) => [row.id, row]));
  const doneLessonIds = new Set<string>();
  const completed: { courseCode: string | null; lessonTitle: string }[] = [];
  for (const row of progress.data ?? []) {
    const lesson = lessonById.get(row.lesson_id);
    if (!lesson) continue;
    doneLessonIds.add(lesson.id);
    const courseId =
      courseByModule.get(lesson.module_id) ?? courseByEnrollment.get(row.enrollment_id);
    completed.push({
      courseCode: codeByCourse.get(courseId ?? "") ?? null,
      lessonTitle: lesson.title,
    });
  }

  // Un curso está terminado cuando todas sus clases publicadas están completadas.
  const lessonsByCourse = new Map<string, string[]>();
  for (const lesson of lessons ?? []) {
    const courseId = courseByModule.get(lesson.module_id);
    if (!courseId) continue;
    lessonsByCourse.set(courseId, [...(lessonsByCourse.get(courseId) ?? []), lesson.id]);
  }
  const completedCourses = new Set<string>();
  for (const [courseId, ids] of lessonsByCourse) {
    const code = codeByCourse.get(courseId);
    if (code && ids.length > 0 && ids.every((id) => doneLessonIds.has(id)))
      completedCourses.add(code);
  }

  return { collected: collectedNumbers(completed), completedCourses };
}
