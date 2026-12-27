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
  "lenguaje-que-fallo": dynamic(() => import("./lenguaje").then((m) => m.QueFallo), { loading }),
  "lenguaje-seis-elementos": dynamic(() => import("./lenguaje").then((m) => m.SeisElementos), {
    loading,
  }),
  "lenguaje-ruido": dynamic(() => import("./lenguaje").then((m) => m.Ruido), { loading }),
  "lenguaje-tres-modelos": dynamic(() => import("./lenguaje").then((m) => m.TresModelos), {
    loading,
  }),
  "lenguaje-lasswell": dynamic(() => import("./lenguaje").then((m) => m.LasswellAfiche), {
    loading,
  }),
  "lenguaje-no-verbal": dynamic(() => import("./lenguaje").then((m) => m.NoVerbal), { loading }),
  "lenguaje-ficha": dynamic(() => import("./lenguaje").then((m) => m.FichaPublico), { loading }),
  "lenguaje-claro": dynamic(() => import("./lenguaje").then((m) => m.ClaroCoherente), { loading }),
  "lenguaje-dos-publicos": dynamic(() => import("./lenguaje").then((m) => m.DosPublicos), {
    loading,
  }),
  "lenguaje-cuatro-medios": dynamic(() => import("./lenguaje").then((m) => m.CuatroMedios), {
    loading,
  }),
  "lenguaje-elegir-canal": dynamic(() => import("./lenguaje").then((m) => m.ElegirCanal), {
    loading,
  }),
  "lenguaje-combinar": dynamic(() => import("./lenguaje").then((m) => m.CombinarCanales), {
    loading,
  }),
  "escritura-acentuacion": dynamic(() => import("./escritura").then((m) => m.Acentuacion), {
    loading,
  }),
  "escritura-puntuacion": dynamic(() => import("./escritura").then((m) => m.Puntuacion), {
    loading,
  }),
  "escritura-hay-ahi": dynamic(() => import("./escritura").then((m) => m.HayAhiAy), { loading }),
  "escritura-cuatro-textos": dynamic(() => import("./escritura").then((m) => m.CuatroTextos), {
    loading,
  }),
  "escritura-persuasivo": dynamic(() => import("./escritura").then((m) => m.Persuasivo), {
    loading,
  }),
  "escritura-publicacion": dynamic(() => import("./escritura").then((m) => m.Publicacion), {
    loading,
  }),
  "escritura-leer-escuchar": dynamic(() => import("./escritura").then((m) => m.LeerEscuchar), {
    loading,
  }),
  "digital-tres-cambios": dynamic(() => import("./digital").then((m) => m.TresCambios), {
    loading,
  }),
  "digital-huella": dynamic(() => import("./digital").then((m) => m.Huella), { loading }),
  "digital-evaluar-fuente": dynamic(() => import("./digital").then((m) => m.EvaluarFuente), {
    loading,
  }),
  "digital-ram": dynamic(() => import("./digital").then((m) => m.RamAlmacenamiento), { loading }),
  "digital-nube": dynamic(() => import("./digital").then((m) => m.PaqueteNube), { loading }),
  "digital-formatos": dynamic(() => import("./digital").then((m) => m.Formatos), { loading }),
  "digital-comprime": dynamic(() => import("./digital").then((m) => m.Comprime), { loading }),
  "digital-carpetas": dynamic(() => import("./digital").then((m) => m.Carpetas), { loading }),
  "digital-nombre": dynamic(() => import("./digital").then((m) => m.NombreArchivo), { loading }),
  "digital-321": dynamic(() => import("./digital").then((m) => m.Respaldo321), { loading }),
  "digital-una-version": dynamic(() => import("./digital").then((m) => m.UnaVersion), { loading }),
  "digital-ia": dynamic(() => import("./digital").then((m) => m.UsoIA), { loading }),
  "digital-contrasena": dynamic(() => import("./digital").then((m) => m.FraseContrasena), {
    loading,
  }),
  "digital-dos-pasos": dynamic(() => import("./digital").then((m) => m.DosPasos), { loading }),
  "digital-phishing": dynamic(() => import("./digital").then((m) => m.Phishing), { loading }),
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
