"use client";

import { useEffect, useRef } from "react";

// Reproductor de YouTube con la API oficial para saber cuándo el video llega al final.
// Usa el dominio sin cookies (youtube-nocookie). Si la API no carga (red bloqueada, sin conexión),
// avisa con onUnavailable para que la persona no quede atrapada sin poder continuar.

type YTPlayer = {
  destroy: () => void;
  getIframe?: () => HTMLIFrameElement;
};
type YTNamespace = {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      host?: string;
      width?: string;
      height?: string;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: () => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayer;
};
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const YT_ENDED = 0;
const API_TIMEOUT_MS = 10_000;

let apiPromise: Promise<YTNamespace> | null = null;

/** Carga la API de YouTube una sola vez para toda la aplicación. */
function loadYouTubeApi(): Promise<YTNamespace> {
  if (typeof window === "undefined") return Promise.reject(new Error("Sin ventana"));
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!apiPromise) {
    apiPromise = new Promise<YTNamespace>((resolve, reject) => {
      const timer = window.setTimeout(
        () => reject(new Error("La API de YouTube tardó demasiado")),
        API_TIMEOUT_MS,
      );
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        window.clearTimeout(timer);
        if (window.YT) resolve(window.YT);
        else reject(new Error("La API de YouTube no quedó disponible"));
      };
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => {
        window.clearTimeout(timer);
        reject(new Error("No se pudo cargar la API de YouTube"));
      };
      document.head.appendChild(script);
    }).catch((error) => {
      apiPromise = null; // permite reintentar en el siguiente video
      throw error;
    });
  }
  return apiPromise;
}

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
