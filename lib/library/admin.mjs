// Lógica pura de la administración de la biblioteca (sin React ni Supabase).
// Refleja las reglas reales de la base: academic_library_resources + guardián de publicación.
import { RESOURCE_TYPES, normalizeText, safeExternalUrl } from "./resources.mjs";

export const STATUS_LABELS = { draft: "Borrador", published: "Publicado", archived: "Archivado" };
export const MAX_FILE_BYTES = 52428800; // 50 MB, igual que el bucket
export const ALLOWED_MIME = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "image/jpeg",
  "image/png",
  "image/webp",
  "audio/mpeg",
  "audio/mp4",
  "audio/wav",
  "video/mp4",
  "video/webm",
  "text/plain",
  "text/markdown",
];

/** "Diseño y comunicación" → "diseno-y-comunicacion" (patrón exigido por la base). */
export function slugify(name) {
  return normalizeText(name)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Nombre de archivo seguro para la ruta de almacenamiento. */
export function sanitizeFileName(name) {
  const base =
    String(name ?? "")
      .split(/[\\/]/)
      .pop() ?? "";
  const dot = base.lastIndexOf(".");
  const ext = dot > 0 ? base.slice(dot + 1) : "";
  const stem = dot > 0 ? base.slice(0, dot) : base;
  const clean = (s) =>
    normalizeText(s)
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  const safeStem = clean(stem).slice(0, 60) || "archivo";
  const safeExt = clean(ext).slice(0, 8);
  return safeExt ? `${safeStem}.${safeExt}` : safeStem;
}

/** Ruta exigida por la base: <distrito>/<recurso>/<archivo>. */
export function buildStoragePath(districtId, resourceId, fileName) {
  return `${districtId}/${resourceId}/${sanitizeFileName(fileName)}`;
}

/** @returns {string|null} mensaje de error en español */
export function validateFile(file) {
  if (!file) return null;
  if (!ALLOWED_MIME.includes(file.type))
    return "Ese tipo de archivo no está permitido. Usa PDF, Word, PowerPoint, imagen (JPG, PNG, WebP), audio (MP3, M4A, WAV), video (MP4, WebM) o texto.";
  if (file.size < 1) return "El archivo está vacío.";
  if (file.size > MAX_FILE_BYTES) return "El archivo no puede superar los 50 MB.";
  return null;
}

/**
 * Valida el formulario. `hasExistingPayload` = el borrador ya tiene archivo o texto guardado.
 * @returns {string|null} primer error, en español
 */
export function validateResourceForm(form, { hasExistingPayload = false } = {}) {
  const title = String(form.title ?? "").trim();
  const description = String(form.description ?? "").trim();
  const label = String(form.versionLabel ?? "").trim();
  if (title.length < 3 || title.length > 180)
    return "El título debe tener entre 3 y 180 caracteres.";
  if (description.length < 12 || description.length > 2000)
    return "La descripción debe tener entre 12 y 2000 caracteres.";
  if (!form.categoryId) return "Elige una categoría.";
  if (!Object.hasOwn(RESOURCE_TYPES, form.type)) return "Elige un tipo de recurso.";
  if (label.length < 1 || label.length > 24)
    return "La versión debe tener entre 1 y 24 caracteres.";
  if (form.type === "link") {
    return safeExternalUrl(form.externalUrl)
      ? null
      : "Escribe una dirección válida que empiece por http:// o https://.";
  }
  const hasFile = Boolean(form.file);
  const hasContent = String(form.content ?? "").trim() !== "";
  if (!hasFile && !hasContent && !hasExistingPayload)
    return "Agrega un archivo o escribe el texto del recurso.";
  return validateFile(form.file);
}

/** Fila para insertar (siempre borrador; la base lo exige). */
export function buildInsertRow({ id, districtId, userId, form, storagePath = null }) {
  const isLink = form.type === "link";
  return {
    id,
    district_id: districtId,
    category_id: form.categoryId,
    course_id: form.courseId || null,
    version_parent_id: form.versionParentId || null,
    title: form.title.trim(),
    description: form.description.trim(),
    resource_type: form.type,
    version_label: form.versionLabel.trim(),
    status: "draft",
    created_by: userId,
    uploaded_by: storagePath ? userId : null,
    external_url: isLink ? safeExternalUrl(form.externalUrl) || null : null,
    content: !isLink && String(form.content ?? "").trim() ? form.content.trim() : null,
    storage_path: isLink ? null : storagePath,
    mime_type: !isLink && form.file ? form.file.type : null,
    size_bytes: !isLink && form.file ? form.file.size : null,
  };
}

/** Una versión nueva cuelga siempre del recurso original (no de otra versión). */
export const rootIdFor = (resource) => resource.version_parent_id ?? resource.id;

/** Siguiente etiqueta de versión: la mayor "N.M" existente + 1 en M; si no hay, "2.0". */
export function nextVersionLabel(labels = []) {
  let best = null;
  for (const l of labels) {
    const m = /^(\d+)\.(\d+)$/.exec(String(l).trim());
    if (!m) continue;
    const v = [Number(m[1]), Number(m[2])];
    if (!best || v[0] > best[0] || (v[0] === best[0] && v[1] > best[1])) best = v;
  }
  return best ? `${best[0]}.${best[1] + 1}` : "2.0";
}

/** Qué acciones corresponden según el estado (published es inmutable). */
export function actionsFor(resource) {
  switch (resource.status) {
    case "draft":
      return ["edit", "publish", "delete"];
    case "published":
      return ["open", "new_version", "archive"];
    default:
      return ["open"];
  }
}

export function filterAdminResources(resources, { query = "", status = "all", type = "all" } = {}) {
  const needle = normalizeText(query);
  return resources.filter((r) => {
    if (status !== "all" && r.status !== status) return false;
    if (type !== "all" && r.resource_type !== type) return false;
    if (!needle) return true;
    return normalizeText(
      `${r.title} ${r.description} ${r.category_name ?? ""} ${r.course_title ?? ""}`,
    ).includes(needle);
  });
}

export function countByStatus(resources) {
  const c = { total: resources.length, draft: 0, published: 0, archived: 0 };
  for (const r of resources) if (r.status in c) c[r.status] += 1;
  return c;
}
