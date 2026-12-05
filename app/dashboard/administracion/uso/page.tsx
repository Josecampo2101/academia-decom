"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { StatusScreen } from "@/components/ui/StatusScreen";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/lib/supabase/database.types";
import { friendlyError } from "@/lib/errors/friendly-error.mjs";
import { pageTitleFor, permissionsFor } from "@/lib/dashboard/navigation.mjs";
import { CONSENT_VERSION } from "@/lib/consent/notice.mjs";
import {
  RANGE_OPTIONS,
  barPercent,
  filterPeople,
  formatMinutes,
  formatSeconds,
  hourLabel,
  maxOf,
  relativeTime,
  shortDay,
} from "@/lib/usage/presentation.mjs";

type AccessState = "checking" | "allowed" | "denied" | "error";
type Person = Database["public"]["Functions"]["get_usage_people"]["Returns"][number];
type Overview = {
  enabled: boolean;
  days: number;
  people_in_scope: number;
  people_active: number;
  visits: number;
  total_minutes: number;
  sessions: number;
  avg_session_minutes: number;
  by_day: { day: string; people: number; visits: number; minutes: number }[];
  by_hour: { hour: number; visits: number }[];
  top_pages: { path: string; visits: number; people: number; avg_seconds: number }[];
};

const cardClass = "rounded-3xl border border-line bg-surface p-5";
const thClass = "px-3 py-2 text-left text-xs font-bold text-muted-fg";
const tdClass = "px-3 py-2 align-top text-sm";

