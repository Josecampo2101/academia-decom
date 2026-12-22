"use client";
import { StatusScreen } from "@/components/ui/StatusScreen";
import { Spinner } from "@/components/ui/Spinner";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { permissionsFor } from "@/lib/dashboard/navigation.mjs";
import {
  buildCongregationReport,
  congregationPage,
  congregationReportCsv,
  weeklyActivity,
} from "@/lib/academic/reports.mjs";
import { friendlyError } from "@/lib/errors/friendly-error.mjs";

// Reportes de coordinación (solo lectura). Cuenta únicamente lo que la base deja ver a esta persona.
type Access = "checking" | "allowed" | "denied" | "error";
type Congregation = { id: string; name: string };
type Membership = { user_id: string; congregation_id: string; member_status: string };
type Enrollment = { user_id: string; status: string };
type Submission = { user_id: string; status: string; submitted_at: string | null };

const PAGE = 1000;
const MAX_PAGES = 20;

export default function ReportsPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [access, setAccess] = useState<Access>("checking");
  const [accessWeeks, setAccessWeeks] = useState<Array<{ week_start: string; people: number }>>([]);
  const [congregations, setCongregations] = useState<Congregation[]>([]);
  const [memberships, setMemberships] = useState<Membership[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [truncated, setTruncated] = useState(false);
  const [now, setNow] = useState("");
  const [query, setQuery] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Lee una tabla completa en bloques de 1000 (la API corta en 1000 filas por consulta).
  const readAll = useCallback(
    async <T,>(table: string, columns: string): Promise<{ rows: T[]; cut: boolean }> => {
      const rows: T[] = [];
      for (let page = 0; page < MAX_PAGES; page += 1) {
        const { data, error: readError } = await (supabase as unknown as SupabaseClient)
          .from(table)
          .select(columns)
          .order("id")
          .range(page * PAGE, page * PAGE + PAGE - 1);
        if (readError) throw readError;
        const chunk = (data ?? []) as unknown as T[];
        rows.push(...chunk);
        if (chunk.length < PAGE) return { rows, cut: false };
      }
      return { rows, cut: true };
    },
    [supabase],
  );

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();
      if (authError || !user) {
        router.replace("/conexion");
        return;
      }
      const { data: roleRows, error: roleError } = await supabase
        .from("user_role_assignments")
        .select("role_id")
        .eq("user_id", user.id);
      if (roleError) throw roleError;
      const roleIds = [...new Set((roleRows ?? []).map((x) => x.role_id))];
      const { data: roles, error: rolesError } = roleIds.length
        ? await supabase.from("roles").select("role_key").in("id", roleIds)
        : { data: [], error: null };
      if (rolesError) throw rolesError;
      const roleKeys = (roles ?? []).map((x) => x.role_key as string);
      if (!permissionsFor(roleKeys).canManageInvitations) {
        setAccess("denied");
        return;
      }
      const [c, m, e, s] = await Promise.all([
        readAll<Congregation>("congregations", "id,name"),
        readAll<Membership>("memberships", "id,user_id,congregation_id,member_status"),
        readAll<Enrollment>("course_enrollments", "id,user_id,status"),
        readAll<Submission>("academic_activity_submissions", "id,user_id,status,submitted_at"),
      ]);
      setCongregations(c.rows);
      setMemberships(m.rows);
      setEnrollments(e.rows);
      setSubmissions(s.rows);
      setTruncated(c.cut || m.cut || e.cut || s.cut);
      setNow(new Date().toISOString());
      // Entradas por semana (T34). La función es nueva (migración pendiente): si no existe, se omite sin romper el reporte.
      try {
        const loose = supabase as unknown as {
          rpc: (
            fn: string,
            args: object,
          ) => PromiseLike<{
            data: Array<{ week_start: string; people: number }> | null;
            error: unknown;
          }>;
        };
        const { data: accessRows, error: accessError } = await loose.rpc("weekly_access_counts", {
          p_weeks: 8,
        });
        setAccessWeeks(accessError || !accessRows ? [] : [...accessRows].reverse());
      } catch {
        setAccessWeeks([]);
      }
      setAccess("allowed");
    } catch (err) {
      setError(friendlyError(err, "No fue posible calcular los reportes."));
      setAccess("error");
    } finally {
      setLoading(false);
    }
  }, [readAll, router, supabase]);

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (active) return load();
    });
    return () => {
      active = false;
    };
  }, [load]);

  const report = useMemo(
    () => buildCongregationReport(congregations, memberships, enrollments, submissions),
    [congregations, memberships, enrollments, submissions],
  );
  const view = useMemo(
    () => congregationPage(report.rows, { query, page: pageNumber }),
    [report, query, pageNumber],
  );
  const weeks = useMemo(
    () =>
      now
        ? weeklyActivity(
            submissions
              .filter((x) => x.submitted_at && x.status !== "draft")
              .map((x) => ({ user_id: x.user_id, at: x.submitted_at as string })),
            now,
            8,
          )
        : [],
    [submissions, now],
  );
  const maxPeople = Math.max(1, ...weeks.map((w) => w.people));

  function download() {
    const blob = new Blob(["﻿", congregationReportCsv(report)], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `reporte-congregaciones-${now.slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (access === "checking" || loading)
    return (
      <main id="contenido" className="flex min-h-screen items-center justify-center bg-background">
        <Spinner />
      </main>
    );
  if (access !== "allowed")
    return (
      <StatusScreen
        title={access === "denied" ? "Acceso restringido" : "No fue posible abrir los reportes"}
        message={error || "Los reportes son para coordinadores y administración nacional."}
        actionLabel="Volver al panel"
        onAction={() => router.push("/dashboard")}
      />
    );

  const t = report.totals;
  return (
    <main id="contenido" className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl space-y-6 px-5 py-8 md:px-8">
        <section>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-decom-teal-text">
            Coordinación
          </p>
          <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">Reportes</h1>
          <p className="mt-2 text-sm text-muted-fg">
            Avance por congregación y actividad semanal. Solo muestra lo que tu rol puede ver.
          </p>
        </section>

        {truncated && (
          <p role="status" className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900">
            Hay muchísimos registros y se leyó solo una parte; las cifras pueden ser menores a las
            reales.
          </p>
        )}
        {!report.rows.length && (
          <p role="status" className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900">
            No se encontraron congregaciones visibles para tu rol. Si deberías verlas, avisa a la
            administración.
          </p>
        )}

        <section className="grid gap-4 sm:grid-cols-4">
          {[
            { label: "Miembros activos", value: t.members },
            { label: "Matrículas activas", value: t.activeEnrollments },
            { label: "Matrículas completadas", value: t.completedEnrollments },
            { label: "Entregas por revisar", value: t.submitted },
          ].map((x) => (
            <article key={x.label} className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-xs text-muted-fg">{x.label}</p>
              <p className="mt-2 text-3xl font-extrabold">{x.value}</p>
            </article>
          ))}
        </section>

        <section className="rounded-3xl border border-line bg-surface p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold">Por congregación</h2>
            <button
              type="button"
              onClick={download}
              disabled={!report.rows.length}
              className="rounded-xl border border-line px-3 py-2 text-xs font-semibold text-muted-fg disabled:opacity-40"
            >
              Descargar (Excel/CSV)
            </button>
          </div>
          <label className="relative mt-4 block max-w-sm">
            <span className="sr-only">Buscar congregación</span>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-fg"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPageNumber(1);
              }}
              placeholder="Buscar congregación…"
              className="w-full rounded-xl border border-line bg-background py-2.5 pl-9 pr-3 text-sm"
            />
          </label>
          {/* Región desplazable alcanzable con teclado (accesibilidad): sin esto, quien no usa ratón no puede ver las columnas ocultas. */}
          <div
            className="mt-4 overflow-x-auto"
            role="region"
            aria-label="Tabla de avance por congregación"
            tabIndex={0}
          >
            <table className="w-full min-w-[720px] text-left text-sm">
              <caption className="sr-only">Avance y entregas por congregación</caption>
              <thead className="text-xs text-muted-fg">
                <tr>
                  <th scope="col" className="py-2 pr-3">
                    Congregación
                  </th>
                  <th scope="col" className="px-2 text-right">
                    Miembros
                  </th>
                  <th scope="col" className="px-2 text-right">
                    Matriculados
                  </th>
                  <th scope="col" className="px-2 text-right">
                    Activas
                  </th>
                  <th scope="col" className="px-2 text-right">
                    Completadas
                  </th>
                  <th scope="col" className="px-2 text-right">
                    % completado
                  </th>
                  <th scope="col" className="px-2 text-right">
                    Por revisar
                  </th>
                  <th scope="col" className="px-2 text-right">
                    Con cambios
                  </th>
                  <th scope="col" className="px-2 text-right">
                    Calificadas
                  </th>
                </tr>
              </thead>
              <tbody>
                {view.items.map((r) => (
                  <tr key={r.id} className="border-t border-line-soft">
                    <th scope="row" className="py-2.5 pr-3 font-semibold">
                      {r.name}
                    </th>
                    <td className="px-2 text-right">{r.members}</td>
                    <td className="px-2 text-right">{r.enrolledPeople}</td>
                    <td className="px-2 text-right">{r.activeEnrollments}</td>
                    <td className="px-2 text-right">{r.completedEnrollments}</td>
                    <td className="px-2 text-right">
                      {r.completionRate === null ? "—" : `${r.completionRate}%`}
                    </td>
                    <td className="px-2 text-right">{r.submitted}</td>
                    <td className="px-2 text-right">{r.changesRequested}</td>
                    <td className="px-2 text-right">{r.graded}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p role="status" className="text-xs text-muted-fg">
              {view.total
                ? `${view.from}–${view.to} de ${view.total} congregaciones`
                : "Ninguna congregación coincide con la búsqueda."}
            </p>
            {view.pages > 1 ? (
              <nav aria-label="Páginas de congregaciones" className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPageNumber(view.page - 1)}
                  disabled={view.page <= 1}
                  className="inline-flex min-h-11 items-center gap-1 rounded-xl border border-line px-3 text-xs font-semibold disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Anterior
                </button>
                <span className="text-xs text-muted-fg">
                  {view.page} de {view.pages}
                </span>
                <button
                  type="button"
                  onClick={() => setPageNumber(view.page + 1)}
                  disabled={view.page >= view.pages}
                  className="inline-flex min-h-11 items-center gap-1 rounded-xl border border-line px-3 text-xs font-semibold disabled:opacity-40"
                >
                  Siguiente
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </nav>
            ) : null}
          </div>
          {(report.unassigned.enrollments > 0 || report.unassigned.submissions > 0) && (
            <p className="mt-3 text-xs text-muted-fg">
              Sin congregación activa: {report.unassigned.enrollments} matrícula(s) y{" "}
              {report.unassigned.submissions} entrega(s) de personas sin membresía activa visible;
              no se suman a ninguna congregación.
            </p>
          )}
        </section>

        <section className="rounded-3xl border border-line bg-surface p-5">
          <h2 className="text-lg font-extrabold">Actividad semanal</h2>
          <p className="mt-1 text-xs text-muted-fg">
            Personas distintas que enviaron al menos una entrega esa semana (semana de lunes a
            domingo).
          </p>
          <ul className="mt-4 space-y-2">
            {weeks.map((w) => (
              <li key={w.week} className="flex items-center gap-3 text-xs">
                <span className="w-28 shrink-0 text-muted-fg">Desde {w.week}</span>
                <span
                  aria-hidden="true"
                  className="h-3 rounded bg-decom-teal"
                  style={{
                    width: `${Math.max(2, (w.people / maxPeople) * 100)}%`,
                    maxWidth: "60%",
                  }}
                />
                <span className="font-bold">{w.people}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-line bg-surface p-5">
          <h2 className="text-lg font-extrabold">Entradas a la plataforma</h2>
          <p className="mt-1 text-xs text-muted-fg">
            Personas distintas que entraron al menos un día esa semana (lunes a domingo, hora de
            Colombia). Solo cuenta a partir de que se activó la medición y solo de tu alcance.
          </p>
          {accessWeeks.length === 0 ? (
            <p className="mt-4 text-xs text-muted-fg">
              Todavía no hay datos de entradas para mostrar.
            </p>
          ) : (
            <ul className="mt-4 space-y-2">
              {accessWeeks.map((w) => (
                <li key={w.week_start} className="flex items-center gap-3 text-xs">
                  <span className="w-28 shrink-0 text-muted-fg">Desde {w.week_start}</span>
                  <span
                    aria-hidden="true"
                    className="h-3 rounded bg-decom-blue"
                    style={{
                      width: `${Math.max(2, (w.people / Math.max(1, ...accessWeeks.map((x) => x.people))) * 100)}%`,
                      maxWidth: "60%",
                    }}
                  />
                  <span className="font-bold">{w.people}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
