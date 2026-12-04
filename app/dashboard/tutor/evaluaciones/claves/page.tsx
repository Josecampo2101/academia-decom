"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Spinner } from "@/components/ui/Spinner";
import { StatusScreen } from "@/components/ui/StatusScreen";
import { loadReviewerAccess, type ReviewableCourse } from "@/lib/academic/reviewer-courses";
import {
  answerKeyAsList,
  isCorrectOption,
  questionOptions,
  questionTypeLabel,
  sortedQuestions,
  summarizeAssessment,
  type AnswerKeyAssessment,
} from "@/lib/academic/answer-keys.mjs";

type AccessState = "checking" | "allowed" | "denied" | "error";

/**
 * Claves de respuesta de los exámenes, solo para quien revisa el curso.
 * Las claves nunca se guardan en el navegador (ni caché ni almacenamiento): se piden a la base cada vez
 * con get_course_assessment_answer_keys, que rechaza a estudiantes y a quien no revisa ese curso.
 */
export default function AnswerKeysPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [access, setAccess] = useState<AccessState>("checking");
  const [courses, setCourses] = useState<ReviewableCourse[]>([]);
  const [courseId, setCourseId] = useState("");
  const [assessments, setAssessments] = useState<AnswerKeyAssessment[]>([]);
  const [loadingKeys, setLoadingKeys] = useState(false);
  const [keysError, setKeysError] = useState("");

  // Pedir las claves de un curso (se llama al validar el acceso y al cambiar de curso).
  const loadKeys = useCallback(
    async (id: string) => {
      setKeysError("");
      setAssessments([]);
      if (!id) return;
      setLoadingKeys(true);
      try {
        const { data, error } = await supabase.rpc("get_course_assessment_answer_keys", {
          p_course_id: id,
        });
        if (error) throw error;
        setAssessments(Array.isArray(data) ? (data as unknown as AnswerKeyAssessment[]) : []);
      } catch (error) {
        console.error("No fue posible cargar las claves del curso:", error);
        setKeysError(
          "No pudimos cargar las claves de este curso. Verifica que lo revisas e intenta de nuevo.",
        );
      } finally {
        setLoadingKeys(false);
      }
    },
    [supabase],
  );

  // 1) Verificar sesión y qué cursos puede revisar la persona.
  useEffect(() => {
    let active = true;
    async function verifyAccess() {
      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();
        if (!active) return;
        if (authError || !user) {
          router.replace("/conexion");
          return;
        }
        const reviewer = await loadReviewerAccess(supabase, user.id);
        if (!active) return;
        if (!reviewer.allowed) {
          setAccess("denied");
          return;
        }
        const firstCourseId = reviewer.courses[0]?.id ?? "";
        setCourses(reviewer.courses);
        setCourseId(firstCourseId);
        setAccess("allowed");
        void loadKeys(firstCourseId);
      } catch (error) {
        console.error("No fue posible validar el acceso a las claves de examen:", error);
        if (active) setAccess("error");
      }
    }
    void verifyAccess();
    return () => {
      active = false;
    };
  }, [router, supabase, loadKeys]);

  if (access === "checking") {
    return (
      <main id="contenido" className="flex min-h-screen items-center justify-center bg-background">
        <Spinner />
      </main>
    );
  }

  if (access !== "allowed") {
    return (
      <StatusScreen
        title={access === "error" ? "No pudimos validar tu acceso" : "Acceso restringido"}
        message={
          access === "error"
            ? "Intenta nuevamente."
            : "Este espacio está habilitado para quien revisa los cursos: tutores, coordinadores, editores académicos y administración nacional."
        }
        actionLabel="Volver al panel"
        onAction={() => router.push("/dashboard/tutor")}
      />
    );
  }

  return (
    <main id="contenido" className="min-h-screen bg-background text-foreground">
      <header>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 pt-6 pb-0 md:px-8">
          <p className="text-xs text-muted-fg">Claves de respuesta</p>
          <button
            type="button"
            onClick={() => router.push("/dashboard/tutor/evaluaciones")}
            className="rounded-xl border border-line px-4 py-2.5 text-xs font-semibold text-muted-fg"
          >
            Volver a evaluaciones
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-4xl space-y-6 px-5 py-7 md:px-8 md:py-9">
        <section>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-decom-teal-text">
            Evaluación del aprendizaje
          </p>
          <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">Claves de los exámenes</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-fg">
            Consulta las respuestas correctas para calificar con criterio. Es información
            confidencial: no la compartas con los estudiantes.
          </p>
        </section>

        {courses.length === 0 ? (
          <p className="rounded-2xl border border-line bg-surface p-5 text-sm text-muted-fg">
            Todavía no tienes cursos para revisar.
          </p>
        ) : (
          <label className="block text-sm font-semibold">
            Curso
            <select
              value={courseId}
              onChange={(event) => {
                setCourseId(event.target.value);
                void loadKeys(event.target.value);
              }}
              className="mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 font-normal"
            >
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
          </label>
        )}

        {loadingKeys ? (
          <div className="flex justify-center py-10">
            <Spinner />
          </div>
        ) : keysError ? (
          <p role="alert" className="rounded-2xl border border-line bg-surface p-5 text-sm">
            {keysError}
          </p>
        ) : courseId && assessments.length === 0 ? (
          <p className="rounded-2xl border border-line bg-surface p-5 text-sm text-muted-fg">
            Este curso no tiene exámenes todavía.
          </p>
        ) : (
          assessments.map((assessment) => {
            const summary = summarizeAssessment(assessment);
            return (
              <section
                key={assessment.assessment_id}
                className="space-y-4 rounded-2xl border border-line bg-surface p-5"
              >
                <div>
                  <h2 className="text-lg font-bold">{assessment.assessment_title}</h2>
                  <p className="mt-1 text-xs text-muted-fg">
                    {summary.questionCount} preguntas · {summary.totalPoints} puntos
                    {assessment.passing_score !== null
                      ? ` · aprueba con ${assessment.passing_score} %`
                      : ""}
                    {summary.withoutKey > 0 ? ` · ${summary.withoutKey} sin clave cargada` : ""}
                  </p>
                </div>

                <ol className="space-y-4">
                  {sortedQuestions(assessment).map((question, index) => {
                    const options = questionOptions(question);
                    const correct = answerKeyAsList(question);
                    return (
                      <li key={question.question_id} className="rounded-xl border border-line p-4">
                        <p className="text-xs text-muted-fg">
                          Pregunta {index + 1} · {questionTypeLabel(question.question_type)} ·{" "}
                          {question.points} {question.points === 1 ? "punto" : "puntos"}
                        </p>
                        <p className="mt-1 text-sm font-semibold">{question.prompt}</p>

                        {options.length > 0 ? (
                          <ul className="mt-3 space-y-1.5">
                            {options.map((option) => {
                              const ok = isCorrectOption(question, option);
                              return (
                                <li
                                  key={option}
                                  className={`rounded-lg px-3 py-2 text-sm ${
                                    ok
                                      ? "bg-decom-teal/15 font-semibold"
                                      : "border border-line text-muted-fg"
                                  }`}
                                >
                                  {ok ? "✓ " : ""}
                                  {option}
                                </li>
                              );
                            })}
                          </ul>
                        ) : null}

                        {options.length === 0 ? (
                          <p className="mt-3 text-sm">
                            <span className="font-semibold">Respuestas aceptadas: </span>
                            {correct.length > 0 ? correct.join(" · ") : "Sin clave cargada"}
                          </p>
                        ) : correct.length === 0 ? (
                          <p className="mt-3 text-sm text-muted-fg">Sin clave cargada</p>
                        ) : null}
                      </li>
                    );
                  })}
                </ol>
              </section>
            );
          })
        )}
      </div>
    </main>
  );
}
