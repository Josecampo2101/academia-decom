"use client";

import { Spinner } from "@/components/ui/Spinner";
import { friendlyError } from "@/lib/errors/friendly-error.mjs";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  attemptsLeft,
  findOpenAttempt,
  formatClock,
  parseStartResult,
  parseSubmitResult,
  remainingSeconds,
} from "@/lib/academic/assessment-attempt.mjs";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Json } from "@/lib/supabase/database.types";
import { requestAchievementsCheck } from "@/lib/notifications/achievements";
import { useCourseNames } from "@/components/academic/useCourseNames";

type Question = {
  id: string;
  prompt: string;
  question_type: string;
  options: Json;
  points: number;
  sort_order: number;
};
type Assessment = {
  id: string;
  title: string;
  instructions: string | null;
  assessment_type: string;
  passing_score: number;
  max_attempts: number | null;
  time_limit_minutes: number | null;
};
type Attempt = {
  id: string;
  attempt_number: number;
  status: string;
  score_percent: number | null;
  passed: boolean | null;
  manual_pending: number;
  submitted_at: string | null;
  expires_at: string | null;
};

export default function StudentAssessmentAttemptClient({ assessmentId }: { assessmentId: string }) {
  // T66: sin códigos de curso en pantalla.
  const humanize = useCourseNames();
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [loading, setLoading] = useState(true);
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [result, setResult] = useState<Attempt | null>(null);
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  // Intento en curso (lo crea la base al pulsar «Comenzar»; allí también se fija el tiempo).
  const [openAttempt, setOpenAttempt] = useState<{
    id: string;
    number: number | null;
    expiresAt: string | null;
  } | null>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    const first = window.setTimeout(() => setNow(Date.now()), 0);
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);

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
        const { data: exam, error: examError } = await supabase
          .from("academic_assessments")
          .select(
            "id,title,instructions,assessment_type,passing_score,max_attempts,time_limit_minutes",
          )
          .eq("id", assessmentId)
          .eq("status", "published")
          .maybeSingle();
        if (examError) throw examError;
        if (!exam)
          throw new Error(
            "Esta evaluación no existe, no está publicada o no tienes matrícula activa.",
          );
        const [questionResult, attemptResult] = await Promise.all([
          supabase
            .from("academic_assessment_questions")
            .select("id,prompt,question_type,options,points,sort_order")
            .eq("assessment_id", assessmentId)
            .order("sort_order"),
          supabase
            .from("academic_assessment_attempts")
            .select(
              "id,attempt_number,status,score_percent,passed,manual_pending,submitted_at,expires_at",
            )
            .eq("assessment_id", assessmentId)
            .eq("user_id", user.id)
            .order("attempt_number", { ascending: false }),
        ]);
        if (questionResult.error) throw questionResult.error;
        if (attemptResult.error) throw attemptResult.error;
        if (!active) return;
        setAssessment(exam as Assessment);
        setQuestions((questionResult.data ?? []) as Question[]);
        const loadedAttempts = (attemptResult.data ?? []) as Attempt[];
        setAttempts(loadedAttempts);
        // Si dejó un intento abierto y vigente, se retoma (el tiempo sigue corriendo en la base).
        const resumed = findOpenAttempt(loadedAttempts, Date.now());
        if (resumed) {
          setOpenAttempt({
            id: resumed.id,
            number: resumed.attempt_number,
            expiresAt: resumed.expires_at,
          });
        }
      } catch (error) {
        if (active) setNotice(friendlyError(error, "No fue posible abrir la evaluación."));
      } finally {
        if (active) setLoading(false);
      }
    }
    void Promise.resolve().then(load);
    return () => {
      active = false;
    };
  }, [assessmentId, router, supabase]);

  function setSingle(questionId: string, value: string) {
    setAnswers((current) => ({ ...current, [questionId]: value }));
  }

  function toggleMultiple(questionId: string, value: string) {
    setAnswers((current) => {
      const currentValues = Array.isArray(current[questionId])
        ? (current[questionId] as string[])
        : [];
      return {
        ...current,
        [questionId]: currentValues.includes(value)
          ? currentValues.filter((item) => item !== value)
          : [...currentValues, value],
      };
    });
  }

  async function startAttempt() {
    if (!assessment || saving) return;
    setSaving(true);
    setNotice("");
    const { data, error } = await supabase.rpc("start_academic_assessment_attempt", {
      p_assessment_id: assessment.id,
    });
    setSaving(false);
    if (error) {
      setNotice(friendlyError(error, "No fue posible comenzar el intento."));
      return;
    }
    const started = parseStartResult(data);
    if (started.kind === "max_attempts") {
      setNotice("Ya usaste todos los intentos permitidos de esta evaluación.");
      return;
    }
    if (started.kind !== "started") {
      setNotice("No fue posible comenzar el intento. Recarga la página e intenta de nuevo.");
      return;
    }
    setAnswers({});
    setResult(null);
    setAttempts((current) => [
      {
        id: started.attemptId,
        attempt_number: started.attemptNumber ?? current.length + 1,
        status: "in_progress",
        score_percent: null,
        passed: null,
        manual_pending: 0,
        submitted_at: null,
        expires_at: started.expiresAt,
      },
      ...current,
    ]);
    setOpenAttempt({
      id: started.attemptId,
      number: started.attemptNumber,
      expiresAt: started.expiresAt,
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!assessment || !questions.length || !openAttempt) return;
    const missing = questions.filter((question) => {
      const answer = answers[question.id];
      return Array.isArray(answer)
        ? answer.length === 0
        : typeof answer !== "string" || !answer.trim();
    });
    if (missing.length) {
      setNotice(`Responde todas las preguntas. Faltan ${missing.length}.`);
      return;
    }
    setSaving(true);
    setNotice("");
    const { data, error } = await supabase.rpc("submit_academic_assessment", {
      p_attempt_id: openAttempt.id,
      p_answers: Object.fromEntries(
        Object.entries(answers).map(([questionId, answer]) => [
          questionId,
          Array.isArray(answer)
            ? [...answer].sort((left, right) => left.localeCompare(right, "es"))
            : answer,
        ]),
      ) as Json,
    });
    setSaving(false);
    if (error) {
      setNotice(friendlyError(error, "No fue posible completar la acción."));
      return;
    }
    // T64: si aprobó, la base ya creó el aviso (y el de la insignia): que salga ya.
    requestAchievementsCheck();
    const outcome = parseSubmitResult(data);
    if (outcome.kind === "expired") {
      // El tiempo se acabó antes de enviar: la base cerró el intento sin calificarlo.
      setOpenAttempt(null);
      setAnswers({});
      setAttempts((current) =>
        current.map((a) => (a.id === openAttempt.id ? { ...a, status: "expired" } : a)),
      );
      setNotice(
        "Se acabó el tiempo y este intento se cerró sin calificar. Si te quedan intentos, puedes comenzar otro.",
      );
      return;
    }
    if (outcome.kind === "error") {
      setNotice("No fue posible leer el resultado. Recarga la página para ver tu intento.");
      return;
    }
    const next: Attempt = {
      id: outcome.attemptId,
      attempt_number: outcome.attemptNumber,
      status: outcome.kind,
      score_percent: outcome.kind === "graded" ? outcome.score : null,
      passed: outcome.kind === "graded" ? outcome.passed : null,
      manual_pending: outcome.kind === "review_pending" ? outcome.pending : 0,
      submitted_at: new Date().toISOString(),
      expires_at: null,
    };
    setResult(next);
    setOpenAttempt(null);
    setAttempts((current) => [next, ...current.filter((a) => a.id !== next.id)]);
    setAnswers({});
    setNotice(
      outcome.kind === "review_pending"
        ? "Tu evaluación fue enviada. Las respuestas cortas están pendientes de revisión de la coordinación."
        : outcome.passed
          ? "¡Evaluación aprobada! El sistema ha actualizado tu progreso y, si era el examen final, ha habilitado el siguiente curso publicado."
          : "Intento calificado. Revisa tu resultado y consulta las indicaciones de la coordinación antes de volver a intentarlo.",
    );
  }

  const secondsLeft = openAttempt ? remainingSeconds(openAttempt.expiresAt, now) : null;
  const timeIsUp = secondsLeft === 0;
  const triesLeft = assessment ? attemptsLeft(assessment.max_attempts, attempts) : null;

  const answered = questions.filter((question) => {
    const answer = answers[question.id];
    return Array.isArray(answer)
      ? answer.length > 0
      : typeof answer === "string" && !!answer.trim();
  }).length;

  if (loading)
    return (
      <main id="contenido" className="flex min-h-screen items-center justify-center bg-background">
        <Spinner />
      </main>
    );

  return (
    <main id="contenido" className="min-h-screen bg-background text-foreground">
      <header>
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
          <div>
            <p className="mt-1 text-xs text-muted-fg">Evaluación académica</p>
          </div>
          <button
            onClick={() => router.push("/dashboard/estudiante/evaluaciones")}
            className="rounded-xl border border-line px-4 py-2.5 text-xs font-semibold"
          >
            Volver a mis evaluaciones
          </button>
        </div>
      </header>
      <div className="mx-auto max-w-4xl space-y-5 px-5 py-7 md:px-8">
        {assessment ? (
          <>
            <section className="rounded-3xl bg-decom-navy p-6 text-white md:p-8">
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                {assessment.assessment_type === "final"
                  ? "Examen final"
                  : assessment.assessment_type === "practice"
                    ? "Práctica"
                    : "Evaluación de lección"}
              </span>
              <h1 className="mt-4 text-2xl font-extrabold">{humanize(assessment.title)}</h1>
              <p className="mt-2 text-sm leading-6 text-white/75">
                {(assessment.instructions && humanize(assessment.instructions)) ||
                  "Responde cada pregunta y envía tus respuestas para recibir la calificación."}
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs text-white/70">
                <span>{questions.length} preguntas</span>
                <span>Aprobación: {assessment.passing_score}%</span>
                {assessment.time_limit_minutes && <span>{assessment.time_limit_minutes} min</span>}
                {assessment.max_attempts && <span>Máx. {assessment.max_attempts} intentos</span>}
              </div>
            </section>
            {result ? (
              <section className="rounded-3xl border border-line bg-surface p-6">
                <h2 className="text-lg font-bold">
                  {result.status === "review_pending"
                    ? "En revisión manual"
                    : result.passed
                      ? "Evaluación aprobada"
                      : "Intento calificado"}
                </h2>
                <p className="mt-2 text-sm text-muted-fg">
                  {result.score_percent === null
                    ? `${result.manual_pending} respuesta(s) esperan revisión de la coordinación.`
                    : `Resultado: ${result.score_percent}% · intento ${result.attempt_number}`}
                </p>
                {assessment.assessment_type === "final" && result.passed && (
                  <p className="mt-4 rounded-xl bg-teal-50 p-4 text-sm text-teal-800">
                    El curso quedó completado. Si hay un siguiente curso publicado en la ruta, el
                    sistema lo habilita automáticamente.
                  </p>
                )}
                <button
                  onClick={() => router.push("/dashboard/estudiante/evaluaciones")}
                  className="mt-5 rounded-xl bg-decom-blue px-4 py-3 text-xs font-bold text-white"
                >
                  Volver a mis evaluaciones
                </button>
              </section>
            ) : !openAttempt ? (
              <section className="rounded-3xl border border-line bg-surface p-6">
                <h2 className="text-lg font-bold">Antes de comenzar</h2>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-fg">
                  <li>
                    Al pulsar «Comenzar» se crea tu intento
                    {assessment.time_limit_minutes
                      ? ` y empieza a correr el tiempo (${assessment.time_limit_minutes} min), aunque cierres la página`
                      : ""}
                    .
                  </li>
                  {triesLeft !== null && (
                    <li>Intentos que te quedan: {triesLeft}. Un intento vencido también cuenta.</li>
                  )}
                  <li>Debes responder todas las preguntas antes de enviar.</li>
                </ul>
                <button
                  type="button"
                  onClick={() => void startAttempt()}
                  disabled={saving || questions.length === 0 || triesLeft === 0}
                  className="mt-5 rounded-xl bg-decom-blue px-5 py-3 text-sm font-bold text-white disabled:opacity-50"
                >
                  {saving
                    ? "Preparando..."
                    : triesLeft === 0
                      ? "Sin intentos disponibles"
                      : "Comenzar intento"}
                </button>
              </section>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                {secondsLeft !== null && (
                  <div
                    role="timer"
                    aria-live="off"
                    className={`rounded-xl border px-4 py-3 text-sm font-bold ${timeIsUp ? "border-red-200 bg-red-50 text-red-700" : "border-line bg-surface"}`}
                  >
                    {timeIsUp
                      ? "Se acabó el tiempo. Pulsa «Enviar evaluación» para cerrar el intento."
                      : `Tiempo restante: ${formatClock(secondsLeft)}`}
                  </div>
                )}
                <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 text-xs">
                  <span className="font-semibold">Progreso de respuestas</span>
                  <span className="tabular-nums text-muted-fg">
                    {answered}/{questions.length}
                  </span>
                </div>
                {questions.map((question, index) => {
                  const options = Array.isArray(question.options)
                    ? question.options.filter((item): item is string => typeof item === "string")
                    : [];
                  const isMulti = question.question_type === "multiple_choice";
                  const isShort = question.question_type === "short_answer";
                  return (
                    <article
                      key={question.id}
                      className="rounded-3xl border border-line bg-surface p-5 md:p-7"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-decom-blue-text">
                          Pregunta {index + 1}
                        </span>
                        <span className="text-[10px] text-muted-fg">
                          {question.points} punto(s)
                        </span>
                      </div>
                      <h2 className="mt-3 text-sm font-bold leading-6">
                        {humanize(question.prompt)}
                      </h2>
                      {isShort ? (
                        <textarea
                          value={
                            typeof answers[question.id] === "string"
                              ? (answers[question.id] as string)
                              : ""
                          }
                          onChange={(event) => setSingle(question.id, event.target.value)}
                          rows={4}
                          maxLength={4000}
                          placeholder="Escribe tu respuesta..."
                          className="mt-4 w-full rounded-xl border border-line px-3 py-3 text-sm"
                        />
                      ) : (
                        <div className="mt-4 space-y-2">
                          {options.map((option) => (
                            <label
                              key={option}
                              className="flex cursor-pointer items-start gap-3 rounded-xl border border-line-soft p-3 text-sm text-muted-fg hover:bg-surface-muted"
                            >
                              <input
                                type={isMulti ? "checkbox" : "radio"}
                                name={question.id}
                                checked={
                                  isMulti
                                    ? Array.isArray(answers[question.id]) &&
                                      (answers[question.id] as string[]).includes(option)
                                    : answers[question.id] === option
                                }
                                onChange={() =>
                                  isMulti
                                    ? toggleMultiple(question.id, option)
                                    : setSingle(question.id, option)
                                }
                                className="mt-0.5 h-4 w-4 accent-decom-blue"
                              />
                              {/* T66: solo cambia lo que se ve; la respuesta enviada conserva el texto original. */}
                              {humanize(option)}
                            </label>
                          ))}
                        </div>
                      )}
                    </article>
                  );
                })}
                <button
                  disabled={saving || questions.length === 0}
                  className="w-full rounded-xl bg-decom-blue px-5 py-4 text-sm font-bold text-white disabled:opacity-50"
                >
                  {saving ? "Enviando..." : "Enviar evaluación"}
                </button>
              </form>
            )}
            {attempts.length > 0 && (
              <section className="rounded-3xl border border-line bg-surface p-5">
                <h2 className="text-sm font-bold">Historial de intentos</h2>
                <div className="mt-3 space-y-2">
                  {attempts.map((attempt) => (
                    <div
                      key={attempt.id}
                      className="flex flex-wrap justify-between gap-2 rounded-xl bg-surface-muted p-3 text-xs"
                    >
                      <span>
                        Intento {attempt.attempt_number} ·{" "}
                        {attempt.status === "in_progress"
                          ? "En curso"
                          : attempt.status === "expired"
                            ? "Vencido"
                            : attempt.status === "review_pending"
                              ? "En revisión"
                              : attempt.passed
                                ? "Aprobado"
                                : "Calificado"}
                      </span>
                      <span className="font-semibold">
                        {attempt.score_percent === null
                          ? attempt.status === "expired"
                            ? "Sin nota"
                            : "Pendiente"
                          : `${attempt.score_percent}%`}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          <section className="rounded-3xl border border-line bg-surface p-8 text-center">
            <h1 className="text-lg font-bold">Evaluación no disponible</h1>
            <p className="mt-2 text-sm text-muted-fg">
              {notice || "No se pudo cargar el instrumento solicitado."}
            </p>
            <button
              onClick={() => router.push("/dashboard/estudiante/evaluaciones")}
              className="mt-5 rounded-xl bg-decom-blue px-4 py-3 text-xs font-bold text-white"
            >
              Volver
            </button>
          </section>
        )}
        {notice && assessment && (
          <p
            role="status"
            className="rounded-xl border border-sky-100 bg-sky-50 p-4 text-xs leading-5 text-sky-800"
          >
            {notice}
          </p>
        )}
      </div>
    </main>
  );
}
