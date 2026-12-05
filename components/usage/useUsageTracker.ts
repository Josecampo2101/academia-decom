"use client";

import { useEffect, useRef } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  IDLE_LIMIT_MS,
  createActiveTimer,
  ensureSessionId,
  isTrackablePath,
  readEnabledCache,
  secondsToReport,
  writeEnabledCache,
  type ActiveTimer,
} from "@/lib/usage/usage.mjs";

const ENABLED_KEY = "decom-uso-activo";
const SESSION_KEY = "decom-uso-sesion";

type LooseClient = {
  rpc: (
    fn: string,
    args?: Record<string, unknown>,
  ) => PromiseLike<{ data: unknown; error: unknown }>;
};

function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  // Respaldo para navegadores viejos: solo agrupa visitas, no identifica a nadie.
  return "xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx".replace(/x/g, () =>
    Math.floor(Math.random() * 16).toString(16),
  );
}

/**
 * Registro de uso (solo si la administración nacional lo encendió):
 * mide el tiempo ACTIVO por pantalla (pestaña visible y con actividad en los últimos 5 minutos)
 * y lo envía UNA vez al salir de la pantalla, al ocultar la pestaña o al cerrar.
 * - Si está apagado, no escucha eventos ni envía nada.
 * - Si algo falla (red, función ausente), se ignora: nunca debe afectar al panel.
 */
export function useUsageTracker(pathname: string, supabase: SupabaseClient) {
  const pathRef = useRef(pathname);
  const timerRef = useRef<ActiveTimer | null>(null);
  const enabledRef = useRef<boolean | null>(null);
  const sessionRef = useRef<string>("");
  const sendRef = useRef<(path: string, seconds: number) => void>(() => undefined);

  // Mantiene al día la pantalla actual y envía el tiempo de la anterior.
  useEffect(() => {
    const previous = pathRef.current;
    const timer = timerRef.current;
    if (timer && previous !== pathname) {
      send(previous, timer.seconds());
      timer.reset();
    }
    pathRef.current = pathname;

    function send(path: string, rawSeconds: number) {
      if (enabledRef.current !== true || !isTrackablePath(path)) return;
      const seconds = secondsToReport(rawSeconds);
      if (!seconds) return;
      try {
        const loose = supabase as unknown as LooseClient;
        // Promise.resolve dispara la consulta (la de Supabase es "perezosa"); el error se ignora a propósito.
        void Promise.resolve(
          loose.rpc("record_page_visit", {
            p_session: sessionRef.current,
            p_path: path,
            p_seconds: seconds,
          }),
        ).catch(() => undefined);
      } catch {
        // Medición opcional: nunca debe afectar al panel.
      }
    }
    sendRef.current = send;
  }, [pathname, supabase]);

  // Una sola vez: averigua si está encendido y, si lo está, empieza a medir.
  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | null = null;

    async function boot() {
      try {
        let enabled = readEnabledCache(window.sessionStorage, ENABLED_KEY);
        if (enabled === null) {
          const loose = supabase as unknown as LooseClient;
          const { data, error } = await loose.rpc("usage_tracking_enabled");
          if (error) return; // sin función o sin red: no se mide
          enabled = data === true;
          writeEnabledCache(window.sessionStorage, ENABLED_KEY, enabled);
        }
        if (cancelled || !enabled) {
          enabledRef.current = false;
          return;
        }
        enabledRef.current = true;
        sessionRef.current = ensureSessionId(window.sessionStorage, SESSION_KEY, newId);

        const timer = createActiveTimer();
        timerRef.current = timer;
        let idleTimeout: ReturnType<typeof setTimeout> | undefined;

        const armIdle = () => {
          if (idleTimeout) clearTimeout(idleTimeout);
          idleTimeout = setTimeout(() => timer.pause(), IDLE_LIMIT_MS);
        };
        const resume = () => {
          if (document.visibilityState === "visible") {
            timer.start();
            armIdle();
          }
        };
        const flushAndPause = () => {
          timer.pause();
          sendRef.current(pathRef.current, timer.seconds());
          timer.reset();
        };
        const onVisibility = () => {
          if (document.visibilityState === "hidden") flushAndPause();
          else resume();
        };
        const onActivity = () => {
          if (!timer.isRunning()) resume();
          else armIdle();
        };

        resume();
        document.addEventListener("visibilitychange", onVisibility);
        window.addEventListener("pagehide", flushAndPause);
        const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
        for (const name of events) window.addEventListener(name, onActivity, { passive: true });

        cleanup = () => {
          if (idleTimeout) clearTimeout(idleTimeout);
          document.removeEventListener("visibilitychange", onVisibility);
          window.removeEventListener("pagehide", flushAndPause);
          for (const name of events) window.removeEventListener(name, onActivity);
          flushAndPause();
        };
      } catch {
        // Medición opcional: nunca debe afectar al panel.
      }
    }

    void boot();
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [supabase]);
}
