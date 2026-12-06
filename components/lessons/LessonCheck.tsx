"use client";

import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { friendlyError } from "@/lib/errors/friendly-error.mjs";

type CheckQuestion = { id: string; prompt: string; options: string[] };
type Started =
  | { required: false }
  | { required: true; passed: true }
  | {
      required: true;
      passed: false;
      attempt_id: string;
      pass_score: number;
      questions: CheckQuestion[];
    };
type Result = {
  score: number;
  total: number;
  passed: boolean;
  pass_score: number;
  feedback: { question_id: string; correct: boolean; explanation: string | null }[];
};

/**
 * Comprobación de lectura: 3 preguntas sorteadas por la base de datos. Las respuestas correctas nunca llegan
 * al navegador; la calificación y el avance de la clase los hace el servidor.
 */
export function LessonCheck({
  lessonId,
  supabase,
  alreadyDone,
  onPassed,
  onNotRequired,
}: {
  lessonId: string;
  supabase: SupabaseClient;
  alreadyDone: boolean;
  onPassed: () => void;
  onNotRequired: () => void;
}) {
  const [state, setState] = useState<"loading" | "ready" | "result" | "none" | "error">("loading");
  const [attemptId, setAttemptId] = useState("");
  const [questions, setQuestions] = useState<CheckQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const start = useCallback(async () => {
    setState("loading");
    setMessage("");
    setAnswers({});
    setResult(null);
    const { data, error } = await supabase.rpc("start_lesson_check", { p_lesson_id: lessonId });
    if (error) {
      setMessage(friendlyError(error, "No pudimos cargar las preguntas."));
      setState("error");
      return;
    }
    const started = data as Started;
    if (!started.required) {
      setState("none");
      onNotRequired();
      return;
    }
    if (started.passed) {
      setState("none");
      onPassed();
      return;
    }
    setAttemptId(started.attempt_id);
    setQuestions(started.questions);
    setState("ready");
  }, [lessonId, onNotRequired, onPassed, supabase]);

  useEffect(() => {
    if (alreadyDone) return;
    void Promise.resolve().then(start);
  }, [alreadyDone, start]);

  async function submit() {
    setBusy(true);
    setMessage("");
    const { data, error } = await supabase.rpc("submit_lesson_check", {
      p_attempt_id: attemptId,
      p_answers: answers,
    });
    setBusy(false);
    if (error) {
      setMessage(friendlyError(error, "No pudimos enviar tus respuestas."));
      return;
    }
    const graded = data as Result;
    setResult(graded);
    setState("result");
    if (graded.passed) onPassed();
  }

  if (alreadyDone) {
    return (
      <p className="rounded-xl bg-teal-50 p-4 text-sm font-semibold text-teal-800">
        ✓ Ya aprobaste las preguntas de esta clase.
      </p>
    );
  }
  if (state === "loading")
    return <p className="text-sm text-muted-fg">Preparando tus preguntas...</p>;
  if (state === "none") return null;
  if (state === "error")
    return (
      <div className="space-y-3">
        <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">
          {message}
        </p>
        <button
          onClick={() => void start()}
          className="rounded-lg border border-line px-4 py-2 text-sm font-semibold"
        >
          Reintentar
        </button>
      </div>
    );

  if (state === "result" && result) {
    const wrong = result.feedback.filter((item) => !item.correct);
    return (
      <div className="space-y-4" aria-live="polite">
        <p
          className={
            "rounded-xl p-4 text-sm font-semibold " +
            (result.passed ? "bg-teal-50 text-teal-800" : "bg-amber-50 text-amber-900")
          }
        >
          {result.passed
            ? `¡Muy bien! Acertaste ${result.score} de ${result.total}. Clase completada.`
            : `Acertaste ${result.score} de ${result.total}. Necesitas ${result.pass_score} para continuar. Repasa la lectura y vuelve a intentarlo.`}
        </p>
        {wrong.some((item) => item.explanation) && (
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-fg">
            {wrong.map(
              (item) => item.explanation && <li key={item.question_id}>{item.explanation}</li>,
            )}
          </ul>
        )}
        {!result.passed && (
          <button
            onClick={() => void start()}
            className="rounded-xl bg-decom-blue px-5 py-3 text-sm font-semibold text-white"
          >
            Intentar con otras preguntas
          </button>
        )}
      </div>
    );
  }

  const allAnswered =
    questions.length > 0 && questions.every((item) => answers[item.id] !== undefined);
  return (
    <form
      className="space-y-5"
      onSubmit={(event) => {
        event.preventDefault();
        if (allAnswered) void submit();
      }}
    >
      {questions.map((question, index) => (
        <fieldset key={question.id} className="rounded-xl border border-line-soft p-4">
          <legend className="px-1 text-sm font-bold">
            Pregunta {index + 1} de {questions.length}
          </legend>
          <p className="mt-1 text-sm leading-6">{question.prompt}</p>
          <div className="mt-3 space-y-2">
            {question.options.map((option, optionIndex) => (
              <label
                key={optionIndex}
                className={
                  "flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm " +
                  (answers[question.id] === optionIndex
                    ? "border-decom-blue bg-sky-50"
                    : "border-line-soft hover:border-line")
                }
              >
                <input
                  type="radio"
                  name={question.id}
                  checked={answers[question.id] === optionIndex}
                  onChange={() =>
                    setAnswers((current) => ({ ...current, [question.id]: optionIndex }))
                  }
                  className="mt-1"
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      {message && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">
          {message}
        </p>
      )}
      <button
        type="submit"
        disabled={!allAnswered || busy}
        className="rounded-xl bg-decom-teal px-5 py-3 text-sm font-semibold text-decom-navy disabled:opacity-50"
      >
        {busy ? "Enviando..." : "Enviar respuestas"}
      </button>
    </form>
  );
}
