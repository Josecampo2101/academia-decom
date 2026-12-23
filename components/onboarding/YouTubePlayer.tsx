"use client";

import { useEffect, useRef } from "react";
import { YT_ENDED, loadYouTubeApi, type YTPlayer } from "@/lib/youtube/iframe-api";

// Reproductor de YouTube con la API oficial para saber cuándo el video llega al final.
// Usa el dominio sin cookies (youtube-nocookie). Si la API no carga (red bloqueada, sin conexión),
// avisa con onUnavailable para que la persona no quede atrapada sin poder continuar.

type Props = {
  videoId: string;
  title: string;
  onEnded: () => void;
  onUnavailable: () => void;
};

export function YouTubePlayer({ videoId, title, onEnded, onUnavailable }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  // Los avisos se leen desde refs para no recrear el reproductor cuando cambia la función.
  const endedRef = useRef(onEnded);
  const unavailableRef = useRef(onUnavailable);
  useEffect(() => {
    endedRef.current = onEnded;
    unavailableRef.current = onUnavailable;
  });

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;
    let player: YTPlayer | null = null;
    // La API reemplaza este elemento por el iframe; se crea aparte para poder limpiarlo al terminar.
    const target = document.createElement("div");
    host.replaceChildren(target);

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled) return;
        player = new YT.Player(target, {
          videoId,
          host: "https://www.youtube-nocookie.com",
          width: "100%",
          height: "100%",
          playerVars: { rel: 0, modestbranding: 1, playsinline: 1 },
          events: {
            onReady: () => {
              const frame = player?.getIframe?.();
              if (frame) frame.title = title;
            },
            onStateChange: (event) => {
              if (event.data === YT_ENDED) endedRef.current();
            },
            onError: () => unavailableRef.current(),
          },
        });
      })
      .catch((error) => {
        console.error("No se pudo preparar el reproductor de YouTube:", error);
        if (!cancelled) unavailableRef.current();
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
  }, [videoId, title]);

  return <div ref={hostRef} className="h-full w-full [&_iframe]:h-full [&_iframe]:w-full" />;
}
