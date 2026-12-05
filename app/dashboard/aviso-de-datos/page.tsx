"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { StatusScreen } from "@/components/ui/StatusScreen";
import { createClient } from "@/lib/supabase/client";
import { friendlyError } from "@/lib/errors/friendly-error.mjs";
import { mustAcceptConsent } from "@/lib/consent/gate.mjs";
import { CHECKBOX_TEXT, CONSENT_VERSION, NOTICE_SECTIONS } from "@/lib/consent/notice.mjs";
import { IPUC_POLICY } from "@/lib/consent/politica-ipuc.mjs";

type LoadState = "loading" | "ready" | "error";

// Aviso de privacidad y autorización de datos personales. Si la administración lo exige y la persona aún no lo
// aceptó, el panel la trae aquí; si ya aceptó (o no se exige) es una pantalla de consulta.
export default function DataNoticePage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const checkboxId = useId();
  const [state, setState] = useState<LoadState>("loading");
  const [mustAccept, setMustAccept] = useState(false);
  const [alreadyAccepted, setAlreadyAccepted] = useState(false);
  const [checked, setChecked] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!active) return;
        if (!user) {
          router.replace("/conexion");
          return;
        }
        const { data, error: rpcError } = await supabase.rpc("get_my_data_consent", {
          p_version: CONSENT_VERSION,
        });
        if (rpcError) throw rpcError;
        if (!active) return;
        const status = data as { required?: unknown; accepted?: unknown };
        setMustAccept(mustAcceptConsent(status));
        setAlreadyAccepted(status?.accepted === true);
        setState("ready");
      } catch (loadError) {
        console.error("Error cargando el aviso de datos:", loadError);
        if (active) setState("error");
      }
    }
    void Promise.resolve().then(load);
    return () => {
      active = false;
    };
  }, [router, supabase]);

  async function handleAccept() {
    setSaving(true);
    setError("");
    try {
      const { error: rpcError } = await supabase.rpc("accept_my_data_consent", {
        p_version: CONSENT_VERSION,
      });
      if (rpcError) throw rpcError;
      // Recarga completa: el panel vuelve a comprobar el aviso y deja de pedirlo.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- recarga completa a propósito
      window.location.href = "/dashboard";
    } catch (acceptError) {
      console.error("Error guardando la aceptación:", acceptError);
      setError(friendlyError(acceptError, "No pudimos guardar tu aceptación. Intenta de nuevo."));
      setSaving(false);
    }
  }

  if (state === "loading")
    return (
      <main id="contenido" className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-fg">Cargando...</p>
      </main>
    );
  if (state === "error")
    return (
      <StatusScreen
        title="No pudimos cargar el aviso"
        message="Revisa tu conexión e intenta de nuevo."
        actionLabel="Reintentar"
        onAction={() => window.location.reload()}
      />
    );

  return (
    <main id="contenido" className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl space-y-6 px-5 py-8 pb-16 md:px-8">
        <header>
          <p className="text-xs font-bold tracking-[0.16em] text-decom-teal-text uppercase">
            Tus datos
          </p>
          <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">
            Aviso de privacidad y autorización de datos
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-fg">
            {mustAccept
              ? "Para entrar a la escuela necesitamos que leas este aviso y lo aceptes."
              : alreadyAccepted
                ? "Ya aceptaste este aviso. Puedes consultarlo cuando quieras."
                : "Así tratamos tus datos en la escuela."}
          </p>
        </header>

        {NOTICE_SECTIONS.map((section) => (
          <section
            key={section.title}
            className="rounded-3xl border border-line bg-surface p-5"
            aria-labelledby={`aviso-${section.title}`}
          >
            <h2 id={`aviso-${section.title}`} className="text-base font-bold">
              {section.title}
            </h2>
            <div className="mt-2 space-y-2 text-sm leading-6">
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}

        <details className="rounded-3xl border border-line bg-surface p-5">
          <summary className="cursor-pointer text-base font-bold">
            Política de tratamiento de datos personales de la IPUC (texto completo)
          </summary>
          <div className="mt-3 space-y-2 text-sm leading-6">
            {IPUC_POLICY.map((item, index) =>
              item.h ? (
                <h3 key={index} className="pt-2 text-sm font-bold">
                  {item.t}
                </h3>
              ) : (
                <p key={index}>{item.t}</p>
              ),
            )}
          </div>
        </details>

        {mustAccept ? (
          <section className="rounded-3xl border border-line bg-surface p-5">
            <div className="flex items-start gap-3">
              <input
                id={checkboxId}
                type="checkbox"
                checked={checked}
                onChange={(event) => setChecked(event.target.checked)}
                className="mt-1 size-5 shrink-0"
              />
              <label htmlFor={checkboxId} className="text-sm leading-6">
                {CHECKBOX_TEXT}
              </label>
            </div>
            {error ? (
              <p role="alert" className="mt-3 text-sm text-red-700">
                {error}
              </p>
            ) : null}
            <button
              type="button"
              disabled={!checked || saving}
              onClick={() => void handleAccept()}
              className="mt-4 min-h-11 rounded-xl bg-decom-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-decom-blue-hover disabled:opacity-60"
            >
              {saving ? "Guardando..." : "Acepto y continuar"}
            </button>
          </section>
        ) : (
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="min-h-11 rounded-xl border border-line px-5 py-3 text-sm font-semibold"
          >
            ← Volver al panel
          </button>
        )}
      </div>
    </main>
  );
}
