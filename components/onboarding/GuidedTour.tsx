"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { selectTourSteps, type TourStep } from "@/lib/onboarding/tour.mjs";

type Box = { top: number; left: number; width: number; height: number };

const PADDING = 6;
const POPOVER_WIDTH = 320;

/**
 * Recorrido guiado: oscurece la pantalla, resalta cada opción del menú (marcada con data-tour)
 * y muestra una viñeta que explica para qué sirve. Solo muestra las opciones que esa persona tiene.
 * No navega ni cambia datos; al terminar u omitir llama a onFinish.
 */
export default function GuidedTour({
  onFinish,
  openMenu,
}: {
  onFinish: () => void;
  /** En pantallas pequeñas el menú es un cajón: el recorrido lo abre mientras dura y lo cierra al terminar. */
  openMenu: (open: boolean) => void;
}) {
  const [steps, setSteps] = useState<TourStep[]>([]);
  const [index, setIndex] = useState(0);
  const [box, setBox] = useState<Box | null>(null);
  const [small, setSmall] = useState(false);
  const nextRef = useRef<HTMLButtonElement>(null);
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    openMenu(false);
    onFinish();
  }, [onFinish, openMenu]);

  // Al iniciar: detecta qué opciones existen en el menú de esta persona.
  useEffect(() => {
    const isSmall = window.matchMedia("(max-width: 1023px)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSmall(isSmall);
    if (isSmall) openMenu(true);
    const timer = window.setTimeout(
      () => {
        const keys = Array.from(
          document.querySelectorAll<HTMLElement>("[data-tour]:not([disabled])"),
        ).map((element) => element.dataset.tour ?? "");
        const found = selectTourSteps(keys);
        if (found.length === 0) {
          finish();
          return;
        }
        setSteps(found);
      },
      isSmall ? 350 : 0,
    );
    return () => window.clearTimeout(timer);
    // Solo al montar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const step = steps[index];

  const measure = useCallback(() => {
    if (!step) return;
    const element = document.querySelector<HTMLElement>(`[data-tour="${step.key}"]`);
    if (!element) {
      setBox(null);
      return;
    }
    element.scrollIntoView({ block: "nearest" });
    const rect = element.getBoundingClientRect();
    setBox({ top: rect.top, left: rect.left, width: rect.width, height: rect.height });
  }, [step]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [measure]);

  // El foco va al botón principal en cada paso; Escape omite el recorrido.
  useEffect(() => {
    if (step) nextRef.current?.focus();
  }, [step]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") finish();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [finish]);

  if (!step) return null;

  const isLast = index === steps.length - 1;
  const viewportHeight = typeof window === "undefined" ? 800 : window.innerHeight;
  const viewportWidth = typeof window === "undefined" ? 1200 : window.innerWidth;

  const popoverStyle = small
    ? undefined
    : {
        left: Math.min(
          (box?.left ?? 0) + (box?.width ?? 0) + PADDING + 14,
          viewportWidth - POPOVER_WIDTH - 12,
        ),
        top: Math.max(12, Math.min((box?.top ?? 12) - 8, viewportHeight - 260)),
        width: POPOVER_WIDTH,
      };

  return (
    <>
      {/* Bloquea los clics mientras dura el recorrido para no navegar sin querer. */}
      <div className="fixed inset-0 z-[70]" aria-hidden="true" />
      {box ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-[71] rounded-xl border-2 border-decom-blue transition-all duration-200"
          style={{
            top: box.top - PADDING,
            left: box.left - PADDING,
            width: box.width + PADDING * 2,
            height: box.height + PADDING * 2,
            boxShadow: "0 0 0 9999px rgba(2, 6, 23, 0.62)",
          }}
        />
      ) : null}
      <div
        role="dialog"
        aria-label="Recorrido guiado"
        aria-live="polite"
        style={popoverStyle}
        className={`fixed z-[72] rounded-2xl border border-line bg-surface p-5 text-foreground shadow-2xl ${
          small ? "inset-x-4 bottom-4 mx-auto max-w-sm" : ""
        }`}
      >
        <p className="text-xs font-bold tracking-wide text-decom-blue-text uppercase">
          Paso {index + 1} de {steps.length}
        </p>
        <h2 className="mt-1 text-lg font-extrabold">{step.title}</h2>
        <p className="mt-2 text-sm leading-6">{step.text}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={finish}
            className="text-sm font-semibold text-muted-fg underline-offset-2 hover:underline"
          >
            Omitir
          </button>
          <div className="flex gap-2">
            {index > 0 ? (
              <button
                type="button"
                onClick={() => setIndex((current) => current - 1)}
                className="rounded-xl border border-line px-4 py-2 text-sm font-semibold"
              >
                Anterior
              </button>
            ) : null}
            <button
              ref={nextRef}
              type="button"
              onClick={() => (isLast ? finish() : setIndex((current) => current + 1))}
              className="rounded-xl bg-decom-blue px-4 py-2 text-sm font-bold text-white hover:bg-decom-blue-hover"
            >
              {isLast ? "¡Listo!" : "Siguiente"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
