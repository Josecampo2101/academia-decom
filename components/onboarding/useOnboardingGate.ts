"use client";

import { useEffect, useRef } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { mustWatchOnboarding } from "@/lib/onboarding/series.mjs";
import { WELCOME_PATH, shouldRedirectToWelcome } from "@/lib/onboarding/gate.mjs";

/**
 * Puerta de la inducción: si la persona tiene videos publicados sin ver, la lleva a la bienvenida.
 * - Una sola consulta al entrar; solo vuelve a consultar mientras siga pendiente (al terminar, ya no).
 * - Respaldo: si no hay videos, si la base aún no tiene la función o si algo falla, NO bloquea a nadie.
 */
export function useOnboardingGate(
  pathname: string,
  supabase: SupabaseClient,
  replace: (path: string) => void,
) {
  // null = aún no se sabe; true = tiene inducción pendiente; false = no aplica o ya terminó.
  const pendingRef = useRef<boolean | null>(null);

  useEffect(() => {
    if (pendingRef.current === false) return;
    if (pendingRef.current === true && !shouldRedirectToWelcome(pathname)) return;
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
