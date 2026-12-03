"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { StatusScreen } from "@/components/ui/StatusScreen";
import { friendlyError } from "@/lib/errors/friendly-error.mjs";
import { createClient } from "@/lib/supabase/client";

/**
 * T48: consulta del registro de acciones críticas (solo lectura).
 * La base decide qué filas se ven: administrador nacional todo; coordinación de distrito, solo su distrito.
 * Nadie puede editar ni borrar el registro (lo garantizan disparadores en la base y pruebas en el CI).
 */

type LogRow = {
  id: string;
  occurred_at: string;
  action: string;
  actor_user_id: string | null;
  target_user_id: string | null;
  district_id: string | null;
  details: Record<string, unknown> | null;
};

const ACTION_LABELS: Record<string, string> = {
  role_assigned: "Rol asignado",
  role_removed: "Rol retirado",
  membership_transferred: "Reubicación de creyente",
  invitation_request_approved: "Solicitud de ingreso aprobada",
  invitation_request_rejected: "Solicitud de ingreso rechazada",
  certificate_issued: "Certificado emitido",
  certificate_revoked: "Certificado revocado",
};

const PAGE_SIZE = 100;

function formatDate(value: string) {
  return new Intl.DateTimeFormat("es-CO", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "America/Bogota",
  }).format(new Date(value));
}

export default function ActionLogPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [access, setAccess] = useState<"checking" | "allowed" | "denied">("checking");
  const [rows, setRows] = useState<LogRow[]>([]);
  const [names, setNames] = useState<Record<string, string>>({});
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          router.replace("/");
          return;
        }

        const { data: assignments, error: assignmentError } = await supabase
          .from("user_role_assignments")
          .select("role_id")
          .eq("user_id", user.id);
        if (assignmentError) throw assignmentError;
        const roleIds = [...new Set((assignments ?? []).map((a) => a.role_id))];
        const { data: roles, error: rolesError } = await supabase
          .from("roles")
          .select("role_key")
          .in("id", roleIds);
        if (rolesError) throw rolesError;
        const keys = (roles ?? []).map((r) => r.role_key);
        if (!(keys.includes("national_admin") || keys.includes("district_coordinator"))) {
          if (active) setAccess("denied");
          return;
        }
        if (active) setAccess("allowed");

        // La tabla es nueva (migración pendiente): tipado suelto solo aquí.
        const loose = supabase as unknown as {
          from: (table: string) => {
            select: (cols: string) => {
              order: (
                col: string,
                opts: { ascending: boolean },
              ) => {
                limit: (n: number) => PromiseLike<{ data: LogRow[] | null; error: unknown }>;
              };
            };
          };
        };
        const { data, error } = await loose
          .from("critical_action_log")
          .select("id,occurred_at,action,actor_user_id,target_user_id,district_id,details")
          .order("occurred_at", { ascending: false })
          .limit(PAGE_SIZE);
        if (error) throw error;
        const list = data ?? [];
        if (!active) return;
        setRows(list);

        // Nombres de personas (si la base no deja verlos, se muestra un código corto).
        const ids = [
          ...new Set(
            list.flatMap((r) => [r.actor_user_id, r.target_user_id]).filter(Boolean) as string[],
          ),
        ];
        if (ids.length > 0) {
          const { data: profiles } = await supabase
            .from("profiles")
            .select("id,full_name")
            .in("id", ids);
          if (active) {
            setNames(
              Object.fromEntries(
                (profiles ?? []).flatMap((p) =>
                  p.full_name ? [[p.id, p.full_name] as const] : [],
                ),
              ),
            );
          }
        }
      } catch (error) {
        console.error("No fue posible cargar el registro de acciones:", error);
        if (active) setMessage(friendlyError(error, "cargar el registro de acciones"));
      } finally {
        if (active) setLoading(false);
      }
    }

    void Promise.resolve().then(load);
    return () => {
      active = false;
    };
  }, [router, supabase]);

  if (access === "checking")
    return (
      <main id="contenido" className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-fg">Verificando tu acceso...</p>
      </main>
    );
  if (access === "denied")
    return (
      <StatusScreen
        title="Acceso restringido"
        message="El registro de acciones es solo para administración nacional y coordinación de distrito."
        actionLabel="Volver al panel"
        onAction={() => router.push("/dashboard")}
      />
    );

  const who = (id: string | null) => (id ? (names[id] ?? `Persona ${id.slice(0, 8)}`) : "Sistema");
  const visible = rows.filter((r) => filter === "all" || r.action === filter);

  return (
    <main id="contenido" className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-5 py-6 md:px-8">
        <h1 className="text-2xl font-semibold">Registro de acciones</h1>
        <p className="mt-1 text-sm text-muted-fg">
          Quién hizo qué y cuándo en acciones sensibles. Solo se consulta: nadie puede editarlo ni
          borrarlo. Se muestran las últimas {PAGE_SIZE}.
        </p>

        <label className="mt-5 block text-xs font-semibold text-muted-fg" htmlFor="filtro-accion">
          Tipo de acción
        </label>
        <select
          id="filtro-accion"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="mt-1 min-h-11 rounded-xl border border-line bg-surface px-3 text-sm"
        >
          <option value="all">Todas</option>
          {Object.entries(ACTION_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        {message ? (
          <p role="alert" className="mt-4 text-sm text-red-700 dark:text-red-300">
            {message}
          </p>
        ) : null}

        {loading ? (
          <p className="mt-6 text-sm text-muted-fg">Cargando...</p>
        ) : visible.length === 0 ? (
          <p className="mt-6 rounded-2xl border border-line bg-surface p-5 text-sm text-muted-fg">
            No hay acciones registradas con este filtro.
          </p>
        ) : (
          <ul className="mt-5 space-y-3">
            {visible.map((row) => (
              <li key={row.id} className="rounded-2xl border border-line bg-surface p-4 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold">{ACTION_LABELS[row.action] ?? row.action}</span>
                  <time className="text-xs text-muted-fg" dateTime={row.occurred_at}>
                    {formatDate(row.occurred_at)}
                  </time>
                </div>
                <p className="mt-1 text-muted-fg">
                  Hecha por <strong className="text-foreground">{who(row.actor_user_id)}</strong>
                  {row.target_user_id ? (
                    <>
                      {" "}
                      sobre <strong className="text-foreground">{who(row.target_user_id)}</strong>
                    </>
                  ) : null}
                  .
                </p>
                {typeof row.details?.reason === "string" ? (
                  <p className="mt-1 text-xs text-muted-fg">Motivo: {row.details.reason}</p>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
