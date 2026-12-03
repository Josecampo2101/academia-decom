"use client";
import { loadSubmittedWithActivities } from "@/lib/academic/submission-activities";
import { StatusScreen } from "@/components/ui/StatusScreen";
import { Spinner } from "@/components/ui/Spinner";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { isLateSubmission } from "@/lib/academic/deadline.mjs";
import {
  buildRubricScores,
  computeTotals,
  initialReviewForm,
  validateReview,
} from "@/lib/academic/review-form.mjs";
import { buildDraftKey, createDraftStore } from "@/lib/drafts/local-draft.mjs";
import { friendlyError } from "@/lib/errors/friendly-error.mjs";
import { CourseGradeCard } from "@/components/academic/CourseGradeCard";
import { parseCourseGrade, type CourseGrade } from "@/lib/academic/course-grade.mjs";
// Copia local de la retroalimentación y los puntajes que el tutor va escribiendo.
const draftStore = createDraftStore(() =>
  typeof window === "undefined" ? null : window.localStorage,
);
function reviewDraftKey(
  userId: string | null,
  item: { id: string; attempt_number: number } | null | undefined,
) {
  return item
    ? buildDraftKey({ userId, scope: "review", id: item.id, variant: item.attempt_number })
    : null;
}
type Access = "checking" | "allowed" | "denied" | "error";
type Criterion = {
  id: string;
  activity_id: string;
  title: string;
  description: string | null;
  max_points: number;
  sort_order: number;
};
type Submission = {
  id: string;
  activity_id: string;
  assignment_id: string;
  enrollment_id: string;
  district_id: string;
  user_id: string;
  attempt_number: number;
  response_text: string | null;
  external_url: string | null;
  status: string;
  submitted_at: string | null;
  awarded_points: number | null;
  feedback: string | null;
  rubric_scores: Array<{ criterion_id: string; awarded_points: number }>;
  academic_activities: {
    id: string;
    title: string;
    total_points: number;
    due_at: string | null;
    course_id: string;
    courses: { title: string } | null;
    course_modules: { title: string } | null;
  };
  studentName: string;
  /** Plazo que aplica (el de la asignación si existe; si no, el de la actividad). */
  effectiveDueAt: string | null;
};
type Attachment = {
  id: string;
  submission_id: string;
  storage_path: string;
  file_name: string;
  size_bytes: number;
};
type Review = {
  id: string;
  submission_id: string;
  attempt_number: number;
  status: string;
  awarded_points: number | null;
  feedback: string | null;
  reviewed_at: string;
};
type TutorRosterRow = {
  course_id: string;
  course_title: string;
  student_id: string;
  student_name: string;
  enrollment_id: string;
  enrollment_status: string;
  enrolled_at: string;
};
const statusLabel: Record<string, string> = { submitted: "Pendiente de revisión" };
export default function TutorAssessmentWorkflowPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [access, setAccess] = useState<Access>("checking");
  const [items, setItems] = useState<Submission[]>([]);
  const [criteria, setCriteria] = useState<Criterion[]>([]);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [history, setHistory] = useState<Review[]>([]);
  const [courseGrade, setCourseGrade] = useState<CourseGrade | null>(null);
  const [gradeLoading, setGradeLoading] = useState(false);
  const [gradeError, setGradeError] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [overall, setOverall] = useState("0");
  const [feedback, setFeedback] = useState("");
  const [decision, setDecision] = useState<"graded" | "changes_requested">("graded");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todas");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const selectedRef = useRef<string | null>(null);
  const userIdRef = useRef<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  // Deja el formulario como corresponde a ESTA entrega (nunca arrastra datos de la anterior).
  const applyForm = useCallback((item: Submission | null) => {
    selectedRef.current = item?.id ?? null;
    setSelectedId(item?.id ?? null);
    const base = initialReviewForm(item);
    const saved = draftStore.load(reviewDraftKey(userIdRef.current, item));
    if (saved) {
      let restoredScores: Record<string, number> = base.scores;
      try {
        const parsed = saved.fields.scores ? JSON.parse(saved.fields.scores) : null;
        if (parsed && typeof parsed === "object") restoredScores = parsed;
      } catch {
        /* copia local dañada: se ignora */
      }
      setScores(restoredScores);
      setOverall(saved.fields.overall || base.overall);
      setFeedback(saved.fields.feedback ?? "");
      setDecision(saved.fields.decision === "changes_requested" ? "changes_requested" : "graded");
      return;
    }
    setScores(base.scores);
    setOverall(base.overall);
    setFeedback(base.feedback);
    setDecision(base.decision);
  }, []);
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
      userIdRef.current = user.id;
      setUserId(user.id);
      // Etapa 1: roles y cursos asignados no dependen entre sí, se consultan a la vez.
      const rolesPromise = (async () => {
        const { data: roleRows, error: roleError } = await supabase
          .from("user_role_assignments")
          .select("role_id")
          .eq("user_id", user.id);
        if (roleError) throw roleError;
        const roleIds = [...new Set((roleRows ?? []).map((x) => x.role_id))];
        const { data: roles, error: rolesError } = await supabase
          .from("roles")
          .select("role_key")
          .in("id", roleIds);
        if (rolesError) throw rolesError;
        return (roles ?? []).map((x) => x.role_key);
      })();
      const assignmentsPromise = supabase
        .from("academic_course_tutor_assignments")
        .select("course_id")
        .eq("tutor_user_id", user.id)
        .eq("status", "active");
      const [roleKeys, { data: assignmentRows, error: assignmentError }] = await Promise.all([
        rolesPromise,
        assignmentsPromise,
      ]);
      if (!roleKeys.includes("tutor") && !roleKeys.includes("national_admin")) {
        setAccess("denied");
        return;
      }
      if (assignmentError) throw assignmentError;
      const courseIds = [...new Set((assignmentRows ?? []).map((x) => x.course_id))];
      if (!courseIds.length) {
        setItems([]);
        setCriteria([]);
        setAttachments([]);
        setHistory([]);
        setSelectedId(null);
        setAccess("allowed");
        return;
      }
      // Etapa 2: el listado de estudiantes y las entregas se piden a la vez.
      const [{ data: rosterRows, error: rosterError }, rows] = await Promise.all([
        supabase.rpc("get_tutor_course_roster"),
        loadSubmittedWithActivities(supabase, {
          submissionSelect:
            "id,activity_id,assignment_id,enrollment_id,district_id,user_id,attempt_number,response_text,external_url,status,submitted_at,awarded_points,feedback,rubric_scores",
          activitySelect:
            "id,title,total_points,due_at,course_id,courses(title),course_modules(title)",
          courseIds,
        }),
      ]);
      if (rosterError) throw rosterError;
      const studentNames = new Map(
        ((rosterRows ?? []) as TutorRosterRow[]).map((x) => [
          x.student_id,
          x.student_name || "Estudiante",
        ]),
      );
      const raw = rows as unknown as Omit<Submission, "studentName" | "effectiveDueAt">[];
      // Etapa 3: plazos de las asignaciones y rúbricas se piden a la vez.
      // El plazo de la asignación puede sobrescribir el de la actividad; si no se puede leer, se usa el de la actividad.
      const assignmentDue = new Map<string, string | null>();
      const assignmentIds = [...new Set(raw.map((x) => x.assignment_id))];
      const rubricActivityIds = [...new Set(raw.map((x) => x.activity_id))];
      const [dueResult, rubricResult] = await Promise.all([
        assignmentIds.length
          ? supabase
              .from("academic_activity_assignments")
              .select("id,due_at")
              .in("id", assignmentIds)
          : Promise.resolve({ data: [], error: null }),
        rubricActivityIds.length
          ? supabase
              .from("academic_activity_rubric_criteria")
              .select("id,activity_id,title,description,max_points,sort_order")
              .in("activity_id", rubricActivityIds)
              .order("sort_order")
          : Promise.resolve({ data: [], error: null }),
      ]);
      if (!dueResult.error) for (const d of dueResult.data ?? []) assignmentDue.set(d.id, d.due_at);
      if (rubricResult.error) throw rubricResult.error;
      const next: Submission[] = raw.map((x) => ({
        ...x,
        studentName: studentNames.get(x.user_id) ?? "Estudiante",
        effectiveDueAt: assignmentDue.get(x.assignment_id) ?? x.academic_activities.due_at,
      }));
      setItems(next);
      // Si la entrega elegida sigue en la lista se conserva; si no, se pasa a la primera Y SE REINICIA el formulario.
      if (!(selectedRef.current && next.some((x) => x.id === selectedRef.current))) {
        applyForm(next[0] ?? null);
      }
      const submissionIds = next.map((x) => x.id);
      setCriteria((rubricResult.data ?? []) as Criterion[]);
      if (submissionIds.length) {
        const [fileResult, historyResult] = await Promise.all([
          supabase
            .from("academic_activity_submission_files")
            .select("id,submission_id,storage_path,file_name,size_bytes")
            .in("submission_id", submissionIds),
          supabase
            .from("academic_activity_submission_reviews")
            .select("id,submission_id,attempt_number,status,awarded_points,feedback,reviewed_at")
            .in("submission_id", submissionIds)
            .order("reviewed_at", { ascending: false }),
        ]);
        if (fileResult.error) throw fileResult.error;
        if (historyResult.error) throw historyResult.error;
        setAttachments((fileResult.data ?? []) as unknown as Attachment[]);
        setHistory((historyResult.data ?? []) as unknown as Review[]);
      } else {
        setAttachments([]);
        setHistory([]);
      }
      setAccess("allowed");
    } catch (cause) {
      console.error("No fue posible cargar la bandeja de tutoría:", cause);
      setError(friendlyError(cause, "No fue posible consultar las entregas."));
      setAccess("error");
    } finally {
      setLoading(false);
    }
  }, [applyForm, router, supabase]);
  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (active) return load();
    });
    return () => {
      active = false;
    };
  }, [load]);
  const selected = items.find((x) => x.id === selectedId) ?? null;
  // Nota del curso del estudiante cuya entrega se revisa (la calcula la base de datos).
  const selectedEnrollmentId = selected?.enrollment_id ?? null;
  useEffect(() => {
    if (!selectedEnrollmentId) return;
    let active = true;
    void Promise.resolve().then(async () => {
      if (!active) return;
      setGradeLoading(true);
      setGradeError("");
      const { data, error: gradeLoadError } = await supabase.rpc("get_course_grade", {
        p_enrollment_id: selectedEnrollmentId,
      });
      if (!active) return;
      if (gradeLoadError) {
        setCourseGrade(null);
        setGradeError("No fue posible consultar la nota del curso.");
      } else {
        setCourseGrade(parseCourseGrade(data));
      }
      setGradeLoading(false);
    });
    return () => {
      active = false;
    };
  }, [selectedEnrollmentId, supabase]);
  const selectedCriteria = criteria.filter((x) => x.activity_id === selected?.activity_id);
  const visible = items.filter(
    (x) =>
      (filter === "Todas" || (filter === "Pendientes" && x.status === "submitted") || false) &&
      (!search.trim() ||
        [
          x.studentName,
          x.academic_activities.title,
          x.academic_activities.courses?.title ?? "",
        ].some((v) => v.toLocaleLowerCase("es").includes(search.trim().toLocaleLowerCase("es")))),
  );
  const { total, max } = computeTotals({
    criteria: selectedCriteria,
    scores,
    overall,
    totalPoints: selected?.academic_activities.total_points ?? 0,
  });
  const selectedDraftKey = reviewDraftKey(userId, selected);
  // Autoguardado local (0,8 s tras dejar de escribir). Sin contenido real, no se guarda nada.
  useEffect(() => {
    if (!selectedDraftKey) return;
    const timer = window.setTimeout(() => {
      const hasScores = Object.keys(scores).length > 0;
      const hasWork = feedback.trim() !== "" || hasScores || overall !== "0";
      draftStore.save(
        selectedDraftKey,
        hasWork
          ? {
              feedback,
              overall,
              scores: hasScores ? JSON.stringify(scores) : "",
              decision,
            }
          : {},
      );
    }, 800);
    return () => window.clearTimeout(timer);
  }, [selectedDraftKey, feedback, scores, overall, decision]);
  function choose(item: Submission) {
    applyForm(item);
    setNotice("");
    setError("");
  }
  async function openAttachment(file: Attachment) {
    const { data, error: e } = await supabase.storage
      .from("academic-activity-submissions")
      .createSignedUrl(file.storage_path, 60);
    if (e) {
      setError(friendlyError(e, "No fue posible abrir el archivo."));
      return;
    }
    window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  }
  async function saveReview() {
    if (!selected) return;
    const problem = validateReview({
      decision,
      criteria: selectedCriteria,
      scores,
      overall,
      totalPoints: selected.academic_activities.total_points,
      feedback,
    });
    if (problem) {
      setError(problem);
      return;
    }
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const rubricScores = buildRubricScores({ decision, criteria: selectedCriteria, scores });
      const { error: e } = await supabase.rpc("review_academic_activity_submission", {
        p_submission_id: selected.id,
        p_awarded_points: decision === "graded" ? total : 0,
        p_feedback: feedback.trim(),
        p_status: decision,
        p_rubric_scores: rubricScores,
      });
      if (e) throw e;
      draftStore.clear(selectedDraftKey);
      setNotice(
        decision === "graded"
          ? "Calificación guardada y registrada en el historial."
          : "Se solicitaron ajustes y la entrega quedó habilitada para corrección.",
      );
      await load();
    } catch (cause) {
      setError(
        friendlyError(cause, "No fue posible guardar la revisión.", {
          hasLocalDraft: feedback.trim() !== "",
        }),
      );
    } finally {
      setBusy(false);
    }
  }
  if (access === "checking" || loading)
    return (
      <main id="contenido" className="flex min-h-screen items-center justify-center bg-background">
        <Spinner />
      </main>
    );
  if (access !== "allowed")
    return (
      <StatusScreen
        title={access === "denied" ? "Acceso restringido" : "No fue posible abrir la bandeja"}
        message={error || "Este espacio está habilitado para tutores con asignación vigente."}
        actionLabel="Volver a tutoría"
        onAction={() => router.push("/dashboard/tutor")}
      />
    );
  return (
    <main id="contenido" className="min-h-screen bg-background text-foreground">
      <header>
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-5 pt-6 pb-0 md:px-8">
          <div>
            <p className="text-xs text-muted-fg">Revisión y evaluación de actividades</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => void load()}
              className="rounded-xl border border-line px-3 py-2 text-xs font-semibold text-muted-fg"
            >
              Actualizar
            </button>
            <button
              type="button"
              onClick={() => router.push("/dashboard/tutor")}
              className="rounded-xl border border-line px-3 py-2 text-xs font-semibold text-muted-fg"
            >
              Volver a tutoría
            </button>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-[1500px] space-y-6 px-5 py-7 md:px-8">
        <section>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-decom-teal-text">
            Acompañamiento y evaluación
          </p>
          <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">Revisión de entregas</h1>
          <p className="mt-2 text-sm text-muted-fg">
            Las entregas y calificaciones de esta bandeja provienen de Supabase.
          </p>
        </section>
        <section className="grid gap-4 sm:grid-cols-2">
          {[
            { label: "Entregas por revisar", value: items.length },
            {
              label: "Actividades con entregas",
              value: new Set(items.map((item) => item.activity_id)).size,
            },
          ].map((x) => (
            <article key={x.label} className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-xs text-muted-fg">{x.label}</p>
              <p className="mt-2 text-3xl font-extrabold">{x.value}</p>
            </article>
          ))}
        </section>
        {error && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs text-red-700">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="rounded-xl bg-teal-50 p-3 text-xs text-teal-800">
            {notice}
          </p>
        )}
        <section className="grid items-start gap-5 xl:grid-cols-[minmax(290px,0.8fr)_minmax(0,1.7fr)]">
          <aside className="rounded-3xl border border-line bg-surface p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Bandeja de entregas</h2>
              <span className="text-xs text-muted-fg">{visible.length}</span>
            </div>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Buscar estudiante o actividad"
              placeholder="Buscar estudiante o actividad..."
              className="mt-4 w-full rounded-xl border border-line px-3 py-2.5 text-sm"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              {["Todas", "Pendientes"].map((x) => (
                <button
                  key={x}
                  type="button"
                  onClick={() => setFilter(x)}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${filter === x ? "bg-decom-blue text-white" : "bg-surface-muted text-muted-fg"}`}
                >
                  {x}
                </button>
              ))}
            </div>
            <div className="mt-4 space-y-2">
              {visible.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => choose(item)}
                  className={`w-full rounded-2xl border p-4 text-left ${selected?.id === item.id ? "border-decom-blue bg-sky-50/70" : "border-line-soft"}`}
                >
                  <span className="block text-xs font-bold">{item.academic_activities.title}</span>
                  <span className="mt-1 block text-[11px] text-muted-fg">{item.studentName}</span>
                  <span className="mt-2 inline-flex rounded-full bg-surface-muted px-2 py-1 text-[10px] font-semibold text-muted-fg">
                    {statusLabel[item.status] ?? item.status} · intento {item.attempt_number}
                  </span>
                  {isLateSubmission({
                    dueAt: item.effectiveDueAt,
                    submittedAt: item.submitted_at,
                  }) && (
                    <span className="ml-1 mt-2 inline-flex rounded-full bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-900">
                      Fuera de plazo
                    </span>
                  )}
                </button>
              ))}
              {visible.length === 0 && (
                <p className="rounded-xl border border-dashed border-line p-6 text-center text-xs text-muted-fg">
                  No hay entregas para este filtro.
                </p>
              )}
            </div>
          </aside>
          {selected ? (
            <div className="space-y-5">
              <section className="rounded-3xl border border-line bg-surface p-5 shadow-sm md:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-decom-teal-text">
                      Intento {selected.attempt_number}
                    </p>
                    <h2 className="mt-2 text-xl font-bold">{selected.academic_activities.title}</h2>
                    <p className="mt-1 text-sm text-muted-fg">
                      {selected.studentName} ·{" "}
                      {selected.academic_activities.courses?.title ?? "Curso"}
                    </p>
                  </div>
                  <span className="flex flex-wrap gap-2">
                    {isLateSubmission({
                      dueAt: selected.effectiveDueAt,
                      submittedAt: selected.submitted_at,
                    }) && (
                      <span className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">
                        Entregada fuera de plazo
                      </span>
                    )}
                    <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
                      {statusLabel[selected.status] ?? selected.status}
                    </span>
                  </span>
                </div>
                <div className="mt-5 rounded-2xl bg-surface-muted p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-fg">
                    Respuesta del estudiante
                  </p>
                  {selected.response_text && (
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-foreground">
                      {selected.response_text}
                    </p>
                  )}
                  {selected.external_url && (
                    <a
                      href={selected.external_url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 block break-all text-sm text-decom-blue-text underline"
                    >
                      Abrir enlace enviado
                    </a>
                  )}
                  {!selected.response_text && !selected.external_url && (
                    <p className="mt-2 text-xs text-muted-fg">
                      La entrega contiene archivos adjuntos.
                    </p>
                  )}
                  <p className="mt-3 text-[11px] text-muted-fg">
                    Recibida:{" "}
                    {selected.submitted_at
                      ? new Date(selected.submitted_at).toLocaleString("es-CO")
                      : "Fecha no disponible"}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-fg">
                    Fecha límite:{" "}
                    {selected.effectiveDueAt
                      ? new Date(selected.effectiveDueAt).toLocaleString("es-CO")
                      : "Sin fecha límite"}
                  </p>
                </div>
                {attachments
                  .filter((x) => x.submission_id === selected.id)
                  .map((file) => (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => void openAttachment(file)}
                      className="mr-2 mt-3 rounded-lg border border-line px-3 py-2 text-xs font-semibold text-decom-blue-text underline"
                    >
                      Ver archivo: {file.file_name}
                    </button>
                  ))}
                <div className="mt-6 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold">Rúbrica de evaluación</h3>
                    <p className="mt-1 text-xs text-muted-fg">
                      Califica cada criterio sin exceder su máximo.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#EAF5F8] px-4 py-2 text-right">
                    <p className="text-[10px] font-semibold uppercase text-muted-fg">Puntaje</p>
                    <p className="text-xl font-extrabold text-decom-blue-text">
                      {total} / {max}
                    </p>
                  </div>
                </div>
                {selectedCriteria.length ? (
                  selectedCriteria.map((c) => (
                    <div
                      key={c.id}
                      className="mt-3 grid gap-3 rounded-2xl border border-line-soft p-4 sm:grid-cols-[1fr_110px]"
                    >
                      <div>
                        <p className="text-sm font-semibold">{c.title}</p>
                        {c.description && (
                          <p className="mt-1 text-xs text-muted-fg">{c.description}</p>
                        )}
                        <p className="mt-2 text-[10px] text-muted-fg">Máximo: {c.max_points}</p>
                      </div>
                      <label className="text-[10px] font-semibold text-muted-fg">
                        Puntos
                        <input
                          type="number"
                          min={0}
                          max={c.max_points}
                          step="0.01"
                          value={scores[c.id] ?? ""}
                          onChange={(e) =>
                            setScores((current) => ({
                              ...current,
                              [c.id]: Math.max(
                                0,
                                Math.min(Number(c.max_points), Number(e.target.value) || 0),
                              ),
                            }))
                          }
                          className="mt-1 w-full rounded-xl border border-line px-3 py-2 text-sm font-bold"
                        />
                      </label>
                    </div>
                  ))
                ) : (
                  <label className="mt-4 block text-xs font-semibold">
                    Puntaje obtenido
                    <input
                      type="number"
                      min="0"
                      max={selected.academic_activities.total_points}
                      step="0.01"
                      value={overall}
                      onChange={(e) => setOverall(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-line px-3 py-2.5 text-sm"
                    />
                  </label>
                )}
                <label className="mt-5 block text-sm font-bold">
                  Retroalimentación
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    rows={4}
                    maxLength={4000}
                    placeholder="Describe los logros y, si corresponde, los ajustes necesarios..."
                    className="mt-2 w-full rounded-xl border border-line px-4 py-3 text-sm leading-6"
                  />
                </label>
                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setDecision("graded")}
                    className={`rounded-xl border px-4 py-3 text-xs font-semibold ${decision === "graded" ? "border-decom-blue bg-sky-50 text-decom-blue-text" : "border-line text-muted-fg"}`}
                  >
                    Calificar entrega
                  </button>
                  <button
                    type="button"
                    onClick={() => setDecision("changes_requested")}
                    className={`rounded-xl border px-4 py-3 text-xs font-semibold ${decision === "changes_requested" ? "border-amber-300 bg-amber-50 text-amber-800" : "border-line text-muted-fg"}`}
                  >
                    Solicitar ajustes
                  </button>
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void saveReview()}
                  className="mt-4 w-full rounded-xl bg-decom-blue px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {busy
                    ? "Guardando..."
                    : decision === "graded"
                      ? "Guardar calificación"
                      : "Enviar solicitud de ajustes"}
                </button>
              </section>
              <div className="[&>section]:mt-0">
                <CourseGradeCard
                  grade={courseGrade}
                  loading={gradeLoading}
                  error={gradeError}
                  audience="tutor"
                  title="Nota del curso del estudiante"
                />
              </div>
              <section className="rounded-3xl border border-line bg-surface p-5">
                <h3 className="text-sm font-bold">Historial de revisiones</h3>
                {history.filter((x) => x.submission_id === selected.id).length ? (
                  history
                    .filter(
                      (x) =>
                        (x as Review & { submission_id?: string }).submission_id === selected.id,
                    )
                    .map((item) => (
                      <article key={item.id} className="mt-3 border-l-2 border-decom-teal pl-3">
                        <p className="text-xs font-bold">
                          {statusLabel[item.status] ?? "Calificada"} · intento {item.attempt_number}
                        </p>
                        {item.awarded_points !== null && (
                          <p className="mt-1 text-xs">{item.awarded_points} puntos</p>
                        )}
                        {item.feedback && (
                          <p className="mt-1 whitespace-pre-wrap text-xs text-muted-fg">
                            {item.feedback}
                          </p>
                        )}
                        <p className="mt-1 text-[10px] text-muted-fg">
                          {new Date(item.reviewed_at).toLocaleString("es-CO")}
                        </p>
                      </article>
                    ))
                ) : (
                  <p className="mt-3 text-xs text-muted-fg">No hay revisiones anteriores.</p>
                )}
              </section>
            </div>
          ) : (
            <section className="rounded-3xl border border-line bg-surface p-12 text-center text-sm text-muted-fg">
              Selecciona una entrega para revisarla.
            </section>
          )}
        </section>
      </div>
    </main>
  );
}
