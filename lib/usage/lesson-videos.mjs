// Videos de las clases: dirección del reproductor y presentación de quién empezó y terminó cada uno (puro, probado con node:test).
import { youtubeEmbedUrl } from "../library/resources.mjs";

/** Dirección para incrustar el video de una clase y poder saber si empezó o terminó; "" si no es de YouTube. */
export function lessonVideoEmbedUrl(value, origin) {
  const base = youtubeEmbedUrl(value);
  if (!base) return "";
  return `${base}&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(origin ?? "")}`;
}

/** Lista de videos de una persona, a prueba de datos incompletos. */
export function personVideos(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item) => item && typeof item.id === "string" && item.started_at)
    .map((item) => ({
      id: item.id,
      course: String(item.course ?? ""),
      lesson: String(item.lesson ?? ""),
      startedAt: item.started_at,
      finishedAt: item.finished_at ?? null,
    }));
}

/** "2 de 119" */
export function videoCount(done, available) {
  return `${Number(done) || 0} de ${Number(available) || 0}`;
}
