"use client";

// T65: ventana de bienvenida del primer ingreso.
//   ¡Bienvenido/Bienvenida, (primer nombre)!
//   De IPUC (iglesia), estamos muy contentos de que estés aquí y hagas parte de este mundo de las comunicaciones.
//   Que Dios bendiga tu aprendizaje.
// Sale una sola vez. Quien no tiene registrado si es hombre o mujer (cuentas anteriores al cambio) lo elige aquí.
// Nunca bloquea la plataforma: si la base falla o aún no tiene la migración 31, simplemente no aparece.

import { useEffect, useRef, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { HeartHandshake, LoaderCircle } from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import {
  buildWelcomeMessage,
  formatFirstName,
  parseWelcome,
  type Gender,
  type WelcomeData,
} from "@/lib/welcome/welcome";

// Las funciones son nuevas y aún no están en los tipos generados: se usa un cliente "flexible".
type LooseClient = {
  rpc: (
    fn: string,
    args?: Record<string, unknown>,
  ) => PromiseLike<{ data: unknown; error: unknown }>;
};

// Si guardar falla, no se vuelve a mostrar en esta sesión del navegador (se intentará en la próxima).
const SESSION_KEY = "decom-bienvenida-cerrada";

export default function WelcomeDialog({
  supabase,
  onResolved,
}: {
  supabase: SupabaseClient;
  /** Se llama cuando ya no hay bienvenida pendiente (para que arranque el recorrido guiado). */
  onResolved: () => void;
}) {
  const client = supabase as unknown as LooseClient;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const resolvedRef = useRef(false);
  const [data, setData] = useState<WelcomeData | null>(null);
  const [chosen, setChosen] = useState<Gender | null>(null);
  const [saving, setSaving] = useState(false);

  function resolve() {
    if (resolvedRef.current) return;
    resolvedRef.current = true;
    onResolved();
  }

  // Consulta si la persona aún no ha visto la bienvenida.
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        if (sessionStorage.getItem(SESSION_KEY) === "1") {
          resolve();
          return;
        }
      } catch {
        // Sin almacenamiento de sesión: se sigue con la consulta normal.
      }
      try {
        const { data: raw, error: loadError } = await client.rpc("get_my_welcome");
        if (!active) return;
        const parsed = loadError ? null : parseWelcome(raw);
        if (!parsed || !parsed.needs_welcome) {
          resolve();
          return;
        }
        setData(parsed);
      } catch {
        if (active) resolve();
      }
    }
    void load();
    return () => {
      active = false;
    };
    // Solo al entrar al panel.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Abre la ventana cuando hay bienvenida pendiente.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && data && !dialog.open) dialog.showModal();
  }, [data]);

  const gender = data?.gender ?? chosen;
  const message = data && gender ? buildWelcomeMessage({ ...data, gender }) : null;

  async function finish() {
    if (!data || !gender || saving) return;
    setSaving(true);
    try {
      const { error: saveError } = await client.rpc(
        "complete_my_welcome",
        data.gender ? {} : { p_gender: gender },
      );
      if (saveError) throw saveError;
    } catch {
      // No se bloquea a nadie por un fallo al guardar: se cierra y se mostrará en otra sesión.
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Sin almacenamiento de sesión: no pasa nada.
      }
    } finally {
      setSaving(false);
      dialogRef.current?.close();
      setData(null);
      resolve();
    }
  }

  if (!data) return null;

  const firstName = formatFirstName(data.first_name);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => {
        // Con Escape solo se cierra si ya se sabe cómo saludar.
        event.preventDefault();
        if (gender) void finish();
      }}
      aria-labelledby="bienvenida-titulo"
      aria-describedby="bienvenida-texto"
      className="m-auto w-[min(94vw,28rem)] overflow-hidden rounded-3xl border border-line bg-surface p-0 text-foreground shadow-2xl backdrop:bg-[#102D4D]/70"
    >
      <div className="bg-[#102D4D] px-6 pt-6 pb-5 text-center text-white">
        <BrandLogo variant="compacto" tone="blanco" className="mx-auto w-24" />
        <p className="mt-3 text-xs font-bold tracking-[.2em] uppercase opacity-90">
          Escuela de Comunicadores D34
        </p>
      </div>

      <div className="px-6 pt-6 pb-6 text-center">
        {!data.gender ? (
          <fieldset className="mb-5">
            <legend className="mx-auto text-sm font-semibold">
              {firstName ? `${firstName}, ¿cómo te saludamos?` : "¿Cómo te saludamos?"}
            </legend>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {(
                [
                  ["male", "Bienvenido"],
                  ["female", "Bienvenida"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={chosen === value}
                  onClick={() => setChosen(value)}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${chosen === value ? "border-decom-blue bg-decom-blue text-white" : "border-line hover:bg-surface-muted"}`}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-fg">Lo puedes cambiar después en «Mi perfil».</p>
          </fieldset>
        ) : null}

        {message ? (
          <>
            <h2
              id="bienvenida-titulo"
              className="text-2xl font-bold motion-safe:animate-[insignia-entrada_500ms_ease-out]"
            >
              {message.title}
            </h2>
            <p id="bienvenida-texto" className="mt-3 text-base leading-7">
              {message.body}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-decom-blue-text">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              {message.blessing}
            </p>
          </>
        ) : (
          <h2 id="bienvenida-titulo" className="sr-only">
            Bienvenida a la Escuela de Comunicadores
          </h2>
        )}

        <button
          type="button"
          onClick={() => void finish()}
          disabled={!gender || saving}
          autoFocus={Boolean(data.gender)}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-decom-blue px-5 py-3 text-sm font-bold text-white hover:bg-decom-blue-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
          {gender ? "Comenzar" : "Elige una opción para continuar"}
        </button>
      </div>
    </dialog>
  );
}