function Kpi({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className={cardClass}>
      <p className="text-xs font-semibold text-muted-fg">{label}</p>
      <p className="mt-2 text-2xl font-extrabold">{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted-fg">{hint}</p> : null}
    </div>
  );
}

export default function UsagePage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [access, setAccess] = useState<AccessState>("checking");
  const [isNational, setIsNational] = useState(false);
  const [days, setDays] = useState(7);
  const [overview, setOverview] = useState<Overview | null>(null);
  const [people, setPeople] = useState<Person[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [consent, setConsent] = useState<{
    required: boolean;
    accepted: number;
    people: number;
  } | null>(null);
  const [notice, setNotice] = useState("");
  const [noticeError, setNoticeError] = useState(false);

  const say = useCallback((text: string, isError = false) => {
    setNotice(text);
    setNoticeError(isError);
  }, []);

  // 1. Acceso: administración nacional o coordinación de distrito (las funciones de la base limitan además el alcance).
  useEffect(() => {
    let active = true;
    async function verifyAccess() {
      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();
        if (!active) return;
        if (authError || !user) {
          router.replace("/conexion");
          return;
        }
        const { data: assignments, error: assignmentError } = await supabase
          .from("user_role_assignments")
          .select("role_id")
          .eq("user_id", user.id);
        if (assignmentError) throw assignmentError;
        const ids = [...new Set((assignments ?? []).map((item) => item.role_id))];
        let keys: string[] = [];
        if (ids.length) {
          const { data: roles, error: rolesError } = await supabase
            .from("roles")
            .select("id, role_key")
            .in("id", ids);
          if (rolesError) throw rolesError;
          keys = (roles ?? []).map((r) => r.role_key);
        }
        if (!active) return;
        const permissions = permissionsFor(keys);
        setIsNational(permissions.isNationalAdmin);
        setAccess(permissions.canViewUsage ? "allowed" : "denied");
      } catch (error) {
        console.error("Error verificando acceso al uso de la plataforma:", error);
        if (active) setAccess("error");
      }
    }
    void Promise.resolve().then(verifyAccess);
    return () => {
      active = false;
    };
  }, [router, supabase]);

  // 2. Datos del periodo elegido.
  const load = useCallback(
    async (range: number) => {
      setLoading(true);
      try {
        const [overviewResult, peopleResult] = await Promise.all([
          supabase.rpc("get_usage_overview", { p_days: range }),
          supabase.rpc("get_usage_people", { p_days: range }),
        ]);
        if (overviewResult.error) throw overviewResult.error;
        if (peopleResult.error) throw peopleResult.error;
        setOverview(overviewResult.data as unknown as Overview);
        setPeople(peopleResult.data ?? []);
        setNotice("");
      } catch (error) {
        console.error("Error cargando el uso de la plataforma:", error);
        say(friendlyError(error, "No fue posible cargar las métricas."), true);
      } finally {
        setLoading(false);
      }
    },
    [say, supabase],
  );

  useEffect(() => {
    if (access !== "allowed") return;
    void Promise.resolve().then(() => load(days));
  }, [access, days, load]);

  const loadConsent = useCallback(async () => {
    const { data, error } = await supabase.rpc("get_data_consent_summary", {
      p_version: CONSENT_VERSION,
    });
    if (!error && data) setConsent(data as { required: boolean; accepted: number; people: number });
  }, [supabase]);

  useEffect(() => {
    if (access !== "allowed" || !isNational) return;
    void Promise.resolve().then(loadConsent);
  }, [access, isNational, loadConsent]);

  async function handleConsentToggle(required: boolean) {
    const question = required
      ? "Al encender, TODAS las personas deberán aceptar el aviso de datos la próxima vez que entren, y no podrán usar el panel hasta aceptar.\n\n¿El texto ya fue revisado por la parte jurídica de la IPUC?"
      : "Al apagar, nadie quedará bloqueado por el aviso. Las aceptaciones ya guardadas se conservan.\n\n¿Apagar la exigencia?";
    if (!window.confirm(question)) return;
    setBusy(true);
    try {
      const { error } = await supabase.rpc("set_data_consent_required", { p_required: required });
      if (error) throw error;
      say(required ? "Aceptación de datos exigida." : "Aceptación de datos ya no se exige.");
      await loadConsent();
    } catch (error) {
      console.error("Error cambiando la exigencia del aviso:", error);
      say(friendlyError(error, "No fue posible cambiar el ajuste."), true);
    } finally {
      setBusy(false);
    }
  }

  async function handleToggle(enable: boolean) {
    const question = enable
      ? "Al encender, la plataforma empezará a registrar qué pantallas visita cada persona y cuánto tiempo está activa en ellas.\n\n¿Ya informaste a las personas y tienes el texto de consentimiento listo?"
      : "Al apagar, se deja de registrar desde ahora. Lo ya registrado se conserva.\n\n¿Apagar el registro?";
    if (!window.confirm(question)) return;
    setBusy(true);
    try {
      const { error } = await supabase.rpc("set_usage_tracking", { p_enabled: enable });
      if (error) throw error;
      say(
        enable
          ? "Registro encendido. Las personas empezarán a registrarse al entrar o al recargar."
          : "Registro apagado.",
      );
      await load(days);
    } catch (error) {
      console.error("Error cambiando el registro de uso:", error);
      say(friendlyError(error, "No fue posible cambiar el registro."), true);
    } finally {
      setBusy(false);
    }
  }

  if (access === "checking")
    return (
      <main id="contenido" className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-fg">Verificando tu acceso...</p>
      </main>
    );
  if (access !== "allowed")
    return (
      <StatusScreen
        title={access === "error" ? "No pudimos validar tu acceso" : "Acceso restringido"}
        message="El uso de la plataforma lo ven la coordinación de distrito y la administración nacional."
        actionLabel="Volver al panel"
        onAction={() => router.push("/dashboard")}
      />
    );

  const enabled = overview?.enabled === true;
  const byDay = overview?.by_day ?? [];
  const byHour = overview?.by_hour ?? [];
  const topPages = overview?.top_pages ?? [];
  const maxDayPeople = maxOf(byDay.map((d) => d.people));
  const maxHourVisits = maxOf(byHour.map((h) => h.visits));
  const busiestHours = [...byHour]
    .filter((h) => h.visits > 0)
    .sort((a, b) => b.visits - a.visits || a.hour - b.hour)
    .slice(0, 3);
  const visiblePeople = filterPeople(people, query);
  const activeShare = overview?.people_in_scope
    ? `${Math.round((overview.people_active / overview.people_in_scope) * 100)} % de ${overview.people_in_scope}`
    : undefined;

  return (
    <main id="contenido" className="min-h-screen bg-background text-foreground">
      <header>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 pt-6 md:px-8">
          <p className="text-xs text-muted-fg">Administración · Uso de la plataforma</p>
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="rounded-xl border border-line px-4 py-2.5 text-xs font-semibold text-muted-fg"
          >
            ← Panel
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-6 px-5 py-7 pb-12 md:px-8 md:py-9">
        <section>
          <p className="text-xs font-bold tracking-[0.16em] text-decom-teal-text uppercase">
            Métricas
          </p>
          <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">Uso de la plataforma</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-fg">
            Cuántas personas entran, cuánto tiempo están activas en cada pantalla y qué hacen
            (lecciones, entregas y evaluaciones). Solo ves a las personas de tu alcance. Las horas
            son de Colombia.
          </p>
        </section>

        {notice ? (
          <p
            role={noticeError ? "alert" : "status"}
            className={`rounded-2xl border px-4 py-3 text-sm ${
              noticeError ? "border-red-300 bg-red-50 text-red-800" : "border-line bg-surface"
            }`}
          >
            {notice}
          </p>
        ) : null}

        <section className={cardClass} aria-labelledby="estado-registro">
          <h2 id="estado-registro" className="text-base font-bold">
            Estado del registro: {enabled ? "encendido" : "apagado"}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-fg">
            {enabled
              ? "Se registra, por cada pantalla visitada: la persona, la ruta (sin identificadores ni parámetros), los segundos de tiempo activo y la hora. Se cuenta solo con la pestaña visible y con actividad en los últimos 5 minutos."
              : "Mientras esté apagado, nadie registra nada y las cifras de abajo solo muestran lo registrado antes. Debe encenderlo la administración nacional, cuando el aviso y el consentimiento de datos estén listos."}
          </p>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-fg">
            No se guarda lo que escribe o responde la persona, ni su IP, ni su dispositivo.
          </p>
          {isNational ? (
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleToggle(!enabled)}
              className="mt-4 min-h-11 rounded-xl bg-decom-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-decom-blue-hover disabled:opacity-60"
            >
              {enabled ? "Apagar el registro" : "Encender el registro"}
            </button>
          ) : (
            <p className="mt-3 text-xs text-muted-fg">
              Solo la administración nacional puede encenderlo o apagarlo.
            </p>
          )}
        </section>

        {isNational && consent ? (
          <section className={cardClass} aria-labelledby="estado-aviso">
            <h2 id="estado-aviso" className="text-base font-bold">
              Aviso de datos: {consent.required ? "se exige" : "no se exige"}
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-fg">
              Han aceptado la versión actual {consent.accepted} de {consent.people} personas. Si se
              exige, quien no haya aceptado verá el aviso al entrar y no podrá usar el panel hasta
              aceptar. Enciéndelo cuando la parte jurídica de la IPUC haya revisado el texto.
            </p>
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleConsentToggle(!consent.required)}
              className="mt-4 min-h-11 rounded-xl border border-line px-5 py-3 text-sm font-semibold disabled:opacity-60"
            >
              {consent.required ? "Dejar de exigirlo" : "Exigir la aceptación"}
            </button>
          </section>
        ) : null}

        <section className="flex flex-wrap items-end gap-4" aria-label="Periodo">
          <label className="block text-sm font-semibold">
            Periodo
            <select
              value={days}
              onChange={(event) => setDays(Number(event.target.value))}
              className="mt-2 w-full rounded-xl border border-line bg-surface px-3 py-3 text-sm outline-none focus:border-decom-blue"
            >
              {RANGE_OPTIONS.map((option) => (
                <option key={option.days} value={option.days}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          {loading ? <p className="pb-3 text-sm text-muted-fg">Cargando...</p> : null}
        </section>

        {overview ? (
          <>
            <section aria-label="Resumen" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Kpi
                label="Personas que entraron"
                value={String(overview.people_active)}
                hint={activeShare}
              />
              <Kpi label="Pantallas visitadas" value={String(overview.visits)} />
              <Kpi label="Tiempo activo total" value={formatMinutes(overview.total_minutes)} />
              <Kpi
                label="Duración media de una sesión"
                value={formatMinutes(overview.avg_session_minutes)}
                hint={`${overview.sessions} sesiones`}
              />
            </section>

            <section className={cardClass} aria-labelledby="por-dia">
              <h2 id="por-dia" className="text-base font-bold">
                Personas por día
              </h2>
              <ul className="mt-4 space-y-2">
                {byDay.map((item) => (
                  <li
                    key={item.day}
                    className="grid grid-cols-[6.5rem_1fr_auto] items-center gap-3"
                  >
                    <span className="text-xs text-muted-fg">{shortDay(item.day)}</span>
                    <span className="h-3 overflow-hidden rounded-full bg-line" aria-hidden="true">
                      <span
                        className="block h-3 rounded-full bg-decom-blue"
                        style={{ width: `${barPercent(item.people, maxDayPeople)}%` }}
                      />
                    </span>
                    <span className="text-xs font-semibold">
                      {item.people} {item.people === 1 ? "persona" : "personas"} ·{" "}
                      {formatMinutes(item.minutes)}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className={cardClass} aria-labelledby="por-hora">
              <h2 id="por-hora" className="text-base font-bold">
                A qué hora entran
              </h2>
              <p className="mt-1 text-sm text-muted-fg">
                {busiestHours.length
                  ? `Horas con más visitas: ${busiestHours
                      .map((h) => `${hourLabel(h.hour)} (${h.visits})`)
                      .join(", ")}.`
                  : "Aún no hay visitas en este periodo."}
              </p>
              <div className="mt-4 flex h-28 items-end gap-1" aria-hidden="true">
                {byHour.map((item) => (
                  <div
                    key={item.hour}
                    title={`${hourLabel(item.hour)}: ${item.visits} visitas`}
                    className="flex-1 rounded-t bg-decom-teal-text/70"
                    style={{ height: `${Math.max(2, barPercent(item.visits, maxHourVisits))}%` }}
                  />
                ))}
              </div>
              <div
                className="mt-1 flex justify-between text-[11px] text-muted-fg"
                aria-hidden="true"
              >
                <span>12 a. m.</span>
                <span>6 a. m.</span>
                <span>12 p. m.</span>
                <span>6 p. m.</span>
                <span>11 p. m.</span>
              </div>
            </section>

            <section className={cardClass} aria-labelledby="pantallas">
              <h2 id="pantallas" className="text-base font-bold">
                Qué pantallas miran
              </h2>
              {topPages.length ? (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[32rem]">
                    <caption className="sr-only">Pantallas más visitadas del periodo</caption>
                    <thead>
                      <tr>
                        <th scope="col" className={thClass}>
                          Pantalla
                        </th>
                        <th scope="col" className={thClass}>
                          Visitas
                        </th>
                        <th scope="col" className={thClass}>
                          Personas
                        </th>
                        <th scope="col" className={thClass}>
                          Tiempo medio
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {topPages.map((page) => (
                        <tr key={page.path} className="border-t border-line">
                          <th scope="row" className={`${tdClass} text-left font-semibold`}>
                            {pageTitleFor(page.path)}
                            <span className="block text-xs font-normal text-muted-fg">
                              {page.path}
                            </span>
                          </th>
                          <td className={tdClass}>{page.visits}</td>
                          <td className={tdClass}>{page.people}</td>
                          <td className={tdClass}>{formatSeconds(page.avg_seconds)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="mt-2 text-sm text-muted-fg">Aún no hay visitas en este periodo.</p>
              )}
            </section>

            <section className={cardClass} aria-labelledby="personas">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h2 id="personas" className="text-base font-bold">
                  Qué hace cada persona
                </h2>
                <label className="block text-sm font-semibold">
                  Buscar por nombre o rol
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-line bg-surface px-3 py-3 text-sm outline-none focus:border-decom-blue sm:w-72"
                  />
                </label>
              </div>
              {visiblePeople.length ? (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[52rem]">
                    <caption className="sr-only">
                      Actividad por persona en el periodo, de más a menos tiempo
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col" className={thClass}>
                          Persona
                        </th>
                        <th scope="col" className={thClass}>
                          Última vez
                        </th>
                        <th scope="col" className={thClass}>
                          Días
                        </th>
                        <th scope="col" className={thClass}>
                          Tiempo activo
                        </th>
                        <th scope="col" className={thClass}>
                          Más usa
                        </th>
                        <th scope="col" className={thClass}>
                          Lecciones
                        </th>
                        <th scope="col" className={thClass}>
                          Actividades
                        </th>
                        <th scope="col" className={thClass}>
                          Evaluaciones
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {visiblePeople.map((person) => (
                        <tr key={person.person_id} className="border-t border-line">
                          <th scope="row" className={`${tdClass} text-left font-semibold`}>
                            {person.full_name}
                            <span className="block text-xs font-normal text-muted-fg">
                              {person.role_names}
                            </span>
                          </th>
                          <td className={tdClass}>{relativeTime(person.last_seen)}</td>
                          <td className={tdClass}>{person.days_active}</td>
                          <td className={tdClass}>{formatMinutes(person.minutes)}</td>
                          <td className={tdClass}>
                            {person.top_page ? pageTitleFor(person.top_page) : "—"}
                          </td>
                          <td className={tdClass}>{person.lessons_completed}</td>
                          <td className={tdClass}>{person.activities_sent}</td>
                          <td className={tdClass}>{person.assessments_sent}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="mt-3 text-sm text-muted-fg">
                  {people.length
                    ? "Nadie coincide con la búsqueda."
                    : "No hay personas en tu alcance todavía."}
                </p>
              )}
              <p className="mt-3 text-xs text-muted-fg">
                «Lecciones», «Actividades» y «Evaluaciones» cuentan lo completado o enviado en el
                periodo, y salen de los datos académicos, no del registro de pantallas. Se muestran
                hasta 500 personas.
              </p>
            </section>
          </>
        ) : null}
      </div>
    </main>
  );
}
