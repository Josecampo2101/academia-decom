"use client";

import { useEffect, useRef } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { mustWatchOnboarding } from "@/lib/onboarding/series.mjs";
import {
  WELCOME_PATH,
  shouldCheckOnboarding,
  shouldRedirectToWelcome,
} from "@/lib/onboarding/gate.mjs";

/**
 * Puerta de la inducción: si la persona tiene videos publicados sin ver, la lleva a la bienvenida.
 * - Consulta al entrar y, mientras siga pendiente, en cada cambio de pantalla.
 * - Si no tenía pendientes, vuelve a consultar al cambiar de pantalla cada 5 minutos como mucho:
 *   así los videos que se publiquen después aparecen sin recargar la página.
 * - Respaldo: si no hay videos, si la base aún no tiene la función o si algo falla, NO bloquea a nadie.
 */
export function useOnboardingGate(
  pathname: string,
  supabase: SupabaseClient,
  replace: (path: string) => void,
) {
  // null = aún no se sabe; true = tiene inducción pendiente; false = no aplica o ya terminó.
  const pendingRef = useRef<boolean | null>(null);
  const lastCheckedRef = useRef<number>(0);

  useEffect(() => {
    if (!shouldCheckOnboarding(pendingRef.current, lastCheckedRef.current, Date.now(), pathname)) {
      return;
    }
    lastCheckedRef.current = Date.now();
    let active = true;

    async function check() {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!active || !user) return;
        const { data, error } = await supabase.rpc("get_my_onboarding");
        if (error) throw error;
        if (!active) return;
        const pending = mustWatchOnboarding(data ?? []);
        pendingRef.current = pending;
        if (pending && shouldRedirectToWelcome(pathname)) replace(WELCOME_PATH);
      } catch (error) {
        console.error("No se pudo comprobar la inducción (no se bloquea el acceso):", error);
        pendingRef.current = false;
      }
    }

    void check();
    return () => {
      active = false;
    };
  }, [pathname, supabase, replace]);
}
