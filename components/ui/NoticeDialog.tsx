"use client";

import { useEffect, useRef } from "react";

export type NoticeContent = { title: string; text: string };

/**
 * Ventana emergente accesible (dialog nativo) para explicar por qué algo no avanzó.
 * Se abre cuando `notice` trae contenido y avisa con onClose al cerrarse.
 */
export default function NoticeDialog({
  notice,
  onClose,
}: {
  notice: NoticeContent | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (notice && !dialog.open) dialog.showModal();
    if (!notice && dialog.open) dialog.close();
  }, [notice]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="aviso-titulo"
      aria-describedby="aviso-texto"
      className="m-auto w-[min(92vw,26rem)] rounded-2xl border border-line bg-surface p-6 text-foreground shadow-xl backdrop:bg-black/50"
    >
      <h2 id="aviso-titulo" className="text-lg font-bold">
        {notice?.title}
      </h2>
      <p id="aviso-texto" className="mt-3 text-sm leading-6">
        {notice?.text}
      </p>
      <button
        type="button"
        onClick={onClose}
        autoFocus
        className="mt-5 w-full rounded-xl bg-decom-blue px-5 py-3 text-sm font-bold text-white hover:bg-decom-blue-hover"
      >
        Entendido
      </button>
    </dialog>
  );
}
