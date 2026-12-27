"use client";

import type { ComponentType } from "react";
import dynamic from "next/dynamic";
import type { FigureName } from "@/lib/lessons/figures.mjs";

// Registro de figuras. Cada tema se descarga solo cuando aparece una de sus tarjetas.
const loading = () => (
  <p className="py-24 text-center text-sm text-muted-fg">Cargando la imagen...</p>
);

const REGISTRY: Record<FigureName, ComponentType> = {
  "escritura-proceso": dynamic(() => import("./escritura").then((m) => m.Proceso), { loading }),
  "escritura-parrafo": dynamic(() => import("./escritura").then((m) => m.Parrafo), { loading }),
  "escritura-antes-despues": dynamic(() => import("./escritura").then((m) => m.AntesDespues), {
    loading,
  }),
  "foto-apertura": dynamic(() => import("./fotografia").then((m) => m.Apertura), { loading }),
  "foto-velocidad": dynamic(() => import("./fotografia").then((m) => m.Velocidad), { loading }),
  "foto-iso": dynamic(() => import("./fotografia").then((m) => m.Iso), { loading }),
  "foto-color-luz": dynamic(() => import("./fotografia").then((m) => m.ColorLuz), { loading }),
  "medios-tres-caminos": dynamic(() => import("./medios").then((m) => m.TresCaminos), { loading }),
  "medios-ruta-audio": dynamic(() => import("./medios").then((m) => m.RutaAudio), { loading }),
  "medios-divisor": dynamic(() => import("./medios").then((m) => m.Divisor), { loading }),
  "proyecto-cronograma": dynamic(() => import("./gestion").then((m) => m.Cronograma), { loading }),
  "proyecto-riesgos": dynamic(() => import("./gestion").then((m) => m.Riesgos), { loading }),
  "proyecto-tablero": dynamic(() => import("./gestion").then((m) => m.Tablero), { loading }),
};

/** Figura de una tarjeta visual, con su descripción para quien usa lector de pantalla. */
export function LessonFigure({ name, alt }: { name: FigureName; alt: string }) {
  const Figure = REGISTRY[name];
  return (
    <div role="img" aria-label={alt}>
      <Figure />
    </div>
  );
}
