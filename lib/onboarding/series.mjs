// Utilidades puras de la inducción en video (sin dependencias, probadas con node:test).
import { youtubeEmbedUrl } from "../library/resources.mjs";

/** Audiencias que acepta la base de datos (restricción CHECK de onboarding_videos). */
export const AUDIENCES = {
  student: "Estudiantes",
  tutor: "Tutores y editores académicos",
  coordinator: "Coordinadores y administración",
};

export const VIDEO_STATUS_LABELS = { draft: "Borrador", published: "Publicado" };

/**
 * Valida el formulario de un video de la serie. Devuelve el mensaje de error o "" si todo está bien.
 * La dirección debe ser de YouTube (la base de datos lo exige también).
 */
export function validateVideoForm(form) {
  const title = String(form?.title ?? "").trim();
  if (title.length < 3 || title.length > 180)
    return "El título debe tener entre 3 y 180 caracteres.";
  if (String(form?.description ?? "").length > 1000)
    return "La descripción admite hasta 1000 caracteres.";
  if (!Object.hasOwn(AUDIENCES, form?.audience)) return "Elige a quién va dirigido el video.";
  const position = Number(form?.position);
  if (!Number.isInteger(position) || position < 1 || position > 200)
    return "El orden debe ser un número entero entre 1 y 200.";
  if (!youtubeEmbedUrl(form?.youtubeUrl))
    return "Pega un enlace de YouTube válido (https://youtu.be/… o https://www.youtube.com/watch?v=…).";
  if (!["draft", "published"].includes(form?.status))
    return "Elige si el video es borrador o publicado.";
  return "";
}

/** Fila lista para insertar en onboarding_videos. */
export function buildVideoRow(form, { districtId, userId }) {
  return {
    district_id: districtId,
    audience: form.audience,
    position: Number(form.position),
    title: form.title.trim(),
    description: String(form.description ?? "").trim() || null,
    youtube_url: form.youtubeUrl.trim(),
    status: form.status,
    created_by: userId,
  };
}

/** Siguiente número de orden libre dentro de una audiencia. */
export function nextPosition(videos, audience) {
  const used = videos.filter((v) => v.audience === audience).map((v) => v.position);
  return used.length ? Math.min(Math.max(...used) + 1, 200) : 1;
}

/** Videos de la inducción de una persona que aún no ha terminado. */
export function pendingVideos(videos) {
  return (videos ?? []).filter((video) => !video.completed);
}

/** Primer video pendiente (el que se muestra al entrar) o null si ya terminó todo. */
export function currentVideo(videos) {
  return pendingVideos(videos)[0] ?? null;
}

/** Resumen de avance: { done, total, percent, finished }. Sin videos publicados, no hay inducción. */
export function onboardingProgress(videos) {
  const list = videos ?? [];
  const done = list.filter((video) => video.completed).length;
  const total = list.length;
  return {
    done,
    total,
    percent: total ? Math.round((done / total) * 100) : 100,
    finished: done === total,
  };
}

/** Solo se exige la inducción si hay al menos un video publicado sin terminar. */
export function mustWatchOnboarding(videos) {
  return pendingVideos(videos).length > 0;
}
