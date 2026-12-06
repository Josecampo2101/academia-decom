// Decide cómo se muestra un material dentro de la lección.
import { youtubeEmbedUrl } from "../library/resources.mjs";

/**
 * @param {{ material_type?: string | null; storage_path?: string | null; external_url?: string | null }} item
 * @returns {"youtube" | "video" | "audio" | "image" | "other"}
 *  - youtube: enlace de YouTube que se reproduce dentro de la lección;
 *  - video / audio / image: archivo en almacenamiento privado que se ve o escucha dentro de la lección;
 *  - other: se abre aparte con el botón «Abrir recurso».
 */
export function materialDisplayKind(item) {
  if (item?.external_url && item.material_type === "video" && youtubeEmbedUrl(item.external_url))
    return "youtube";
  if (!item?.storage_path) return "other";
  if (item.material_type === "video") return "video";
  if (item.material_type === "audio") return "audio";
  if (item.material_type === "image" || item.material_type === "infographic") return "image";
  return "other";
}
