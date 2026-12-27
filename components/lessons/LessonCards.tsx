"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { shuffledOrder } from "@/lib/lessons/cards.mjs";
import type { ChoiceCard, LessonCard, OrderCard } from "@/lib/lessons/cards.mjs";
import { LessonFigure } from "@/components/lessons/figures";
import { LessonBody } from "@/components/lessons/LessonBody";

// cardId permite volver a la misma tarjeta aunque después se agreguen otras a la clase.
type Saved = { index: number; passed: string[]; cardId?: string };

// Lee y guarda el avance en este navegador; si el almacenamiento no está disponible, se sigue sin guardar.
function loadSaved(key: string): Saved | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const data = JSON.parse(raw) as Saved;
    if (typeof data.index === "number" && Array.isArray(data.passed)) return data;
  } catch {
    // sin almacenamiento
  }
  return null;
}
function save(key: string, value: Saved) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // sin almacenamiento
  }
}

/**
 * Clase por tarjetas: una idea a la vez, con comprobaciones cortas entre bloques. No hay atajos: una tarjeta de
 * pregunta se supera acertando, y tras dos fallos se vuelve a la tarjeta de lectura correspondiente.
 * `unlocked` (clase ya completada) permite repasar libremente. `onFinished` avisa cuando se llega al final.
 */
export function LessonCards({
  lessonId,
  cards,
  unlocked,
  onFinished,
}: {
  lessonId: string;
  cards: LessonCard[];
  unlocked: boolean;
  onFinished: (lessonId: string) => void;
}) {
  const storageKey = `lesson-cards:${lessonId}`;
  const [index, setIndex] = useState(0);
  const [passed, setPassed] = useState<Set<string>>(new Set());
  const [fails, setFails] = useState<Record<string, number>>({});
  const [ready, setReady] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);
  const total = cards.length;
  const atEnd = index >= total;

  // Recupera el avance guardado en este navegador (después de montar, para no desajustar el servidor).
  useEffect(() => {
    void Promise.resolve().then(() => {
      const saved = loadSaved(storageKey);
      if (saved) {
        const same = cards.findIndex((item) => item.id === saved.cardId);
        setIndex(same >= 0 ? same : Math.min(Math.max(0, saved.index), total));
        setPassed(new Set(saved.passed));
      }
      setReady(true);
    });
  }, [storageKey, total, cards]);

  useEffect(() => {
    if (ready) save(storageKey, { index, passed: [...passed], cardId: cards[index]?.id });
  }, [ready, storageKey, index, passed, cards]);

  useEffect(() => {
    if (atEnd) onFinished(lessonId);
  }, [atEnd, onFinished, lessonId]);

  const card = atEnd ? null : cards[index];
  const canAdvance =
    unlocked || !card || card.type === "read" || card.type === "visual" || passed.has(card.id);

  function go(next: number) {
    setIndex(Math.min(Math.max(0, next), total));
    topRef.current?.scrollIntoView({ block: "nearest" });
  }
  function markPassed(id: string) {
    setPassed((current) => new Set(current).add(id));
  }
  function failed(id: string) {
    setFails((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));
  }
  function review(target: ChoiceCard | OrderCard) {
    setFails((current) => ({ ...current, [target.id]: 0 }));
    go(cards.findIndex((item) => item.id === target.review));
  }

  if (!ready) return <p className="mt-6 text-sm text-muted-fg">Preparando las tarjetas...</p>;

  const shown = Math.min(index + 1, total);
  return (
    <div ref={topRef} className="mt-6">
      <div className="flex items-center justify-between gap-3 text-xs font-semibold text-muted-fg">
        <span>{atEnd ? "¡Listo!" : `Tarjeta ${shown} de ${total}`}</span>
        {unlocked && <span className="text-teal-800">Modo repaso</span>}
      </div>
      <div
        role="progressbar"
        aria-label="Progreso de las tarjetas"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={Math.min(index, total)}
        className="mt-2 h-2 overflow-hidden rounded-full bg-surface-muted"
      >
        <div
          className="h-full rounded-full bg-decom-teal transition-all"
          style={{ width: `${(Math.min(index, total) / total) * 100}%` }}
        />
      </div>

      <article
        key={card?.id ?? "fin"}
        className="mt-5 min-h-[14rem] rounded-2xl border border-line-soft bg-surface p-5 shadow-sm sm:p-6"
        aria-live="polite"
      >
        {atEnd && (
          <div className="space-y-3">
            <h3 className="text-lg font-bold">¡Terminaste las tarjetas de esta clase!</h3>
            <p className="text-sm leading-6 text-muted-fg">
              Sigue con la infografía y los materiales, y al final responde las preguntas de la
              clase para completarla.
            </p>
          </div>
        )}
        {card?.type === "read" && (
          <div>
            <h3 className="mb-3 text-lg font-bold">{card.title}</h3>
            <LessonBody value={card.body} bare />
          </div>
        )}
        {card?.type === "visual" && (
          <figure>
            <h3 className="mb-4 text-lg font-bold">{card.title}</h3>
            <LessonFigure name={card.figure} alt={card.alt} />
            <figcaption className="mt-4 rounded-xl bg-surface-muted p-3 text-[15px] leading-7">
              {card.caption}
            </figcaption>
          </figure>
        )}
        {card?.type === "choice" && (
          <ChoiceView
            key={card.id}
            card={card}
            alreadyPassed={unlocked || passed.has(card.id)}
            fails={fails[card.id] ?? 0}
            onPass={() => markPassed(card.id)}
            onFail={() => failed(card.id)}
            onReview={() => review(card)}
          />
        )}
        {card?.type === "order" && (
          <OrderView
            key={card.id}
            card={card}
            alreadyPassed={unlocked || passed.has(card.id)}
            fails={fails[card.id] ?? 0}
            onPass={() => markPassed(card.id)}
            onFail={() => failed(card.id)}
            onReview={() => review(card)}
          />
        )}
      </article>

      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => go(index - 1)}
          className="rounded-xl border border-line px-4 py-2 text-sm font-semibold disabled:opacity-40"
        >
          ← Anterior
        </button>
        {!atEnd && (
          <button
            type="button"
            disabled={!canAdvance}
            onClick={() => go(index + 1)}
            className="rounded-xl bg-decom-blue px-5 py-2 text-sm font-semibold text-white disabled:opacity-40"
          >
            {card?.type === "read" || card?.type === "visual"
              ? index === total - 1
                ? "Terminar tarjetas →"
                : "Entendido, sigo →"
              : "Continuar →"}
          </button>
        )}
      </div>
      {!canAdvance && (
        <p className="mt-2 text-right text-xs text-muted-fg">Acierta esta tarjeta para seguir.</p>
      )}
    </div>
  );
}

