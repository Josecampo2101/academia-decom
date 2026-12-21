"use client";

// T28 (20 dic 2026): contador de racha visible. Muestra la racha ACTUAL de días y de semanas
// (una clase terminada, una entrega o una evaluación cuentan como actividad) y avisa cuando
// la racha está en riesgo de perderse.
import { useEffect, useState } from "react";
import { CalendarCheck, Flame } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { loadStudentActivity } from "@/lib/recognitions/progress";
import type { StreakStatus } from "@/lib/recognitions/engine.mjs";

function plural(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`;
}

/** Texto de ánimo según el estado de la racha. */
export function streakMessage(s: StreakStatus): string {
  if (s.weekAtRisk) {
    return `Haz una clase esta semana para no perder tu racha de ${plural(s.currentWeeks, "semana", "semanas")}.`;
  }
  if (s.dayAtRisk && s.currentDays >= 2) {
    return `Estudia hoy para mantener tu racha de ${plural(s.currentDays, "día", "días")}.`;
  }
  if (s.currentWeeks === 0) return "Termina una clase hoy y empieza tu racha.";
  if (s.activeToday) return "¡Ya sumaste actividad hoy! Sigue así.";
  return "Cada semana con actividad suma a tu racha.";
}

/** Tarjeta de racha a partir de un estado ya calculado. */
export function StreakCard({
  streak,
  compact = false,
}: {
  streak: StreakStatus;
  compact?: boolean;
}) {
  const risk = streak.weekAtRisk || (streak.dayAtRisk && streak.currentDays >= 2);
  return (
    <section
      aria-label="Tu racha"
      className={`rounded-3xl border bg-surface shadow-sm ${compact ? "p-5" : "p-6 md:p-7"} ${
        risk ? "border-amber-300" : "border-line"
      }`}
    >
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <div className="flex items-center gap-3">
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
              streak.currentDays > 0
                ? "bg-orange-100 text-orange-600"
                : "bg-surface-muted text-muted-fg"
            }`}
          >
            <Flame className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <p>
            <span className="block text-2xl font-extrabold">
              {plural(streak.currentDays, "día", "días")}
            </span>
            <span className="text-xs font-semibold text-muted-fg">seguidos</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
              streak.currentWeeks > 0
                ? "bg-decom-blue-soft text-decom-blue-text"
                : "bg-surface-muted text-muted-fg"
            }`}
          >
            <CalendarCheck className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <p>
            <span className="block text-2xl font-extrabold">
              {plural(streak.currentWeeks, "semana", "semanas")}
            </span>
            <span className="text-xs font-semibold text-muted-fg">seguidas</span>
          </p>
        </div>
        <p
          role={risk ? "status" : undefined}
          className={`min-w-[14rem] flex-1 text-sm leading-6 ${risk ? "font-semibold text-amber-800" : "text-muted-fg"}`}
        >
          {streakMessage(streak)}
        </p>
      </div>
    </section>
  );
}

/** Versión que carga sola los datos (para Inicio). Si algo falla, no muestra nada. */
export function StreakWidget() {
  const [streak, setStreak] = useState<StreakStatus | null>(null);
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) return;
        const { streak: s } = await loadStudentActivity(supabase, user.id);
        if (active) setStreak(s);
      } catch (error) {
        console.error("No fue posible cargar la racha:", error);
      }
    })();
    return () => {
      active = false;
    };
  }, []);
  if (!streak) return null;
  return <StreakCard streak={streak} compact />;
}
