"use client";

import { useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { youtubeEmbedUrl } from "@/lib/library/resources.mjs";
import { materialDisplayKind } from "@/lib/lessons/material-kind.mjs";

// Muestra un material dentro de la lección: video y audio con controles, imagen/infografía a todo
// el ancho y videos de YouTube incrustados (sin cookies de seguimiento). Si no se puede mostrar,
// la lección sigue funcionando con el botón «Abrir recurso».

type Item = {
  id: string;
  title: string;
  material_type: string;
  storage_path: string | null;
  external_url: string | null;
};

const BUCKET = "academic-lesson-materials";
const SIGNED_SECONDS = 3600;

export function MaterialMedia({ item, supabase }: { item: Item; supabase: SupabaseClient }) {
  const kind = materialDisplayKind(item);
  const [url, setUrl] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!item.storage_path || !["video", "audio", "image"].includes(kind)) return;
    let active = true;
    supabase.storage
      .from(BUCKET)
      .createSignedUrl(item.storage_path, SIGNED_SECONDS)
      .then(({ data, error }) => {
        if (!active) return;
        if (error || !data?.signedUrl) setFailed(true);
        else setUrl(data.signedUrl);
      });
    return () => {
      active = false;
    };
  }, [item.storage_path, kind, supabase]);

  if (kind === "other" || failed) return null;

  if (kind === "youtube") {
    const src = youtubeEmbedUrl(item.external_url);
    if (!src) return null;
    return (
      <div className="mt-3 aspect-video w-full overflow-hidden rounded-xl bg-black">
        <iframe
          src={src}
          title={item.title}
          className="h-full w-full"
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  if (!url) {
    return (
      <p className="mt-3 text-xs text-muted-fg" role="status">
        Cargando…
      </p>
    );
  }
  if (kind === "video")
    return (
      <video
        controls
        playsInline
        preload="metadata"
        src={url}
        aria-label={item.title}
        onError={() => setFailed(true)}
        className="mt-3 w-full rounded-xl bg-black"
      />
    );
  if (kind === "audio")
    return (
      <audio
        controls
        preload="metadata"
        src={url}
        aria-label={item.title}
        onError={() => setFailed(true)}
        className="mt-3 w-full"
      />
    );
  return (
    // Es una dirección firmada y temporal de Supabase: next/image no puede optimizarla.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={item.title}
      onError={() => setFailed(true)}
      className="mt-3 h-auto w-full rounded-xl border border-line-soft"
    />
  );
}
