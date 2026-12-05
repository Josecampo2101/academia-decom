"use client";

import { useId, useRef } from "react";
import { CHECKBOX_TEXT, NOTICE_SECTIONS } from "@/lib/consent/notice.mjs";
import { IPUC_POLICY } from "@/lib/consent/politica-ipuc.mjs";

// Botón que abre, en una ventana, el aviso de privacidad completo. Solo se abre si la persona lo decide.
// Es un <dialog> nativo: se cierra con Escape, atrapa el foco y es accesible con lector de pantalla.
export default function ConsentNoticeDialog({
  label = "Leer el aviso de privacidad",
  className = "font-semibold text-decom-blue-text underline underline-offset-2",
}: {
  label?: string;
  className?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button type="button" onClick={() => dialogRef.current?.showModal()} className={className}>
        {label}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto w-[min(42rem,calc(100vw-2rem))] rounded-3xl border border-line bg-surface p-0 text-foreground shadow-2xl backdrop:bg-black/60"
      >
        <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 id={titleId} className="text-xl font-extrabold">
              Aviso de privacidad y autorización de datos personales
            </h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="shrink-0 rounded-xl border border-line px-3 py-2 text-sm font-semibold"
            >
              Cerrar
            </button>
          </div>

          <p className="mt-4 rounded-2xl bg-surface-muted p-4 text-sm leading-6">{CHECKBOX_TEXT}</p>

          {NOTICE_SECTIONS.map((section) => (
            <section key={section.title} className="mt-5">
              <h3 className="text-base font-bold">{section.title}</h3>
              <div className="mt-2 space-y-2 text-sm leading-6">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}

          <details className="mt-6 rounded-2xl border border-line p-4">
            <summary className="cursor-pointer text-sm font-bold">
              Política de tratamiento de datos personales de la IPUC (texto completo)
            </summary>
            <div className="mt-3 space-y-2 text-sm leading-6">
              {IPUC_POLICY.map((item, index) =>
                item.h ? (
                  <h4 key={index} className="pt-2 text-sm font-bold">
                    {item.t}
                  </h4>
                ) : (
                  <p key={index}>{item.t}</p>
                ),
              )}
            </div>
          </details>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="mt-6 min-h-11 rounded-xl bg-decom-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-decom-blue-hover"
          >
            Cerrar
          </button>
        </div>
      </dialog>
    </>
  );
}
