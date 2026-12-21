"use client";

// Tarjetas coleccionables (una por clase aprobada) e infografía de cada curso.
// Las imágenes son archivos estáticos en public/recursos/ y se descargan con un enlace normal.
import { useEffect, useState } from "react";
import Link from "next/link";
import { Download, Lock, X } from "lucide-react";
import {
  CARDS,
  COURSES,
  LEVEL_NAMES,
  TOTAL_CARDS,
  cardFileName,
  cardImage,
  cardThumb,
  collectionByLevel,
  courseInfo,
  infographicFileName,
  infographicImage,
} from "@/lib/collectibles/catalog.mjs";
import type { CollectibleCard, CollectibleLevel } from "@/lib/collectibles/catalog.mjs";

const pad = (n: number) => String(n).padStart(3, "0");

/** Color discreto de cada nivel (el mismo de la línea de acento de las tarjetas). */
export const LEVEL_ACCENT: Record<CollectibleLevel, string> = {
  1: "#B8862B",
  2: "#6E8B6A",
  3: "#B5664A",
  4: "#4F6478",
};

function DownloadLink({
  href,
  fileName,
  label,
}: {
  href: string;
  fileName: string;
  label: string;
}) {
  return (
    <a
      href={href}
      download={fileName}
      className="inline-flex items-center gap-2 rounded-xl bg-decom-blue px-4 py-2 text-sm font-semibold text-white"
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}

/** Se muestra al aprobar una clase: la tarjeta ganada, lista para descargar. */
export function CardReward({ card }: { card: CollectibleCard }) {
  return (
    <section
      aria-label="Tarjeta ganada"
      className="mt-5 flex flex-col gap-4 rounded-2xl border border-line bg-surface-muted p-4 sm:flex-row sm:items-center"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={cardThumb(card.num)}
        alt={`Tarjeta N.º ${pad(card.num)}: ${card.phrase}`}
        width={144}
        height={180}
        className="w-36 shrink-0 rounded-lg border border-line-soft shadow-sm"
      />
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wide text-muted-fg">
          Ganaste la tarjeta N.º {pad(card.num)} de {TOTAL_CARDS}
        </p>
        <p className="mt-2 font-serif text-lg leading-snug">«{card.phrase}»</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <DownloadLink
            href={cardImage(card.num)}
            fileName={cardFileName(card.num)}
            label="Descargar tarjeta"
          />
          <Link
            href="/dashboard/estudiante/reconocimientos#coleccion"
            className="text-sm font-semibold text-decom-blue-text underline-offset-4 hover:underline"
          >
            Ver mi colección
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Infografía del curso, para descargar al terminarlo. */
export function CourseInfographic({ courseCode }: { courseCode: string | null | undefined }) {
  const info = courseInfo(courseCode);
  const href = infographicImage(courseCode);
  if (!info || !href) return null;
  return (
    <section
      aria-label="Resumen del curso"
      className="mt-4 rounded-2xl border border-line bg-surface p-4"
    >
      <p className="text-xs font-bold uppercase tracking-wide text-muted-fg">Resumen del curso</p>
      <p className="mt-1 text-sm">
        Descarga la infografía de <strong>{info.title}</strong> para tener lo esencial a mano.
      </p>
      <div className="mt-3">
        <DownloadLink
          href={href}
          fileName={infographicFileName(courseCode)}
          label="Descargar infografía"
        />
      </div>
    </section>
  );
}

/** Álbum de Reconocimientos: las 119 tarjetas, ganadas o bloqueadas. */
export function CollectionAlbum({ collected }: { collected: Set<number> }) {
  const [open, setOpen] = useState<CollectibleCard | null>(null);
  // Escape cierra la vista ampliada.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const levels = collectionByLevel(collected);
  return (
    <section id="coleccion" className="scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">Mi colección de tarjetas</h2>
          <p className="mt-1 text-xs text-muted-fg">
            Cada clase aprobada te da una tarjeta con su idea principal. Descárgalas y compártelas.
          </p>
        </div>
        <p className="text-sm font-bold">
          {collected.size} <span className="font-normal text-muted-fg">de {TOTAL_CARDS}</span>
        </p>
      </div>

      {levels.map(({ level, total, collected: have }) => (
        <div key={level} className="mt-6">
          <h3 className="flex items-center gap-2 text-sm font-bold">
            <span
              aria-hidden="true"
              className="inline-block h-0.5 w-5"
              style={{ background: LEVEL_ACCENT[level] }}
            />
            {LEVEL_NAMES[level]}
            <span className="font-normal text-muted-fg">
              · {have} de {total}
            </span>
          </h3>
          <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-8">
            {CARDS.filter((card) => card.level === level).map((card) =>
              collected.has(card.num) ? (
                <li key={card.num}>
                  <button
                    type="button"
                    onClick={() => setOpen(card)}
                    aria-haspopup="dialog"
                    className="block w-full overflow-hidden rounded-lg border border-line-soft shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cardThumb(card.num)}
                      alt={`Tarjeta N.º ${pad(card.num)}: ${card.phrase}`}
                      loading="lazy"
                      width={432}
                      height={540}
                      className="h-auto w-full"
                    />
                  </button>
                </li>
              ) : (
                <li
                  key={card.num}
                  className="flex aspect-[4/5] flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-line text-muted-fg"
                >
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span className="text-[11px] font-semibold">N.º {pad(card.num)}</span>
                  <span className="sr-only">Tarjeta bloqueada: aprueba la clase para ganarla.</span>
                </li>
              ),
            )}
          </ul>
        </div>
      ))}

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Tarjeta N.º ${pad(open.num)}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setOpen(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-surface p-4 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Cerrar"
                className="rounded-lg p-1 text-muted-fg hover:bg-surface-muted"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cardImage(open.num)}
              alt={`Tarjeta N.º ${pad(open.num)}: ${open.phrase}`}
              width={1080}
              height={1350}
              className="mt-2 h-auto w-full rounded-lg border border-line-soft"
            />
            <div className="mt-4 flex justify-center">
              <DownloadLink
                href={cardImage(open.num)}
                fileName={cardFileName(open.num)}
                label="Descargar tarjeta"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

/** Biblioteca: las infografías de todos los cursos, disponibles desde el inicio. */
export function InfographicsLibrary() {
  return (
    <section
      aria-labelledby="infografias-titulo"
      className="rounded-3xl border border-line bg-surface p-5 shadow-sm md:p-7"
    >
      <h2 id="infografias-titulo" className="text-lg font-bold">
        Infografías de los cursos
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted-fg">
        Lo esencial de cada curso en una sola imagen, para repasar o tener a mano.
      </p>
      {([1, 2, 3, 4] as const).map((level) => (
        <div key={level} className="mt-5">
          <h3 className="flex items-center gap-2 text-sm font-bold">
            <span
              aria-hidden="true"
              className="inline-block h-0.5 w-5"
              style={{ background: LEVEL_ACCENT[level] }}
            />
            {LEVEL_NAMES[level]}
          </h3>
          <ul className="mt-2 divide-y divide-line-soft">
            {COURSES.filter((course) => course.level === level).map((course) => (
              <li key={course.code} className="flex items-center justify-between gap-3 py-2.5">
                <span className="text-sm">
                  {course.title}
                  <span className="ml-2 text-xs text-muted-fg">{course.lessons} clases</span>
                </span>
                <a
                  href={infographicImage(course.code) ?? "#"}
                  download={infographicFileName(course.code)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-xs font-semibold"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Descargar
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