function Label({ text }: { text: string }) {
  return (
    <span className="inline-block rounded-full bg-sky-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-decom-blue-text">
      {text}
    </span>
  );
}

function Feedback({
  ok,
  why,
  fails,
  onRetry,
  onReview,
}: {
  ok: boolean;
  why: string;
  fails: number;
  onRetry: () => void;
  onReview: () => void;
}) {
  if (ok)
    return (
      <p
        className="mt-4 rounded-xl bg-teal-50 p-3 text-sm font-semibold text-teal-800"
        role="status"
      >
        ✓ ¡Correcto! <span className="font-normal">{why}</span>
      </p>
    );
  const mustReview = fails >= 2;
  return (
    <div className="mt-4 space-y-3" role="status">
      <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
        <strong>Todavía no.</strong>{" "}
        {mustReview
          ? "Repasa la tarjeta de lectura y vuelve a intentarlo."
          : "Piénsalo otra vez. Si quieres, repasa la tarjeta de lectura."}
      </p>
      <div className="flex flex-wrap gap-2">
        {!mustReview && (
          <button
            type="button"
            onClick={onRetry}
            className="rounded-lg border border-line px-4 py-2 text-sm font-semibold"
          >
            Intentar otra vez
          </button>
        )}
        <button
          type="button"
          onClick={onReview}
          className="rounded-lg bg-decom-blue px-4 py-2 text-sm font-semibold text-white"
        >
          Repasar la tarjeta
        </button>
      </div>
    </div>
  );
}

type ViewProps<T> = {
  card: T;
  alreadyPassed: boolean;
  fails: number;
  onPass: () => void;
  onFail: () => void;
  onReview: () => void;
};

