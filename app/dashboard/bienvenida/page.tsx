"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, CirclePlay, LoaderCircle } from "lucide-react";
import { StatusScreen } from "@/components/ui/StatusScreen";
import { YouTubePlayer } from "@/components/onboarding/YouTubePlayer";
import { createClient } from "@/lib/supabase/client";
import { friendlyError } from "@/lib/errors/friendly-error.mjs";
import { youtubeVideoId } from "@/lib/library/resources.mjs";
import { currentVideo, onboardingProgress } from "@/lib/onboarding/series.mjs";

type OnboardingVideo = {
  id: string;
  title: string;
  description: string | null;
  youtube_url: string;
  position: number;
  completed: boolean;
};
type LoadState = "loading" | "ready" | "error";

// Bienvenida: la serie de videos que se ve al entrar por primera vez. Cada video se da por visto cuando
// llega al final y la persona pulsa «Entendido». Si ya terminó la serie, esta pantalla sirve para repasarla.
export default function WelcomePage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [state, setState] = useState<LoadState>("loading");
  const [videos, setVideos] = useState<OnboardingVideo[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // Se guarda el id del video (no un booleano) para que cambiar de video reinicie el estado solo.
  const [endedId, setEndedId] = useState<string | null>(null);
  const [unavailableId, setUnavailableId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  // Verdadero cuando la persona acaba de terminar el último video en esta visita (muestra el cierre, no el repaso).
  const [completedNow, setCompletedNow] = useState(false);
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
        const { data, error: rpcError } = await supabase.rpc("get_my_onboarding");
        if (rpcError) throw rpcError;
        if (!active) return;
        setVideos((data ?? []) as OnboardingVideo[]);
        setState("ready");
      } catch (loadError) {
        console.error("Error cargando la inducción:", loadError);
        if (active) setState("error");
      }
    }
    void Promise.resolve().then(load);
    return () => {
      active = false;
    };
  }, [router, supabase]);

  const progress = onboardingProgress(videos);
  const pending = currentVideo(videos);
  const replaying = progress.total > 0 && progress.finished && !completedNow;
  // Si hay pendientes se muestra el primero; si ya terminó, el que la persona elija para repasar.
  const watching = videos.find((video) => video.id === selectedId) ?? (replaying ? null : pending);
  const mustConfirm = Boolean(watching && !watching.completed);
  const canConfirm = watching ? endedId === watching.id || unavailableId === watching.id : false;

  const handleEnded = useCallback((id: string) => setEndedId(id), []);
  const handleUnavailable = useCallback((id: string) => setUnavailableId(id), []);

  async function handleConfirm() {
    if (!watching) return;
    setSaving(true);
    setError("");
    try {
      const { error: rpcError } = await supabase.rpc("complete_my_onboarding_video", {
        p_video_id: watching.id,
      });
      if (rpcError) throw rpcError;
      setVideos((list) =>
        list.map((video) => (video.id === watching.id ? { ...video, completed: true } : video)),
      );
      if (videos.every((video) => video.id === watching.id || video.completed))
        setCompletedNow(true);
      setSelectedId(null);
    } catch (confirmError) {
      console.error("Error guardando el avance de la inducción:", confirmError);
      setError(friendlyError(confirmError, "No pudimos guardar tu avance. Inténtalo de nuevo."));
    } finally {
      setSaving(false);
    }
  }

  if (state === "loading")
    return (
      <main id="contenido" className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-muted-fg">Preparando tu bienvenida...</p>
      </main>
    );
  if (state === "error")
    return (
      <StatusScreen
        title="No pudimos cargar la bienvenida"
        message="Recarga la página. Si el problema continúa, avisa a tu tutor o coordinación."
        actionLabel="Ir a mi panel"
        onAction={() => router.push("/dashboard")}
      />
    );
  if (progress.total === 0)
    return (
      <StatusScreen
        title="Aún no hay videos de bienvenida"
        message="Cuando la coordinación los publique, podrás verlos aquí."
        actionLabel="Ir a mi panel"
        onAction={() => router.push("/dashboard")}
      />
    );

  const videoId = watching ? youtubeVideoId(watching.youtube_url) : "";

  return (
    <main id="contenido" className="mx-auto max-w-4xl space-y-6 px-5 py-7 pb-12 md:px-8 md:py-9">
      <section>
        <p className="text-xs font-bold tracking-[0.16em] text-decom-teal-text uppercase">
          Bienvenida
        </p>
        <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">
          {replaying ? "Inducción" : "Te damos la bienvenida"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-fg">
          {replaying
            ? "Ya terminaste la inducción. Puedes volver a ver cualquier video cuando quieras."
            : "Antes de empezar, mira estos videos: te explican cómo funciona la plataforma y qué encuentras en cada panel. Al terminar cada uno, pulsa «Entendido» para pasar al siguiente."}
        </p>
      </section>

      {!replaying && (
        <section aria-label="Tu avance">
          <div className="flex items-center justify-between text-xs font-semibold text-muted-fg">
            <span>
              {progress.done} de {progress.total} videos
            </span>
            <span>{progress.percent}%</span>
          </div>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress.percent}
            aria-label="Avance de la inducción"
            className="mt-2 h-2 overflow-hidden rounded-full bg-surface-muted"
          >
            <div
              className="h-full rounded-full bg-decom-blue transition-all"
              style={{ width: `${progress.percent}%` }}
            />
          </div>
        </section>
      )}

      {watching && (
        <section className="rounded-3xl border border-line bg-surface p-5 shadow-sm md:p-6">
          <p className="text-xs font-semibold text-muted-fg">
            Video {watching.position}
            {mustConfirm ? ` · te faltan ${progress.total - progress.done}` : ""}
          </p>
          <h2 className="mt-1 text-lg font-bold">{watching.title}</h2>
          {watching.description && (
            <p className="mt-1 text-sm leading-6 text-muted-fg">{watching.description}</p>
          )}
          <div className="mt-4 aspect-video w-full overflow-hidden rounded-2xl bg-black">
            {videoId ? (
              <YouTubePlayer
                key={watching.id}
                videoId={videoId}
                title={watching.title}
                onEnded={() => handleEnded(watching.id)}
                onUnavailable={() => handleUnavailable(watching.id)}
              />
            ) : (
              <p className="p-6 text-sm text-white">Este video no está disponible por ahora.</p>
            )}
          </div>

          {unavailableId === watching.id && mustConfirm && (
            <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              No pudimos cargar el reproductor. Si el video no se ve, puedes continuar y verlo luego
              desde la ayuda.
            </p>
          )}
          {error && (
            <p
              role="alert"
              className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
            >
              {error}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {mustConfirm ? (
              <>
                <button
                  type="button"
                  onClick={() => void handleConfirm()}
                  disabled={!canConfirm || saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-decom-blue px-5 py-3 text-sm font-bold text-white hover:bg-decom-blue-hover disabled:opacity-50"
                >
                  {saving && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  Entendido
                </button>
                {!canConfirm && (
                  <span className="text-xs text-muted-fg">
                    Se habilita cuando el video llegue al final.
                  </span>
                )}
              </>
            ) : (
              replaying && (
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="rounded-xl border border-line px-5 py-3 text-sm font-semibold text-muted-fg"
                >
                  Ver la lista
                </button>
              )
            )}
          </div>
        </section>
      )}

      {replaying && !watching && (
        <section aria-label="Videos de la inducción">
          <ul className="space-y-3">
            {videos.map((video) => (
              <li
                key={video.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-teal-600"
                    aria-label="Visto"
                    strokeWidth={1.75}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold">
                      {video.position}. {video.title}
                    </p>
                    {video.description && (
                      <p className="mt-0.5 line-clamp-2 text-xs text-muted-fg">
                        {video.description}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(video.id)}
                  className="inline-flex items-center gap-2 rounded-xl bg-decom-blue px-4 py-2.5 text-xs font-semibold text-white hover:bg-decom-blue-hover"
                >
                  <CirclePlay className="h-4 w-4" aria-hidden="true" />
                  Ver video<span className="sr-only"> {video.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {replaying && (
        <div>
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="rounded-xl border border-line px-5 py-3 text-sm font-semibold text-muted-fg"
          >
            ← Volver a mi panel
          </button>
        </div>
      )}

      {!replaying && progress.finished && (
        <section className="rounded-3xl border border-teal-200 bg-teal-50 p-6 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-teal-600" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-bold text-teal-900">¡Terminaste la inducción!</h2>
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="mt-4 rounded-xl bg-decom-blue px-6 py-3 text-sm font-bold text-white hover:bg-decom-blue-hover"
          >
            Ir a mi panel
          </button>
        </section>
      )}
    </main>
  );
}
