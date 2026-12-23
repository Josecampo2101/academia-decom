"use client";

import { useEffect, useRef } from "react";
import { YT_ENDED, YT_PLAYING, loadYouTubeApi, type YTPlayer } from "@/lib/youtube/iframe-api";
import { lessonVideoEmbedUrl } from "@/lib/usage/lesson-videos.mjs";

// Video de YouTube de una clase. El iframe se muestra de inmediato y funciona por sí solo; la API de YouTube
// solo se le conecta para saber si el video empezó y si llegó al final. Si la API no carga, el video se ve igual
// y simplemente no se registra.

type Props = {
  url: string | null;
  title: string;
  onStarted: () => void;
  onFinished: () => void;
};

export function LessonVideo({ url, title, onStarted, onFinished }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  // Los avisos se leen desde refs para no recrear el video (y cortarlo) cuando cambia la función.
  const startedRef = useRef(onStarted);
  const finishedRef = useRef(onFinished);
  useEffect(() => {
    startedRef.current = onStarted;
    finishedRef.current = onFinished;
  });

  useEffect(() => {
    const host = hostRef.current;
    const src = lessonVideoEmbedUrl(url, window.location.origin);
    if (!host || !src) return;
    let cancelled = false;
    let player: YTPlayer | null = null;
    let started = false;
    let finished = false;

    // El iframe se crea aquí, y no en el JSX, porque la API lo elimina al limpiar.
    const frame = document.createElement("iframe");
    frame.title = title;
    frame.className = "h-full w-full";
    frame.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allowFullscreen = true;
    frame.src = src;
    host.replaceChildren(frame);

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled) return;
        player = new YT.Player(frame, {
          events: {
            onStateChange: ({ data }) => {
              if (cancelled) return;
              if (data === YT_PLAYING && !started) {
                started = true;
                startedRef.current();
              }
              if (data === YT_ENDED && !finished) {
                finished = true;
                finishedRef.current();
              }
            },
          },
        });
      })
      .catch(() => {
        // Sin API no hay registro, pero el video ya está en pantalla y se puede ver.
      });

    return () => {
      cancelled = true;
      try {
        player?.destroy();
      } catch {
        // El reproductor ya no existía; no hay nada que limpiar.
      }
      host.replaceChildren();
    };
  }, [url, title]);

  return (
    <div ref={hostRef} className="mt-3 aspect-video w-full overflow-hidden rounded-xl bg-black" />
  );
}
