"use client";

// T64: campana de avisos de logros, avisos pequeños en la esquina y ventana de celebración de insignias.
// Los avisos los crea la base (migración 30). Aquí solo se leen, se muestran y se marcan como vistos/leídos.
// Si la base todavía no tiene la tabla (producción antes de aplicar la migración), la campana no aparece.

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  Award,
  BadgeCheck,
  Bell,
  BookOpen,
  CheckCheck,
  ClipboardCheck,
  GraduationCap,
  Medal,
  MessageSquare,
  PenLine,
  Sparkles,
  Trophy,
  X,
  type LucideIcon,
} from "lucide-react";
import { BadgeEmblem } from "@/components/recognitions/BadgeEmblem";
import { badgeIcon } from "@/components/recognitions/icons";
import { useCourseNames } from "@/components/academic/useCourseNames";
import {
  ACHIEVEMENTS_EVENT,
  BELL_LIMIT,
  MAX_VISIBLE_TOASTS,
  POLL_INTERVAL_MS,
  TOAST_DURATION_MS,
  badgeVisualFor,
  isMilestone,
  markLocally,
  mergeNotifications,
  relativeTime,
  splitPending,
  unreadCount,
  unreadLabel,
  type NotificationKind,
  type StudentNotification,
} from "@/lib/notifications/achievements";

// La tabla es nueva y aún no está en los tipos generados: se usa un cliente "flexible".
type LooseClient = {
  from: (table: string) => {
    select: (columns: string) => {
      order: (
        column: string,
        options: { ascending: boolean },
      ) => {
        limit: (count: number) => PromiseLike<{ data: unknown; error: { code?: string } | null }>;
      };
    };
  };
  rpc: (fn: string, args?: Record<string, unknown>) => PromiseLike<{ error: unknown }>;
};

const COLUMNS = "id,kind,title,body,link,payload,created_at,shown_at,read_at";

const KIND_ICONS: Record<NotificationKind, LucideIcon> = {
  lesson_completed: BookOpen,
  course_lessons_done: ClipboardCheck,
  activity_submitted: PenLine,
  activity_graded: BadgeCheck,
  activity_changes: MessageSquare,
  assessment_passed: Trophy,
  course_completed: GraduationCap,
  level_completed: Award,
  program_completed: Sparkles,
  badge_earned: Medal,
};

type Toast = { key: string; notification: StudentNotification | null; title: string; body: string };

