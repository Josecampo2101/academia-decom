"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { friendlyError } from "@/lib/errors/friendly-error.mjs";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { SupabaseClient } from "@supabase/supabase-js";
import { CourseGradeCard } from "@/components/academic/CourseGradeCard";
import { LessonBody } from "@/components/lessons/LessonBody";
import { LessonCards } from "@/components/lessons/LessonCards";
import { CardReward, CourseInfographic } from "@/components/collectibles/Collectibles";
import { cardFor } from "@/lib/collectibles/catalog.mjs";
import { getLessonCards } from "@/lib/lessons/cards.mjs";
import { MaterialMedia } from "@/components/lessons/MaterialMedia";
import { LessonCheck } from "@/components/lessons/LessonCheck";
import { parseCourseGrade, type CourseGrade } from "@/lib/academic/course-grade.mjs";
import { catalogKey, readCatalogCache, writeCatalogCache } from "@/lib/dashboard/catalog-cache.mjs";
import { requestAchievementsCheck } from "@/lib/notifications/achievements";

type Enrollment = { id: string; course_id: string; status: string };
type Course = { id: string; title: string; description: string | null; code: string | null };
type Module = {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  sort_order: number;
};
type Lesson = {
  id: string;
  module_id: string;
  title: string;
  summary: string | null;
  objectives: string[];
  content: unknown;
  estimated_minutes: number | null;
  sort_order: number;
};
type Progress = {
  id: string;
  enrollment_id: string;
  lesson_id: string;
  status: "in_progress" | "completed";
};
type Material = {
  id: string;
  title: string;
  description: string | null;
  material_type: string;
  storage_path: string | null;
  external_url: string | null;
  content: string | null;
};

const labels: Record<string, string> = {
  lesson_text: "Lectura / guía",
  pdf: "PDF",
  document: "Documento",
  presentation: "Presentación",
  image: "Imagen / infografía",
  infographic: "Infografía",
  audio: "Audio",
  video: "Video",
  worksheet: "Taller",
  external_link: "Enlace externo",
  other: "Otro recurso",
};
function bodyText(value: unknown) {
  if (typeof value === "string") return value;
  if (value && typeof value === "object") {
    const item = value as Record<string, unknown>;
    for (const key of ["markdown", "content", "text", "body"])
      if (typeof item[key] === "string") return item[key] as string;
  }
  return "";
}

