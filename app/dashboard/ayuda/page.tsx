"use client";
import { Spinner } from "@/components/ui/Spinner";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { guidesFor } from "@/lib/help/guides.mjs";
import ConsentNoticeDialog from "@/components/consent/ConsentNoticeDialog";
import { TOUR_START_EVENT } from "@/lib/onboarding/tour.mjs";
import { SUPPORT_EMAIL, SUPPORT_NAME, supportMailto } from "@/lib/help/support.mjs";
import { Mail } from "lucide-react";

// Ayuda por rol. Solo texto: muestra las guías que corresponden a los roles de la persona.
export default function HelpPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [roleKeys, setRoleKeys] = useState<string[] | null>(null);

  useEffect(() => {
    let active = true;
    void (async () => {
      let keys: string[] = [];
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          router.replace("/conexion");
          return;
        }
        const { data: assignments } = await supabase
          .from("user_role_assignments")
          .select("role_id")
          .eq("user_id", user.id);
        const ids = [...new Set((assignments ?? []).map((x) => x.role_id))];
        if (ids.length) {
          const { data: roles } = await supabase.from("roles").select("role_key").in("id", ids);
          keys = (roles ?? []).map((x) => x.role_key as string);
        }
      } catch {
        // Si no se pueden leer los roles, se muestran solo las ayudas generales.
      }
      if (active) setRoleKeys(keys);
    })();
    return () => {
      active = false;
    };
  }, [router, supabase]);

  if (roleKeys === null)
    return (
      <main id="contenido" className="flex min-h-screen items-center justify-center bg-background">
        <Spinner />
      </main>
    );

  const guides = guidesFor(roleKeys);
  return (
    <main id="contenido" className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl space-y-6 px-5 py-8 md:px-8">
        <section>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-decom-teal-text">
            Ayuda
          </p>
          <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">¿Cómo te podemos ayudar?</h1>
          <p className="mt-2 text-sm text-muted-fg">
            Respuestas cortas según tu rol. Si no encuentras lo que buscas, escríbenos al correo de
            soporte contando qué estabas haciendo y qué mensaje apareció.
          </p>
        </section>
        {/* T38: canal único de soporte (definido en lib/help/support.mjs). */}
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-line bg-surface p-5">
          <div className="min-w-0">
            <h2 className="text-lg font-extrabold">{SUPPORT_NAME}</h2>
            <p className="mt-1 text-xs text-muted-fg">
              Todas las dudas se atienden por correo. Escribe desde el correo con el que te
              registraste e indica tu nombre y tu congregación.
            </p>
            <p className="mt-2 break-all text-sm font-semibold">{SUPPORT_EMAIL}</p>
          </div>
          <a
            href={supportMailto(
              "Escuela D34 · Duda de soporte",
              "Hola, tengo una duda sobre la Escuela de Comunicadores D34.\n\nMi nombre:\nMi congregación:\nMi duda:\n",
            )}
            className="inline-flex items-center gap-2 rounded-xl bg-decom-blue px-5 py-3 text-sm font-bold text-white hover:bg-decom-blue-hover"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Escribir a soporte
          </a>
        </section>
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-line bg-surface p-5">
          <div>
            <h2 className="text-lg font-extrabold">Inducción en video</h2>
            <p className="mt-1 text-xs text-muted-fg">
              Vuelve a ver la bienvenida y la explicación de cada panel.
            </p>
          </div>
          <button
            type="button"
            onClick={() => router.push("/dashboard/bienvenida")}
            className="rounded-xl bg-decom-blue px-5 py-3 text-sm font-bold text-white hover:bg-decom-blue-hover"
          >
            Ver inducción
          </button>
        </section>
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-line bg-surface p-5">
          <div>
            <h2 className="text-lg font-extrabold">Recorrido por la plataforma</h2>
            <p className="mt-1 text-xs text-muted-fg">
              Una guía rápida que explica cada opción del menú, paso a paso.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(TOUR_START_EVENT))}
            className="rounded-xl border border-line px-5 py-3 text-sm font-bold"
          >
            Ver el recorrido
          </button>
        </section>
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-line bg-surface p-5">
          <div>
            <h2 className="text-lg font-extrabold">Tus datos</h2>
            <p className="mt-1 text-xs text-muted-fg">
              Qué datos guardamos, para qué, quién los ve y cómo ejercer tus derechos.
            </p>
          </div>
          <ConsentNoticeDialog
            label="Ver aviso de privacidad"
            className="rounded-xl border border-line px-5 py-3 text-sm font-bold"
          />
        </section>
        {guides.map((g) => (
          <section key={g.id} className="rounded-3xl border border-line bg-surface p-5">
            <h2 className="text-lg font-extrabold">{g.title}</h2>
            <p className="mt-1 text-xs text-muted-fg">{g.intro}</p>
            <div className="mt-3 divide-y divide-line-soft">
              {g.topics.map((t) => (
                <details key={t.q} className="group py-3">
                  <summary className="cursor-pointer text-sm font-semibold">{t.q}</summary>
                  <p className="mt-2 text-sm leading-relaxed text-muted-fg">{t.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
