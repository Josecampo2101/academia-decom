"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { StatusScreen } from "@/components/ui/StatusScreen";
import { CERTIFICATE_ISSUER } from "@/lib/certificates/issuer";
import { friendlyError } from "@/lib/errors/friendly-error.mjs";
import { createClient } from "@/lib/supabase/client";

/**
 * Certificados emitidos por DECOM · Distrito 34 (T31, PROVISIONAL hasta decidir el diseño T30).
 * Quién emite o revoca lo decide la base (administrador nacional o coordinación del distrito del curso).
 * Un certificado solo se emite para un curso completado y no se borra: se revoca con un motivo.
 */

type Certificate = {
  id: string;
  code: string;
  enrollment_id: string;
  holder_name: string;
  course_title: string;
  issued_at: string;
  status: "issued" | "revoked";
  revoke_reason: string | null;
};

type Pending = {
  enrollmentId: string;
  person: string;
  course: string;
  completedAt: string | null;
};

// Escapa una celda del CSV y neutraliza fórmulas (=, +, -, @) para que Excel o Sheets no las ejecuten.
function csvCell(value: string) {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

// Las tablas y funciones de certificados aún no están en los tipos generados: tipado suelto solo aquí.
type Loose = {
  from: (table: string) => {
    select: (cols: string) => {
      order: (
        col: string,
        opts: { ascending: boolean },
      ) => { limit: (n: number) => PromiseLike<{ data: Certificate[] | null; error: unknown }> };
    };
  };
  rpc: (fn: string, args: object) => PromiseLike<{ error: { message?: string } | null }>;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("es-CO", {
    dateStyle: "medium",
    timeZone: "America/Bogota",
  }).format(new Date(value));
}

export default function CertificatesAdminPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [access, setAccess] = useState<"checking" | "allowed" | "denied">("checking");
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [pending, setPending] = useState<Pending[]>([]);
  const [completedAtByEnrollment, setCompletedAtByEnrollment] = useState<Map<string, string>>(
    new Map(),
  );
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [revoking, setRevoking] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    const loose = supabase as unknown as Loose;
    const { data: certs, error } = await loose
      .from("certificates")
      .select("id,code,enrollment_id,holder_name,course_title,issued_at,status,revoke_reason")
      .order("issued_at", { ascending: false })
      .limit(200);
    if (error) throw error;
    const list = certs ?? [];
    setCertificates(list);

    // Cursos completados que aún no tienen certificado (la base limita las filas al alcance de quien consulta).
    const { data: done, error: doneError } = await supabase
      .from("course_enrollments")
      .select("id,user_id,course_id,completed_at")
      .eq("status", "completed")
      .limit(200);
    if (doneError) throw doneError;
    setCompletedAtByEnrollment(
      new Map(
        (done ?? []).flatMap((e) => (e.completed_at ? [[e.id, e.completed_at] as const] : [])),
      ),
    );
    const issued = new Set(list.map((c) => c.enrollment_id));
    const open = (done ?? []).filter((e) => !issued.has(e.id));
    if (open.length === 0) {
      setPending([]);
      return;
    }
    const [{ data: people }, { data: courses }] = await Promise.all([
      supabase
        .from("profiles")
        .select("id,full_name")
        .in("id", [...new Set(open.map((e) => e.user_id))]),
      supabase
        .from("courses")
        .select("id,title")
        .in("id", [...new Set(open.map((e) => e.course_id))]),
    ]);
    const personName = new Map((people ?? []).map((p) => [p.id, p.full_name ?? "Sin nombre"]));
    const courseTitle = new Map((courses ?? []).map((c) => [c.id, c.title]));
    setPending(
      open.map((e) => ({
        enrollmentId: e.id,
        person: personName.get(e.user_id) ?? "Sin nombre",
        course: courseTitle.get(e.course_id) ?? "Curso",
        completedAt: e.completed_at,
      })),
    );
  }, [supabase]);

  useEffect(() => {
    let active = true;
    async function start() {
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
        await load();
      } catch (error) {
        console.error("No fue posible cargar los certificados:", error);
        if (active) setMessage(friendlyError(error, "cargar los certificados"));
      } finally {
        if (active) setLoading(false);
      }
    }
    void Promise.resolve().then(start);
    return () => {
      active = false;
    };
  }, [load, router, supabase]);

  // Descarga la lista completa: por emitir, vigentes y revocados, con la fecha en que se completó el curso.
  function downloadCsv() {
    const header = [
      "Persona",
      "Curso",
      "Estado",
      "Curso completado",
      "Certificado emitido",
      "Código",
    ];
    const day = (value: string | null | undefined) => (value ? formatDate(value) : "");
    const rows = [
      ...pending.map((p) => [p.person, p.course, "Por emitir", day(p.completedAt), "", ""]),
      ...certificates.map((c) => [
        c.holder_name,
        c.course_title,
        c.status === "issued" ? "Vigente" : "Revocado",
        day(completedAtByEnrollment.get(c.enrollment_id)),
        day(c.issued_at),
        c.code,
      ]),
    ];
    const text = [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
    const blob = new Blob(["\ufeff" + text], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `certificados-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function issue(item: Pending) {
    setBusyId(item.enrollmentId);
    setMessage("");
    setNotice("");
    const { error } = await (supabase as unknown as Loose).rpc("issue_certificate", {
      p_enrollment_id: item.enrollmentId,
    });
    if (error) {
      setMessage(error.message ?? friendlyError(error, "emitir el certificado"));
    } else {
      setNotice(`Certificado emitido a ${item.person}.`);
      await load();
    }
    setBusyId(null);
  }

  async function revoke(certificate: Certificate) {
    if (reason.trim().length < 5) {
      setMessage("Escribe el motivo de la revocación (mínimo 5 caracteres).");
      return;
    }
    setBusyId(certificate.id);
    setMessage("");
    setNotice("");
    const { error } = await (supabase as unknown as Loose).rpc("revoke_certificate", {
      p_certificate_id: certificate.id,
      p_reason: reason.trim(),
    });
    if (error) {
      setMessage(error.message ?? friendlyError(error, "revocar el certificado"));
    } else {
      setNotice("Certificado revocado.");
      setRevoking(null);
      setReason("");
      await load();
    }
    setBusyId(null);
  }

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
        message="Los certificados los gestionan administración nacional y coordinación de distrito."
        actionLabel="Volver al panel"
        onAction={() => router.push("/dashboard")}
      />
    );

  return (
    <main id="contenido" className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-5 py-6 md:px-8">
        <h1 className="text-2xl font-semibold">Certificados</h1>
        <p className="mt-1 text-sm text-muted-fg">
          Emitidos por {CERTIFICATE_ISSUER}. Un certificado se emite cuando el curso está completado
          y no se borra: si hay un error, se revoca indicando el motivo. El diseño y las firmas son
          provisionales.
        </p>

        {message ? (
          <p role="alert" className="mt-4 text-sm text-red-700 dark:text-red-300">
            {message}
          </p>
        ) : null}
        {notice ? (
          <p role="status" className="mt-4 text-sm text-emerald-700 dark:text-emerald-300">
            {notice}
          </p>
        ) : null}

        {loading ? (
          <p className="mt-6 text-sm text-muted-fg">Cargando...</p>
        ) : (
          <>
            <button
              type="button"
              onClick={downloadCsv}
              disabled={pending.length + certificates.length === 0}
              className="mt-6 min-h-11 rounded-xl border border-line px-4 text-sm font-semibold disabled:opacity-60"
            >
              Descargar lista (CSV)
            </button>

            <h2 className="mt-8 text-lg font-semibold">Por emitir</h2>
            {pending.length === 0 ? (
              <p className="mt-3 rounded-2xl border border-line bg-surface p-5 text-sm text-muted-fg">
                No hay cursos completados pendientes de certificado.
              </p>
            ) : (
              <ul className="mt-3 space-y-3">
                {pending.map((item) => (
                  <li
                    key={item.enrollmentId}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4 text-sm"
                  >
                    <span>
                      <strong>{item.person}</strong> · {item.course}
                      {item.completedAt ? (
                        <span className="block text-xs text-muted-fg">
                          Completado el {formatDate(item.completedAt)}
                        </span>
                      ) : null}
                    </span>
                    <button
                      type="button"
                      onClick={() => void issue(item)}
                      disabled={busyId === item.enrollmentId}
                      className="min-h-11 rounded-xl bg-decom-blue px-4 text-xs font-semibold text-white disabled:opacity-60"
                    >
                      {busyId === item.enrollmentId ? "Emitiendo..." : "Emitir certificado"}
                      <span className="sr-only"> a {item.person}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <h2 className="mt-8 text-lg font-semibold">Emitidos</h2>
            {certificates.length === 0 ? (
              <p className="mt-3 rounded-2xl border border-line bg-surface p-5 text-sm text-muted-fg">
                Aún no se ha emitido ningún certificado.
              </p>
            ) : (
              <ul className="mt-3 space-y-3">
                {certificates.map((c) => (
                  <li key={c.id} className="rounded-2xl border border-line bg-surface p-4 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span>
                        <strong>{c.holder_name}</strong> · {c.course_title}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          c.status === "issued"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {c.status === "issued" ? "Vigente" : "Revocado"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-fg">
                      Código <span className="font-mono">{c.code}</span>
                      {completedAtByEnrollment.get(c.enrollment_id)
                        ? ` · completado el ${formatDate(completedAtByEnrollment.get(c.enrollment_id)!)}`
                        : ""}{" "}
                      · emitido el {formatDate(c.issued_at)}
                      {c.revoke_reason ? ` · motivo: ${c.revoke_reason}` : ""}
                    </p>
                    {c.status === "issued" ? (
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <a
                          href={`/api/certificados/${c.code}/pdf`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-decom-blue-text underline"
                        >
                          Ver PDF<span className="sr-only"> de {c.holder_name}</span>
                        </a>
                        <a
                          href={`/verificar/${c.code}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-decom-blue-text underline"
                        >
                          Verificación pública<span className="sr-only"> de {c.holder_name}</span>
                        </a>
                        {revoking === c.id ? (
                          <span className="flex flex-wrap items-center gap-2">
                            <label className="sr-only" htmlFor={`motivo-${c.id}`}>
                              Motivo de la revocación
                            </label>
                            <input
                              id={`motivo-${c.id}`}
                              value={reason}
                              onChange={(event) => setReason(event.target.value)}
                              placeholder="Motivo de la revocación"
                              className="min-h-11 rounded-xl border border-line bg-background px-3 text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => void revoke(c)}
                              disabled={busyId === c.id}
                              className="min-h-11 rounded-xl bg-red-700 px-4 text-xs font-semibold text-white disabled:opacity-60"
                            >
                              Confirmar revocación
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setRevoking(null);
                                setReason("");
                              }}
                              className="min-h-11 rounded-xl border border-line px-4 text-xs font-semibold"
                            >
                              Cancelar
                            </button>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setRevoking(c.id);
                              setReason("");
                              setMessage("");
                            }}
                            className="min-h-11 rounded-xl border border-red-300 px-4 text-xs font-semibold text-red-700"
                          >
                            Revocar<span className="sr-only"> certificado de {c.holder_name}</span>
                          </button>
                        )}
                      </div>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </main>
  );
}