export default function FormationPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient() as unknown as SupabaseClient, []);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [modules, setModules] = useState<Module[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [progress, setProgress] = useState<Progress[]>([]);
  const [selectedEnrollmentId, setSelectedEnrollmentId] = useState("");
  const [selectedLessonId, setSelectedLessonId] = useState("");
  const [materials, setMaterials] = useState<Material[]>([]);
  const [step, setStep] = useState(1);
  const [noQuestions, setNoQuestions] = useState(false);
  const [cardsDoneIds, setCardsDoneIds] = useState<Set<string>>(new Set());
  const [courseGrade, setCourseGrade] = useState<CourseGrade | null>(null);
  const [gradeLoading, setGradeLoading] = useState(false);
  const [gradeError, setGradeError] = useState("");
  const enrollment = enrollments.find((item) => item.id === selectedEnrollmentId);
  const course = courses.find((item) => item.id === enrollment?.course_id);
  const courseModules = modules.filter((item) => item.course_id === enrollment?.course_id);
  const courseLessons = lessons.filter((item) =>
    courseModules.some((courseModule) => courseModule.id === item.module_id),
  );
  const moduleOrder = new Map(courseModules.map((item) => [item.id, item.sort_order]));
  const orderedLessons = [...courseLessons].sort(
    (a, b) =>
      (moduleOrder.get(a.module_id) ?? 0) - (moduleOrder.get(b.module_id) ?? 0) ||
      a.sort_order - b.sort_order,
  );
  const doneIds = new Set(
    progress
      .filter((item) => item.enrollment_id === selectedEnrollmentId && item.status === "completed")
      .map((item) => item.lesson_id),
  );
  // La clase en curso es la primera sin completar; las siguientes quedan bloqueadas hasta terminarla.
  const currentLesson =
    orderedLessons.find((item) => !doneIds.has(item.id)) ??
    orderedLessons[orderedLessons.length - 1];
  const selectedLesson = lessons.find((item) => item.id === selectedLessonId);
  const nextLesson = selectedLesson
    ? orderedLessons[orderedLessons.findIndex((item) => item.id === selectedLesson.id) + 1]
    : undefined;
  const completed = courseLessons.filter((lesson) =>
    progress.some(
      (item) =>
        item.enrollment_id === selectedEnrollmentId &&
        item.lesson_id === lesson.id &&
        item.status === "completed",
    ),
  ).length;
  const percent = courseLessons.length ? Math.round((completed / courseLessons.length) * 100) : 0;

  const loadMaterials = useCallback(
    async (id: string) => {
      if (!id) {
        setMaterials([]);
        return;
      }
      const { data, error: loadError } = await supabase
        .from("lesson_materials")
        .select("id,title,description,material_type,storage_path,external_url,content")
        .eq("lesson_id", id)
        .eq("status", "published")
        .order("sort_order");
      if (loadError) throw loadError;
      setMaterials((data ?? []) as Material[]);
    },
    [supabase],
  );

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();
        if (authError || !user) {
          router.replace("/conexion");
          return;
        }
        const { data: enrollmentRows, error: enrollmentError } = await supabase
          .from("course_enrollments")
          .select("id,course_id,status")
          .eq("user_id", user.id)
          .eq("status", "active")
          .order("enrolled_at", { ascending: false });
        if (enrollmentError) throw enrollmentError;
        const rows = (enrollmentRows ?? []) as Enrollment[];
        if (!active) return;
        setEnrollments(rows);
        setSelectedEnrollmentId(rows[0]?.id ?? "");
        const courseIds = [...new Set(rows.map((item) => item.course_id))];
        if (!courseIds.length) return;
        // El progreso es del estudiante y cambia seguido: SIEMPRE se lee fresco, y en paralelo con el catálogo.
        // (Promise.resolve la dispara ya: la consulta de Supabase es "perezosa" y no sale hasta que alguien la espera.)
        const progressRequest = Promise.resolve(
          supabase
            .from("lesson_progress")
            .select("id,enrollment_id,lesson_id,status")
            .in(
              "enrollment_id",
              rows.map((item) => item.id),
            ),
        );

        // El catálogo (cursos, módulos, lecciones) casi no cambia: se reutiliza hasta 5 minutos en esta sesión
        // del navegador. Si no hay copia válida, se consulta la base como siempre.
        type Catalog = { courses: Course[]; modules: Module[]; lessons: Lesson[] };
        const cacheKey = catalogKey(user.id, courseIds);
        const cached = readCatalogCache(window.sessionStorage, cacheKey) as Catalog | null;
        const cacheOk =
          !!cached &&
          Array.isArray(cached.courses) &&
          Array.isArray(cached.modules) &&
          Array.isArray(cached.lessons);

        let catalog: Catalog;
        if (cacheOk && cached) {
          catalog = cached;
        } else {
          const { data: courseRows, error: courseError } = await supabase
            .from("courses")
            .select("id,title,description,code")
            .in("id", courseIds)
            .eq("status", "published");
          if (courseError) throw courseError;
          const { data: moduleRows, error: moduleError } = await supabase
            .from("course_modules")
            .select("id,course_id,title,description,sort_order")
            .in("course_id", courseIds)
            .eq("status", "published")
            .order("sort_order");
          if (moduleError) throw moduleError;
          const moduleData = (moduleRows ?? []) as Module[];
          const moduleIds = moduleData.map((item) => item.id);
          const { data: lessonRows, error: lessonError } = moduleIds.length
            ? await supabase
                .from("lessons")
                .select(
                  "id,module_id,title,summary,objectives,content,estimated_minutes,sort_order",
                )
                .in("module_id", moduleIds)
                .eq("status", "published")
                .order("sort_order")
            : { data: [], error: null };
          if (lessonError) throw lessonError;
          catalog = {
            courses: (courseRows ?? []) as Course[],
            modules: moduleData,
            lessons: (lessonRows ?? []) as Lesson[],
          };
          writeCatalogCache(window.sessionStorage, cacheKey, catalog);
        }

        const { data: progressRows, error: progressError } = await progressRequest;
        if (progressError) throw progressError;
        if (!active) return;
        setCourses(catalog.courses);
        setModules(catalog.modules);
        setLessons(catalog.lessons);
        setProgress((progressRows ?? []) as Progress[]);
      } catch (e) {
        if (active) setError(friendlyError(e, "No fue posible cargar tu formación."));
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [router, supabase]);

  useEffect(() => {
    void Promise.resolve().then(() => {
      if (!selectedEnrollmentId) return;
      const selected = enrollments.find((item) => item.id === selectedEnrollmentId);
      const availableModules = modules.filter((item) => item.course_id === selected?.course_id);
      const availableLessons = lessons.filter((item) =>
        availableModules.some((itemModule) => itemModule.id === item.module_id),
      );
      if (!availableLessons.some((item) => item.id === selectedLessonId)) {
        const order = new Map(availableModules.map((item) => [item.id, item.sort_order]));
        const sorted = [...availableLessons].sort(
          (a, b) =>
            (order.get(a.module_id) ?? 0) - (order.get(b.module_id) ?? 0) ||
            a.sort_order - b.sort_order,
        );
        const done = new Set(
          progress
            .filter(
              (item) => item.enrollment_id === selectedEnrollmentId && item.status === "completed",
            )
            .map((item) => item.lesson_id),
        );
        setSelectedLessonId((sorted.find((item) => !done.has(item.id)) ?? sorted[0])?.id ?? "");
      }
    });
  }, [selectedEnrollmentId, enrollments, modules, lessons, selectedLessonId, progress]);

  // Al cambiar de clase se vuelve al primer paso.
  useEffect(() => {
    void Promise.resolve().then(() => {
      setStep(1);
      setNoQuestions(false);
    });
  }, [selectedLessonId]);

  // La base de datos completa la clase al aprobar las preguntas: aquí solo se vuelve a leer el avance.
  const refreshProgress = useCallback(async () => {
    if (!selectedEnrollmentId) return;
    const { data } = await supabase
      .from("lesson_progress")
      .select("id,enrollment_id,lesson_id,status")
      .eq("enrollment_id", selectedEnrollmentId);
    if (data)
      setProgress((current) => [
        ...current.filter((item) => item.enrollment_id !== selectedEnrollmentId),
        ...(data as Progress[]),
      ]);
  }, [selectedEnrollmentId, supabase]);
  const markNoQuestions = useCallback(() => setNoQuestions(true), []);
  const lessonCards = selectedLesson ? getLessonCards(selectedLesson.title) : null;
  // Tarjeta coleccionable de la clase: se entrega al aprobarla.
  const lessonCard = selectedLesson ? cardFor(course?.code, selectedLesson.title) : null;
  const markCardsDone = useCallback((id: string) => {
    setCardsDoneIds((current) => (current.has(id) ? current : new Set(current).add(id)));
  }, []);
  // Sin tarjetas para la clase, o con la clase ya completada, no se bloquea el paso 1.
  const cardsReady =
    !lessonCards ||
    !selectedLesson ||
    doneIds.has(selectedLesson.id) ||
    cardsDoneIds.has(selectedLesson.id);

  // La nota final la calcula la base de datos; aquí solo se consulta la de la matrícula elegida.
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
        setGradeError("No fue posible consultar la nota en este momento.");
      } else {
        setCourseGrade(parseCourseGrade(data));
      }
      setGradeLoading(false);
    });
    return () => {
      active = false;
    };
  }, [selectedEnrollmentId, supabase]);

  useEffect(() => {
    if (selectedLessonId)
      void Promise.resolve()
        .then(() => loadMaterials(selectedLessonId))
        .catch((e) => setError(friendlyError(e, "No fue posible completar la acción.")));
  }, [selectedLessonId, loadMaterials]);

  async function completeLesson() {
    if (!enrollment || !selectedLesson) return;
    setBusy(true);
    setError("");
    try {
      const { data, error: saveError } = await supabase
        .from("lesson_progress")
        .upsert(
          {
            enrollment_id: enrollment.id,
            lesson_id: selectedLesson.id,
            status: "completed",
            completed_at: new Date().toISOString(),
            last_position_seconds: 0,
          },
          { onConflict: "enrollment_id,lesson_id" },
        )
        .select("id,enrollment_id,lesson_id,status")
        .single();
      if (saveError) throw saveError;
      setProgress((current) => [
        ...current.filter(
          (item) => !(item.enrollment_id === enrollment.id && item.lesson_id === selectedLesson.id),
        ),
        data as Progress,
      ]);
      // T64: la base ya creó el aviso de la lección (y de la insignia, si la ganó): que salga ya.
      requestAchievementsCheck();
    } catch (e) {
      setError(friendlyError(e, "No se pudo guardar el avance."));
    } finally {
      setBusy(false);
    }
  }

  async function openMaterial(item: Material) {
    setError("");
    if (item.external_url) {
      window.open(item.external_url, "_blank", "noopener,noreferrer");
      return;
    }
    if (item.storage_path) {
      const { data, error: urlError } = await supabase.storage
        .from("academic-lesson-materials")
        .createSignedUrl(item.storage_path, 300);
      if (urlError) {
        setError(friendlyError(urlError, "No fue posible completar la acción."));
        return;
      }
      const anchor = document.createElement("a");
      anchor.href = data.signedUrl;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.click();
    }
  }

  if (loading)
    return (
      <main
        id="contenido"
        className="grid min-h-screen place-items-center bg-background text-sm text-muted-fg"
      >
        Cargando tu ruta de aprendizaje...
      </main>
    );
  return (
    <main id="contenido" className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-decom-blue-text">
              Escuela de Comunicadores D34 · Formación
            </p>
            <h1 className="mt-2 text-3xl font-bold">Mi aprendizaje</h1>
            <p className="mt-2 text-sm text-muted-fg">
              Estudia las lecciones publicadas y registra tu avance.
            </p>
          </div>
          <button
            onClick={() => router.push("/dashboard/espacio")}
            className="rounded-xl border border-line bg-surface px-4 py-3 text-sm font-semibold"
          >
            Volver a mi espacio
          </button>
        </header>
        {error && (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            {error}
          </div>
        )}
        {!enrollments.length ? (
          <section className="mt-8 rounded-2xl border border-dashed border-line bg-surface p-10 text-center">
            <h2 className="text-xl font-bold">Aún no tienes cursos asignados</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted-fg">
              Cuando la dirección distrital o administración nacional registre tu matrícula, aquí
              aparecerán tus cursos y los materiales publicados.
            </p>
          </section>
        ) : (
          <>
            <section className="mt-7 rounded-2xl border border-line bg-surface p-5">
              <label className="block text-sm font-semibold">
                Mi curso
                <select
                  value={selectedEnrollmentId}
                  onChange={(e) => setSelectedEnrollmentId(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-line bg-surface px-3 py-3 text-sm sm:max-w-xl"
                >
                  {enrollments.map((item) => (
                    <option key={item.id} value={item.id}>
                      {courses.find((c) => c.id === item.course_id)?.title ?? "Curso asignado"}
                    </option>
                  ))}
                </select>
              </label>
              <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-decom-blue-text">
                    Progreso del curso
                  </p>
                  <p className="mt-1 text-2xl font-bold">{percent}%</p>
                </div>
                <p className="text-sm text-muted-fg">
                  {completed} de {courseLessons.length} lecciones completadas
                </p>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-muted">
                <div
                  className="h-full rounded-full bg-decom-teal transition-all"
                  style={{ width: percent + "%" }}
                />
              </div>
              {course?.description && (
                <p className="mt-4 text-sm leading-6 text-muted-fg">{course.description}</p>
              )}
              {courseLessons.length > 0 && completed === courseLessons.length && (
                <CourseInfographic courseCode={course?.code} />
              )}
            </section>
            <CourseGradeCard
              grade={courseGrade}
              loading={gradeLoading}
              error={gradeError}
              audience="student"
              title="Mi nota del curso"
            />
            <div className="mt-6 space-y-5">
              <nav aria-label="Ruta del curso" className="flex flex-wrap gap-2">
                {orderedLessons.map((lesson, index) => {
                  const done = doneIds.has(lesson.id);
                  const unlocked = done || lesson.id === currentLesson?.id;
                  const active = lesson.id === selectedLessonId;
                  return (
                    <button
                      key={lesson.id}
                      disabled={!unlocked}
                      onClick={() => setSelectedLessonId(lesson.id)}
                      aria-current={active ? "step" : undefined}
                      title={
                        unlocked ? lesson.title : "Se desbloquea al completar la clase anterior"
                      }
                      className={
                        "rounded-full border px-4 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50 " +
                        (active
                          ? "border-decom-blue bg-sky-50 text-decom-blue-text"
                          : "border-line-soft")
                      }
                    >
                      {done ? "✓ " : unlocked ? "" : "🔒 "}Clase {index + 1}
                    </button>
                  );
                })}
              </nav>
              <section className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
                {selectedLesson ? (
                  <>
                    <p className="text-xs font-bold uppercase tracking-wide text-decom-blue-text">
                      {courseModules.find((item) => item.id === selectedLesson.module_id)?.title ??
                        "Lección"}
                    </p>
                    <h2 className="mt-2 text-2xl font-bold">{selectedLesson.title}</h2>
                    <ol
                      className="mt-5 flex gap-2 text-xs font-semibold"
                      aria-label="Pasos de la clase"
                    >
                      {["Lee", "Mira", "Comprueba"].map((label, index) => (
                        <li
                          key={label}
                          aria-current={step === index + 1 ? "step" : undefined}
                          className={
                            "flex-1 rounded-lg px-3 py-2 text-center " +
                            (step === index + 1
                              ? "bg-decom-blue text-white"
                              : step > index + 1 || doneIds.has(selectedLesson.id)
                                ? "bg-teal-50 text-teal-800"
                                : "bg-surface-muted text-muted-fg")
                          }
                        >
                          {index + 1}. {label}
                        </li>
                      ))}
                    </ol>

                    {step === 1 && lessonCards && (
                      <LessonCards
                        key={selectedLesson.id}
                        lessonId={selectedLesson.id}
                        cards={lessonCards}
                        unlocked={doneIds.has(selectedLesson.id)}
                        onFinished={markCardsDone}
                      />
                    )}

                    {step === 1 && !lessonCards && (
                      <div className="mt-6">
                        {selectedLesson.summary && (
                          <p className="text-sm leading-6 text-muted-fg">
                            {selectedLesson.summary}
                          </p>
                        )}
                        {selectedLesson.objectives.length > 0 && (
                          <div className="mt-5 rounded-xl bg-surface-muted p-4">
                            <h3 className="font-bold">Objetivos de aprendizaje</h3>
                            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-fg">
                              {selectedLesson.objectives.map((objective, index) => (
                                <li key={index}>{objective}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {bodyText(selectedLesson.content) && (
                          <LessonBody value={bodyText(selectedLesson.content)} />
                        )}
                      </div>
                    )}

                    {step === 2 && (
                      <div className="mt-6">
                        <h3 className="font-bold">Video y materiales de la clase</h3>
                        {materials.length ? (
                          <div className="mt-3 space-y-3">
                            {materials.map((item) => (
                              <article
                                key={item.id}
                                className="rounded-xl border border-line-soft p-4"
                              >
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                  <div>
                                    <p className="font-semibold">{item.title}</p>
                                    <p className="mt-1 text-xs text-muted-fg">
                                      {labels[item.material_type] ?? item.material_type}
                                    </p>
                                    {item.description && (
                                      <p className="mt-2 text-sm text-muted-fg">
                                        {item.description}
                                      </p>
                                    )}
                                  </div>
                                  {(item.storage_path || item.external_url) && (
                                    <button
                                      onClick={() => void openMaterial(item)}
                                      className="rounded-lg bg-decom-blue px-3 py-2 text-xs font-semibold text-white"
                                    >
                                      Abrir recurso
                                    </button>
                                  )}
                                </div>
                                <MaterialMedia item={item} supabase={supabase} />
                                {item.content && (
                                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-foreground">
                                    {item.content}
                                  </p>
                                )}
                              </article>
                            ))}
                          </div>
                        ) : (
                          <p className="mt-3 rounded-xl border border-dashed border-line p-5 text-sm text-muted-fg">
                            El video de esta clase estará disponible pronto. Puedes continuar.
                          </p>
                        )}
                      </div>
                    )}

                    {step === 3 && (
                      <div className="mt-6">
                        <h3 className="font-bold">Comprueba lo que leíste</h3>
                        <p className="mt-1 mb-4 text-sm text-muted-fg">
                          Responde 3 preguntas sobre la clase. Si no las apruebas, repasa y vuelve a
                          intentarlo con otras.
                        </p>
                        <LessonCheck
                          key={selectedLesson.id}
                          lessonId={selectedLesson.id}
                          supabase={supabase}
                          alreadyDone={doneIds.has(selectedLesson.id)}
                          onPassed={() => void refreshProgress()}
                          onNotRequired={markNoQuestions}
                        />
                        {noQuestions && !doneIds.has(selectedLesson.id) && (
                          <button
                            disabled={busy}
                            onClick={() => void completeLesson()}
                            className="rounded-xl bg-decom-teal px-5 py-3 text-sm font-semibold text-decom-navy disabled:opacity-50"
                          >
                            {busy ? "Guardando..." : "Marcar como completada"}
                          </button>
                        )}
                        {doneIds.has(selectedLesson.id) && lessonCard && (
                          <CardReward card={lessonCard} />
                        )}
                        {doneIds.has(selectedLesson.id) && nextLesson && (
                          <button
                            onClick={() => setSelectedLessonId(nextLesson.id)}
                            className="mt-4 rounded-xl bg-decom-blue px-5 py-3 text-sm font-semibold text-white"
                          >
                            Continuar con la siguiente clase →
                          </button>
                        )}
                        {doneIds.has(selectedLesson.id) && !nextLesson && (
                          <p className="mt-4 rounded-xl bg-teal-50 p-4 text-sm font-semibold text-teal-800">
                            🎉 Terminaste todas las clases de este curso.
                          </p>
                        )}
                      </div>
                    )}

                    <div className="mt-7 flex items-center justify-between gap-3 border-t border-line-soft pt-5">
                      <button
                        disabled={step === 1}
                        onClick={() => setStep((current) => Math.max(1, current - 1))}
                        className="rounded-xl border border-line px-4 py-2 text-sm font-semibold disabled:opacity-40"
                      >
                        ← Anterior
                      </button>
                      {step < 3 && (
                        <button
                          disabled={step === 1 && !cardsReady}
                          onClick={() => setStep((current) => Math.min(3, current + 1))}
                          className="rounded-xl bg-decom-blue px-5 py-2 text-sm font-semibold text-white disabled:opacity-40"
                        >
                          {step === 1 ? "Ya leí, ver el video →" : "Ir a las preguntas →"}
                        </button>
                      )}
                    </div>
                  </>
                ) : (
                  <p className="py-12 text-center text-sm text-muted-fg">
                    Este curso todavía no tiene lecciones publicadas.
                  </p>
                )}
              </section>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
