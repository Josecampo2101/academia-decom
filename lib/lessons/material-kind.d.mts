export function materialDisplayKind(item: {
  material_type?: string | null;
  storage_path?: string | null;
  external_url?: string | null;
}): "youtube" | "video" | "audio" | "image" | "other";