export default function AchievementCenter({
  supabase,
  pathname,
}: {
  supabase: SupabaseClient;
  pathname: string;
}) {
  const router = useRouter();
  const client = supabase as unknown as LooseClient;
  // T66: los avisos de la base traen el código del curso; el estudiante ve el nombre.
  const humanize = useCourseNames();

  const [items, setItems] = useState<StudentNotification[]>([]);
  // null = aún no se sabe; false = la base no tiene avisos (se oculta la campana).
  const [available, setAvailable] = useState<boolean | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [badgeQueue, setBadgeQueue] = useState<StudentNotification[]>([]);

  // Avisos ya puestos en pantalla en esta sesión (evita repetirlos si la base tarda en marcar "visto").
  const displayed = useRef<Set<string>>(new Set());
  const loading = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const bellRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // ----- Marcar en la base (nunca bloquea la interfaz) -----
  const markShown = useCallback(
    (ids: string[]) => {
      if (ids.length === 0) return;
      void Promise.resolve(client.rpc("mark_my_notifications_shown", { p_ids: ids })).catch(
        () => undefined,
      );
    },
    [client],
  );

  const markRead = useCallback(
    (ids: string[] | null) => {
      setItems((current) => markLocally(current, ids, "read_at", new Date().toISOString()));
      void Promise.resolve(
        client.rpc("mark_my_notifications_read", ids ? { p_ids: ids } : {}),
      ).catch(() => undefined);
    },
    [client],
  );

  // ----- Revisar avisos nuevos -----
  const refresh = useCallback(async () => {
    if (loading.current) return;
    loading.current = true;
    try {
      const { data, error } = await client
        .from("student_notifications")
        .select(COLUMNS)
        .order("created_at", { ascending: false })
        .limit(BELL_LIMIT);
      if (error) {
        // 42P01 = la tabla no existe todavía (migración sin aplicar): se oculta la campana sin molestar.
        if (error.code === "42P01" || error.code === "PGRST205") setAvailable(false);
        return;
      }
      const incoming = (data ?? []) as StudentNotification[];
      setAvailable(true);
      setItems((current) => mergeNotifications(current, incoming));

      const fresh = incoming.filter((item) => !displayed.current.has(item.id));
      const { badges, toasts: routine } = splitPending(fresh);
      if (badges.length === 0 && routine.length === 0) return;
      for (const item of [...badges, ...routine]) displayed.current.add(item.id);

      if (badges.length > 0) setBadgeQueue((queue) => [...queue, ...badges]);

      if (routine.length > 0) {
        // Si se juntaron muchos (por ejemplo, al volver después de varios días), se muestran los últimos
        // y un resumen; todos quedan en la campana.
        const visible = routine.slice(-MAX_VISIBLE_TOASTS);
        const hidden = routine.length - visible.length;
        const next: Toast[] = visible.map((item) => ({
          key: item.id,
          notification: item,
          title: item.title,
          body: item.body ?? "",
        }));
        if (hidden > 0) {
          next.unshift({
            key: `resumen-${Date.now()}`,
            notification: null,
            title: `Tienes ${hidden} ${hidden === 1 ? "aviso más" : "avisos más"}`,
            body: "Ábrelos en la campana de arriba.",
          });
        }
        setToasts((current) => [...current, ...next].slice(-(MAX_VISIBLE_TOASTS + 1)));
      }

      const nowIso = new Date().toISOString();
      const shownIds = [...badges, ...routine].map((item) => item.id);
      setItems((current) => markLocally(current, shownIds, "shown_at", nowIso));
      markShown(shownIds);
    } catch {
      // Los avisos son un complemento: un fallo de red nunca debe afectar el estudio.
    } finally {
      loading.current = false;
    }
  }, [client, markShown]);

  // Al entrar, al cambiar de pantalla, al volver a la pestaña, cada cierto tiempo y cuando una pantalla lo pide.
  useEffect(() => {
    void Promise.resolve().then(refresh);
  }, [refresh, pathname]);

  useEffect(() => {
    function onVisible() {
      if (document.visibilityState === "visible") void refresh();
    }
    function onRequest() {
      void refresh();
    }
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") void refresh();
    }, POLL_INTERVAL_MS);
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    window.addEventListener(ACHIEVEMENTS_EVENT, onRequest);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
      window.removeEventListener(ACHIEVEMENTS_EVENT, onRequest);
    };
  }, [refresh]);

  // ----- Avisos pequeños: se cierran solos -----
  useEffect(() => {
    if (toasts.length === 0) return;
    const oldest = toasts[0];
    const timer = window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.key !== oldest.key));
    }, TOAST_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [toasts]);

  function dismissToast(key: string) {
    setToasts((current) => current.filter((toast) => toast.key !== key));
  }

  function openNotification(item: StudentNotification) {
    if (!item.read_at) markRead([item.id]);
    setPanelOpen(false);
    if (item.link) router.push(item.link);
  }

  // ----- Ventana de insignia: una a la vez -----
  const currentBadge = badgeQueue[0] ?? null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (currentBadge && !dialog.open) dialog.showModal();
    if (!currentBadge && dialog.open) dialog.close();
  }, [currentBadge]);

  function closeBadge(goToRecognitions: boolean) {
    if (currentBadge) markRead([currentBadge.id]);
    setBadgeQueue((queue) => queue.slice(1));
    if (goToRecognitions) router.push("/dashboard/estudiante/reconocimientos");
  }

  // ----- Panel de la campana: se cierra con Escape o al hacer clic fuera -----
  useEffect(() => {
    if (!panelOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPanelOpen(false);
        bellRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (panelRef.current?.contains(target) || bellRef.current?.contains(target)) return;
      setPanelOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [panelOpen]);

  if (available !== true) return null;

  const label = unreadLabel(items);
  const unread = unreadCount(items);
  const badgeVisual = currentBadge ? badgeVisualFor(currentBadge) : null;

  return (
    <>
      {/* CAMPANA */}
      <div className="relative">
        <button
          ref={bellRef}
          type="button"
          onClick={() => setPanelOpen((open) => !open)}
          aria-expanded={panelOpen}
          aria-controls="panel-avisos"
          aria-label={unread > 0 ? `Avisos: ${unread} sin leer` : "Avisos"}
          title="Avisos"
          className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-muted text-muted-fg transition hover:text-foreground"
        >
          <Bell className="h-5 w-5" aria-hidden="true" />
          {label ? (
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-decom-blue px-1 text-[11px] font-bold text-white"
            >
              {label}
            </span>
          ) : null}
        </button>

        {panelOpen ? (
          <div
            ref={panelRef}
            id="panel-avisos"
            role="dialog"
            aria-label="Avisos de tus logros"
            className="absolute right-0 z-40 mt-2 w-[min(92vw,24rem)] overflow-hidden rounded-2xl border border-line bg-surface text-foreground shadow-xl"
          >
            <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3">
              <p className="text-sm font-bold">Avisos</p>
              <button
                type="button"
                onClick={() => markRead(null)}
                disabled={unread === 0}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-decom-blue-text hover:bg-decom-blue/10 disabled:opacity-40"
              >
                <CheckCheck className="h-4 w-4" aria-hidden="true" />
                Marcar todo como leído
              </button>
            </div>

            {items.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-muted-fg">
                Aún no tienes avisos. Aquí verás tus logros: lecciones, entregas, notas e insignias.
              </p>
            ) : (
              <ul className="max-h-[min(70vh,28rem)] divide-y divide-line overflow-y-auto">
                {items.map((item) => {
                  const Icon = KIND_ICONS[item.kind] ?? Bell;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => openNotification(item)}
                        className={`flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-surface-muted ${item.read_at ? "" : "bg-decom-blue/5"}`}
                      >
                        <span
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${isMilestone(item.kind) || item.kind === "badge_earned" ? "bg-decom-blue text-white" : "bg-decom-blue/10 text-decom-blue-text"}`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold">
                            {humanize(item.title)}
                          </span>
                          {item.body ? (
                            <span className="mt-0.5 block text-sm text-muted-fg">
                              {humanize(item.body)}
                            </span>
                          ) : null}
                          <span className="mt-1 block text-xs text-muted-fg">
                            {relativeTime(item.created_at)}
                          </span>
                        </span>
                        {item.read_at ? null : (
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-decom-blue">
                            <span className="sr-only">Sin leer</span>
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        ) : null}
      </div>

      {/* AVISOS PEQUEÑOS (esquina inferior derecha) */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-[min(92vw,22rem)] flex-col gap-2"
      >
        {toasts.map((toast) => {
          const item = toast.notification;
          const Icon = item ? (KIND_ICONS[item.kind] ?? Bell) : Bell;
          const milestone = item ? isMilestone(item.kind) : false;
          return (
            <div
              key={toast.key}
              role="status"
              className={`pointer-events-auto flex items-start gap-3 rounded-2xl border p-4 shadow-lg ${milestone ? "border-decom-blue bg-decom-blue text-white" : "border-line bg-surface text-foreground"}`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${milestone ? "bg-white/20" : "bg-decom-blue/10 text-decom-blue-text"}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <button
                type="button"
                onClick={() => {
                  dismissToast(toast.key);
                  if (item) openNotification(item);
                  else setPanelOpen(true);
                }}
                className="min-w-0 flex-1 text-left"
              >
                <span className="block text-sm font-bold">{humanize(toast.title)}</span>
                {toast.body ? (
                  <span
                    className={`mt-0.5 block text-sm ${milestone ? "text-white/90" : "text-muted-fg"}`}
                  >
                    {humanize(toast.body)}
                  </span>
                ) : null}
              </button>
              <button
                type="button"
                onClick={() => dismissToast(toast.key)}
                aria-label="Cerrar aviso"
                className={`shrink-0 rounded-lg p-1 ${milestone ? "hover:bg-white/20" : "text-muted-fg hover:bg-surface-muted"}`}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>

      {/* VENTANA DE CELEBRACIÓN DE INSIGNIA */}
      <dialog
        ref={dialogRef}
        onCancel={(event) => {
          event.preventDefault();
          closeBadge(false);
        }}
        aria-labelledby="insignia-titulo"
        aria-describedby="insignia-texto"
        className="m-auto w-[min(92vw,24rem)] rounded-3xl border border-line bg-surface p-6 text-center text-foreground shadow-xl backdrop:bg-black/50"
      >
        {currentBadge && badgeVisual ? (
          <>
            <div className="flex justify-center">
              <span className="motion-safe:animate-[insignia-entrada_600ms_ease-out]">
                <BadgeEmblem
                  icon={badgeIcon(badgeVisual.icon)}
                  tier={badgeVisual.tier}
                  earned
                  size={104}
                />
              </span>
            </div>
            <p className="mt-4 text-xs font-bold tracking-[.2em] text-decom-blue-text uppercase">
              {currentBadge.title}
            </p>
            <h2 id="insignia-titulo" className="mt-2 text-2xl font-bold">
              {badgeVisual.title}
            </h2>
            <p id="insignia-texto" className="mt-2 text-sm leading-6 text-muted-fg">
              {badgeVisual.description}
            </p>
            {badgeQueue.length > 1 ? (
              <p className="mt-3 text-xs text-muted-fg">
                {badgeQueue.length - 1 === 1
                  ? "Tienes 1 insignia más por ver."
                  : `Tienes ${badgeQueue.length - 1} insignias más por ver.`}
              </p>
            ) : null}
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => closeBadge(true)}
                className="rounded-xl border border-line px-4 py-3 text-sm font-semibold hover:bg-surface-muted"
              >
                Ver mis insignias
              </button>
              <button
                type="button"
                onClick={() => closeBadge(false)}
                autoFocus
                className="rounded-xl bg-decom-blue px-4 py-3 text-sm font-bold text-white hover:bg-decom-blue-hover"
              >
                {badgeQueue.length > 1 ? "Siguiente" : "¡Gracias!"}
              </button>
            </div>
          </>
        ) : null}
      </dialog>
    </>
  );
}
