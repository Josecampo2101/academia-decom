"use client";

// Resumen para la coordinación en el panel principal: lo que está pendiente, con enlace directo.
// Reemplaza la gestión de «Áreas de formación», que no estaba conectada con cursos ni personas.
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, Link2, UserCheck, Users } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { invitationStatus, summaryCards } from "@/lib/dashboard/management-summary.mjs";
import type {
  InvitationRow,
  SummaryCard,
  SummaryData,
} from "@/lib/dashboard/management-summary.mjs";

type Supabase = ReturnType<typeof createClient>;
type Loose = {
  rpc: (fn: string, args: object) => PromiseLike<{ data: unknown; error: unknown }>;
  from: (table: string) => {
    select: (columns: string) => PromiseLike<{ data: unknown; error: unknown }>;
  };
};

const ICONS = { requests: UserCheck, review: ClipboardCheck, students: Users, links: Link2 };

/** Si una consulta falla, ese dato queda en null y los demás se muestran igual. */
async function safe<T>(name: string, read: () => Promise<T>): Promise<T | null> {
  try {
    return await read();
  } catch (error) {
    console.error(`Resumen de gestión: no se pudo leer ${name}.`, error);
    return null;
  }
}

/** Estudiantes distintos con matrícula activa (por páginas: la API entrega máximo 1000 filas). */
async function countStudents(supabase: Supabase): Promise<number> {
  const page = 1000;
  const people = new Set<string>();
  for (let start = 0; ; start += page) {
    const { data, error } = await supabase
      .from("course_enrollments")
      .select("id,user_id")
      .eq("status", "active")
      .order("id")
      .range(start, start + page - 1);
    if (error) throw error;
    for (const row of data ?? []) people.add(row.user_id);
    if ((data ?? []).length < page) return people.size;
  }
}

async function loadSummary(supabase: Supabase): Promise<SummaryData> {
  // Columnas y funciones que aún no están en los tipos generados.
  const loose = supabase as unknown as Loose;
  const [requests, submissions, assessments, students, activeWeek, links] = await Promise.all([
    safe("solicitudes", async () => {
      const { data, error } = await loose.rpc("get_invitation_requests", { p_status: "pending" });
      if (error) throw error;
      return ((data ?? []) as unknown[]).length;
    }),
    safe("entregas", async () => {
      const { count, error } = await supabase
        .from("academic_activity_submissions")
        .select("id", { count: "exact", head: true })
        .eq("status", "submitted");
      if (error) throw error;
      return count ?? 0;
    }),
    safe("evaluaciones", async () => {
      const { count, error } = await supabase
        .from("academic_assessment_attempts")
        .select("id", { count: "exact", head: true })
        .eq("status", "review_pending");
      if (error) throw error;
      return count ?? 0;
    }),
    safe("estudiantes", () => countStudents(supabase)),
    safe("ingresos de la semana", async () => {
      // La primera fila es la semana en curso.
      const { data, error } = await loose.rpc("weekly_access_counts", { p_weeks: 1 });
      if (error) throw error;
      return (data as { people: number }[] | null)?.[0]?.people ?? 0;
    }),
    safe("enlaces", async () => {
      const { data, error } = await loose
        .from("invitations")
        .select("reusable,expires_at,accepted_at,revoked_at");
      if (error) throw error;
      return invitationStatus((data ?? []) as InvitationRow[]);
    }),
  ]);
  return { requests, submissions, assessments, students, activeWeek, links };
}

export function ManagementSummary() {
  const [cards, setCards] = useState<SummaryCard[] | null>(null);

  useEffect(() => {
    let active = true;
    void loadSummary(createClient()).then((data) => {
      if (active) setCards(summaryCards(data));
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section aria-labelledby="gestion-titulo" aria-busy={cards === null} className="mt-6">
      <h2 id="gestion-titulo" className="text-lg font-bold">
        Gestión de la Escuela
      </h2>
      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards === null
          ? [0, 1, 2, 3].map((i) => (
              <div
                key={i}
                aria-hidden="true"
                className="h-36 animate-pulse rounded-2xl border border-line-soft bg-surface"
              />
            ))
          : cards.map((card) => {
              const Icon = ICONS[card.id];
              return (
                <Link
                  key={card.id}
                  href={card.href}
                  className={`group flex min-h-36 flex-col rounded-2xl border border-line-soft p-4 transition hover:bg-surface-muted ${
                    card.attention ? "bg-amber-50" : "bg-surface"
                  }`}
                >
                  <span className="flex items-start justify-between gap-2 text-sm font-semibold text-muted-fg">
                    {card.label}
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </span>
                  <span
                    className={`mt-2 text-3xl font-bold ${card.attention ? "text-amber-700" : ""}`}
                  >
                    {card.value ?? "—"}
                  </span>
                  <span className="mt-auto flex items-end justify-between gap-2 pt-2 text-xs leading-5 text-muted-fg">
                    {card.detail}
                    <ArrowRight
                      className="mb-0.5 h-4 w-4 shrink-0 text-decom-blue-text transition group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
      </div>
    </section>
  );
}
