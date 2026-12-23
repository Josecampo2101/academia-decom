// Carga única de la API oficial de YouTube, compartida por la inducción y los videos de las clases.

export type YTPlayer = {
  destroy: () => void;
  getIframe?: () => HTMLIFrameElement;
};
export type YTNamespace = {
  Player: new (
    element: HTMLElement,
    options: {
      /** Sin videoId, la API se conecta al iframe que ya existe. */
      videoId?: string;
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

export const YT_ENDED = 0;
export const YT_PLAYING = 1;
const API_TIMEOUT_MS = 10_000;

let apiPromise: Promise<YTNamespace> | null = null;

/** Carga la API de YouTube una sola vez para toda la aplicación. */
export function loadYouTubeApi(): Promise<YTNamespace> {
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
