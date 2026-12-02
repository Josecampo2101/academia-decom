"use client";
import { StatusScreen } from "@/components/ui/StatusScreen";
import { Spinner } from "@/components/ui/Spinner";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { permissionsFor } from "@/lib/dashboard/navigation.mjs";
import {
  STALE_AFTER_DAYS,
  isStale,
  summarizeSubmissions,
  waitingLabel,
} from "@/lib/academic/stale-submissions.mjs";
import { friendlyError } from "@/lib/errors/friendly-error.mjs";

// Vista del coordinador: entregas que siguen esperando revisión (PRD: avisar si pasan de 7 días).
// Solo lee; usa las políticas de lectura que ya existen en la base.
type Access = "checking" | "allowed" | "denied" | "error";
type Row = {
  id: string;
  user_id: string;
  attempt_number: number;
  submitted_at: string | null;
  academic_activities: {
    title: string;
    course_id: string;
    courses: { title: string } | null;
  };
  studentName: string;
  tutorNames: string[];
  courseId: string;
};

export default function PendingSubmissionsPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [access, setAccess] = useState<Access>("checking");
  const [rows, setRows] = useState<Row[]>([]);
  const [now, setNow] = useState<number | null>(null);
  const [onlyStale, setOnlyStale] = useState(true);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [partial, setPartial] = useState(false);

  const load = useCallback(async () => {
    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();
      setLoading(true);
      setError("");
      if (authError || !user) {
        router.replace("/conexion");
        return;
      }
      const { data: roleRows, error: roleError } = await supabase
        .from("user_role_assignments")
        .select("role_id")
        .eq("user_id", user.id);
      if (roleError) throw roleError;
      const roleIds = [...new Set((roleRows ?? []).map((x) => x.role_id))];
      const { data: roles, error: rolesError } = roleIds.length
        ? await supabase.from("roles").select("role_key").in("id", roleIds)
        : { data: [], error: null };
      if (rolesError) throw rolesError;
      const roleKeys = (roles ?? []).map((x) => x.role_key as string);
      if (!permissionsFor(roleKeys).canManageTutorAssignments) {
        setAccess("denied");
        return;
      }
      const { data: submissionRows, error: submissionError } = await supabase
        .from("academic_activity_submissions")
        .select(
          "id,user_id,attempt_number,submitted_at,academic_activities!inner(title,course_id,courses(title))",
        )
        .eq("status", "submitted")
        .order("submitted_at", { ascending: true })
        .limit(500);
      if (submissionError) throw submissionError;
      const raw = (submissionRows ?? []) as unknown as Array<
        Omit<Row, "studentName" | "tutorNames" | "courseId">
      >;

      // Nombres de tutores y estudiantes: si no se pueden leer, la lista se muestra igual.
      let incomplete = false;
      const courseIds = [...new Set(raw.map((x) => x.academic_activities.course_id))];
      const tutorsByCourse = new Map<string, string[]>();
      if (courseIds.length) {
        const { data: tutorRows, error: tutorError } = await supabase
          .from("academic_course_tutor_assignments")
          .select("course_id,tutor_user_id")
          .in("course_id", courseIds)
          .eq("status", "active");
        if (tutorError) incomplete = true;
        for (const t of tutorRows ?? []) {
          tutorsByCourse.set(t.course_id, [
            ...(tutorsByCourse.get(t.course_id) ?? []),
            t.tutor_user_id,
          ]);
        }
      }
      const personIds = [
        ...new Set([...raw.map((x) => x.user_id), ...[...tutorsByCourse.values()].flat()]),
      ];
      const names = new Map<string, string>();
      if (personIds.length) {
        const { data: people, error: peopleError } = await supabase
          .from("profiles")
          .select("id,full_name")
          .in("id", personIds);
        if (peopleError) incomplete = true;
        for (const p of people ?? []) names.set(p.id, p.full_name || "");
      }
      setPartial(incomplete);
      setRows(
        raw.map((x) => ({
          ...x,
          courseId: x.academic_activities.course_id,
          studentName: names.get(x.user_id) || "Estudiante",
          tutorNames: (tutorsByCourse.get(x.academic_activities.course_id) ?? []).map(
            (id) => names.get(id) || "Tutor",
          ),
        })),
      );
      setNow(Date.now());
      setAccess("allowed");
    } catch (cause) {
      console.error("No fue posible cargar las entregas pendientes:", cause);
      setError(friendlyError(cause, "No fue posible consultar las entregas pendientes."));
      setAccess("error");
    } finally {
      setLoading(false);
    }
  }, [router, supabase]);

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (active) return load();
    });
    return () => {
      active = false;
    };
  }, [load]);

  const spinner = (
    <main id="contenido" className="flex min-h-screen items-center justify-center bg-background">
      <Spinner />
    </main>
  );
  if (access === "checking" || loading) return spinner;
  if (access !== "allowed")
    return (
      <StatusScreen
        title={access === "denied" ? "Acceso restringido" : "No fue posible abrir esta vista"}
        message={
          error || "Esta vista es para coordinadores y administradores académicos del distrito."
        }
        actionLabel="Volver al panel"
        onAction={() => router.push("/dashboard")}
      />
    );

  if (now === null) return spinner;
  const summary = summarizeSubmissions(rows, now);
  const query = search.trim().toLocaleLowerCase("es");
  const visible = summary.sorted.filter(
    (x) =>
      (!onlyStale || isStale(x.submitted_at, now)) &&
      (!query ||
        [
          x.studentName,
          x.academic_activities.title,
          x.academic_activities.courses?.title ?? "",
          ...x.tutorNames,
        ].some((v) => v.toLocaleLowerCase("es").includes(query))),
  );
  const withoutTutor = rows.filter((x) => x.tutorNames.length === 0).length;

  return (
    <main id="contenido" className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl space-y-6 px-5 py-8 md:px-8">
        <section>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-decom-teal-text">
            Seguimiento académico
          </p>
          <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">Entregas sin revisar</h1>
          <p className="mt-2 text-sm text-muted-fg">
            Entregas que los estudiantes ya enviaron y siguen esperando al tutor. Se resaltan las
            que llevan más de {STALE_AFTER_DAYS} días.
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Esperando revisión", value: summary.total },
            { label: `Con más de ${STALE_AFTER_DAYS} días`, value: summary.staleCount },
            { label: "Sin tutor asignado", value: withoutTutor },
          ].map((x) => (
            <article key={x.label} className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-xs text-muted-fg">{x.label}</p>
              <p className="mt-2 text-3xl font-extrabold">{x.value}</p>
            </article>
          ))}
        </section>

        {partial && (
          <p role="status" className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900">
            No se pudieron leer todos los nombres de tutores o estudiantes; la lista puede mostrar
            nombres genéricos.
          </p>
        )}

        <section className="rounded-3xl border border-line bg-surface p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Buscar entregas"
              placeholder="Buscar estudiante, actividad, curso o tutor..."
              className="w-full rounded-xl border border-line px-3 py-2.5 text-sm sm:max-w-md"
            />
            <label className="flex items-center gap-2 text-xs font-semibold text-muted-fg">
              <input
                type="checkbox"
                checked={onlyStale}
                onChange={(e) => setOnlyStale(e.target.checked)}
              />
              Solo las de más de {STALE_AFTER_DAYS} días
            </label>
            <button
              type="button"
              onClick={() => void load()}
              className="rounded-xl border border-line px-3 py-2 text-xs font-semibold text-muted-fg sm:ml-auto"
            >
              Actualizar
            </button>
          </div>

          <ul className="mt-4 space-y-2">
            {visible.map((x) => {
              const stale = isStale(x.submitted_at, now);
              return (
                <li
                  key={x.id}
                  className={`rounded-2xl border p-4 ${stale ? "border-red-200 bg-red-50/60" : "border-line-soft"}`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-bold">{x.academic_activities.title}</p>
                      <p className="mt-1 text-xs text-muted-fg">
                        {x.studentName} · {x.academic_activities.courses?.title ?? "Curso"} ·
                        intento {x.attempt_number}
                      </p>
                      <p className="mt-1 text-xs text-muted-fg">
                        Tutor:{" "}
                        {x.tutorNames.length ? (
                          x.tutorNames.join(", ")
                        ) : (
                          <span className="font-semibold text-red-700">Sin tutor asignado</span>
                        )}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold ${stale ? "bg-red-100 text-red-800" : "bg-surface-muted text-muted-fg"}`}
                    >
                      {waitingLabel(x.submitted_at, now)}
                    </span>
                  </div>
                </li>
              );
            })}
            {visible.length === 0 && (
              <li className="rounded-xl border border-dashed border-line p-8 text-center text-xs text-muted-fg">
                {onlyStale
                  ? `No hay entregas con más de ${STALE_AFTER_DAYS} días esperando. Desmarca el filtro para ver todas.`
                  : "No hay entregas esperando revisión."}
              </li>
            )}
          </ul>
        </section>
      </div>
    </main>
  );
}
