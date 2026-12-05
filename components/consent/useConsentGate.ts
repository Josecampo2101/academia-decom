"use client";

import { useEffect, useRef } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { CONSENT_PATH, mustAcceptConsent, shouldRedirectToConsent } from "@/lib/consent/gate.mjs";
import { CONSENT_VERSION } from "@/lib/consent/notice.mjs";

/**
 * Puerta del aviso de datos: si la administración exige la aceptación y la persona aún no aceptó esta versión,
 * la lleva al aviso. Una sola consulta al entrar; si no se exige, si ya aceptó o si algo falla, NO bloquea a nadie.
 */
export function useConsentGate(
  pathname: string,
  supabase: SupabaseClient,
  replace: (path: string) => void,
) {
  // null = aún no se sabe; true = debe aceptar; false = no aplica o ya aceptó.
  const pendingRef = useRef<boolean | null>(null);

  useEffect(() => {
    if (pendingRef.current === false) return;
    if (pendingRef.current === true && !shouldRedirectToConsent(pathname)) return;
    let active = true;

    async function check() {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!active || !user) return;
        const { data, error } = await supabase.rpc("get_my_data_consent", {
          p_version: CONSENT_VERSION,
        });
        if (error) throw error;
        if (!active) return;
        const pending = mustAcceptConsent(data as { required?: unknown; accepted?: unknown });
        pendingRef.current = pending;
        if (pending && shouldRedirectToConsent(pathname)) replace(CONSENT_PATH);
      } catch (error) {
        console.error("No se pudo comprobar el aviso de datos (no se bloquea el acceso):", error);
        pendingRef.current = false;
      }
    }

    void check();
    return () => {
      active = false;
    };
  }, [pathname, supabase, replace]);
}