function ChoiceView({
  card,
  alreadyPassed,
  fails,
  onPass,
  onFail,
  onReview,
}: ViewProps<ChoiceCard>) {
  const [selected, setSelected] = useState<number | null>(alreadyPassed ? card.correct : null);
  const [result, setResult] = useState<"idle" | "ok" | "wrong">(alreadyPassed ? "ok" : "idle");

  function check() {
    if (selected === null) return;
    if (selected === card.correct) {
      setResult("ok");
      onPass();
    } else {
      setResult("wrong");
      onFail();
    }
  }
  return (
    <fieldset>
      <legend className="mb-3">
        <Label text={card.label} />
      </legend>
      <p className="text-[15px] font-semibold leading-7">{card.prompt}</p>
      <div className="mt-4 space-y-2">
        {card.options.map((option, optionIndex) => {
          const isSelected = selected === optionIndex;
          const stateClass =
            result === "ok" && optionIndex === card.correct
              ? "border-teal-600 bg-teal-50"
              : result === "wrong" && isSelected
                ? "border-amber-500 bg-amber-50"
                : isSelected
                  ? "border-decom-blue bg-sky-50"
                  : "border-line-soft hover:border-line";
          return (
            <label
              key={optionIndex}
              className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm ${stateClass}`}
            >
              <input
                type="radio"
                name={card.id}
                className="mt-1"
                checked={isSelected}
                disabled={result === "ok"}
                onChange={() => {
                  setSelected(optionIndex);
                  if (result === "wrong") setResult("idle");
                }}
              />
              <span>{option}</span>
            </label>
          );
        })}
      </div>
      {result === "idle" && (
        <button
          type="button"
          disabled={selected === null}
          onClick={check}
          className="mt-4 rounded-xl bg-decom-teal px-5 py-2 text-sm font-semibold text-decom-navy disabled:opacity-50"
        >
          Comprobar
        </button>
      )}
      {result === "ok" && (
        <Feedback ok why={card.why} fails={fails} onRetry={() => {}} onReview={onReview} />
      )}
      {result === "wrong" && (
        <Feedback
          ok={false}
          why={card.why}
          fails={fails}
          onRetry={() => {
            setSelected(null);
            setResult("idle");
          }}
          onReview={onReview}
        />
      )}
    </fieldset>
  );
}

function OrderView({ card, alreadyPassed, fails, onPass, onFail, onReview }: ViewProps<OrderCard>) {
  const display = useMemo(() => shuffledOrder(card), [card]);
  const correct = card.items.map((_, i) => i);
  const [chosen, setChosen] = useState<number[]>(alreadyPassed ? correct : []);
  const [result, setResult] = useState<"idle" | "ok" | "wrong">(alreadyPassed ? "ok" : "idle");
  const complete = chosen.length === card.items.length;

  function check() {
    if (chosen.every((value, i) => value === correct[i])) {
      setResult("ok");
      onPass();
    } else {
      setResult("wrong");
      onFail();
    }
  }
  return (
    <div>
      <Label text={card.label} />
      <p className="mt-3 text-[15px] font-semibold leading-7">{card.prompt}</p>
      <div className="mt-4 grid gap-2">
        {display.map((itemIndex) => {
          const position = chosen.indexOf(itemIndex);
          return (
            <button
              key={itemIndex}
              type="button"
              disabled={position >= 0 || result !== "idle"}
              onClick={() => setChosen((current) => [...current, itemIndex])}
              className={
                "flex items-center gap-3 rounded-lg border p-3 text-left text-sm " +
                (position >= 0
                  ? "border-decom-blue bg-sky-50"
                  : "border-line-soft hover:border-line")
              }
            >
              <span
                aria-hidden="true"
                className={
                  "flex h-6 w-6 flex-none items-center justify-center rounded-full text-xs font-bold " +
                  (position >= 0 ? "bg-decom-blue text-white" : "bg-surface-muted text-muted-fg")
                }
              >
                {position >= 0 ? position + 1 : "·"}
              </span>
              <span>
                {card.items[itemIndex]}
                {position >= 0 && <span className="sr-only"> (paso {position + 1})</span>}
              </span>
            </button>
          );
        })}
      </div>
      {result === "idle" && (
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            disabled={!complete}
            onClick={check}
            className="rounded-xl bg-decom-teal px-5 py-2 text-sm font-semibold text-decom-navy disabled:opacity-50"
          >
            Comprobar
          </button>
          <button
            type="button"
            disabled={!chosen.length}
            onClick={() => setChosen((current) => current.slice(0, -1))}
            className="rounded-lg border border-line px-4 py-2 text-sm font-semibold disabled:opacity-40"
          >
            Deshacer último
          </button>
        </div>
      )}
      {result === "ok" && (
        <Feedback ok why={card.why} fails={fails} onRetry={() => {}} onReview={onReview} />
      )}
      {result === "wrong" && (
        <Feedback
          ok={false}
          why={card.why}
          fails={fails}
          onRetry={() => {
            setChosen([]);
            setResult("idle");
          }}
          onReview={onReview}
        />
      )}
    </div>
  );
}
