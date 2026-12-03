// Las entregas (academic_activity_submissions) NO tienen una relación directa con las actividades en la base
// (solo la tienen a través de la asignación), así que PostgREST no puede unirlas en una sola consulta
// (error PGRST200). Este asistente las une en dos pasos: primero las entregas y luego sus actividades.
import type { SupabaseClient } from "@supabase/supabase-js";

// El cliente de la app está tipado con las tablas generadas; aquí se usa sin tipos para poder pedir columnas
// y relaciones (cursos, módulos) por nombre.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type LooseClient = SupabaseClient<any, any, any>;

const CHUNK = 100;

export type WithActivity<S, A> = S & { academic_activities: A };

export type SubmittedQueryOptions = {
  /** Columnas de la entrega (debe incluir activity_id). */
  submissionSelect: string;
  /** Columnas de la actividad, con sus relaciones (por ejemplo "id,title,courses(title)"). Debe incluir id. */
  activitySelect: string;
  /** Si se indica, solo se conservan las entregas de actividades de estos cursos. */
  courseIds?: string[];
  limit?: number;
};

/** Entregas en estado "submitted" (más antiguas primero) con los datos de su actividad en `academic_activities`. */
export async function loadSubmittedWithActivities<
  S extends { activity_id: string },
  A extends { id: string },
>(client: LooseClient, options: SubmittedQueryOptions): Promise<WithActivity<S, A>[]> {
  const { data, error } = await client
    .from("academic_activity_submissions")
    .select(options.submissionSelect)
    .eq("status", "submitted")
    .order("submitted_at", { ascending: true })
    .limit(options.limit ?? 1000);
  if (error) throw error;
  const submissions = (data ?? []) as unknown as S[];

  const activityIds = [...new Set(submissions.map((x) => x.activity_id))];
  const activities = new Map<string, A>();
  for (let i = 0; i < activityIds.length; i += CHUNK) {
    let query = client
      .from("academic_activities")
      .select(options.activitySelect)
      .in("id", activityIds.slice(i, i + CHUNK));
    if (options.courseIds) query = query.in("course_id", options.courseIds);
    const { data: rows, error: activityError } = await query;
    if (activityError) throw activityError;
    for (const row of (rows ?? []) as unknown as A[]) activities.set(row.id, row);
  }

  // Equivale a un "inner join": una entrega sin actividad visible (o de otro curso) no se muestra.
  return submissions.flatMap((s) => {
    const activity = activities.get(s.activity_id);
    return activity ? [{ ...s, academic_activities: activity }] : [];
  });
}
