import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { BadgeCheck, ShieldAlert, SearchX } from "lucide-react";
import {
  formatCertificateDate,
  normalizeCertificateCode,
  verifyCertificate,
} from "@/lib/certificates/verify";
import { CERTIFICATE_ISSUER } from "@/lib/certificates/issuer";
import BrandLogo from "@/components/ui/BrandLogo";

// Página pública: no se indexa y siempre consulta el estado actual (un certificado puede revocarse).
export const metadata: Metadata = {
  title: "Verificación de certificado",
  robots: { index: false, follow: false },
};

async function CertificateResult({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  const code = normalizeCertificateCode(codigo);
  const result = await verifyCertificate(codigo);

  return (
    <main
      id="contenido"
      className="flex min-h-screen items-center justify-center bg-background px-6 py-12 text-foreground"
    >
      <section className="w-full max-w-md rounded-3xl border border-line bg-surface p-8 text-center shadow-sm">
        <BrandLogo variant="compacto" className="mx-auto mb-4 w-24" />
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-decom-teal-text">
          Escuela de Comunicadores D34 · Distrito 34
        </p>
        {result && result.status === "issued" ? (
          <>
            <span className="mx-auto mt-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-decom-blue-soft text-decom-blue-text">
              <BadgeCheck className="h-7 w-7" aria-hidden="true" />
            </span>
            <h1 className="mt-3 text-2xl font-semibold">Certificado válido</h1>
            <dl className="mt-6 space-y-3 text-left text-sm">
              <div>
                <dt className="text-xs text-muted-fg">Otorgado a</dt>
                <dd className="font-semibold">{result.holder}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-fg">Curso</dt>
                <dd className="font-semibold">{result.course}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-fg">Fecha de emisión</dt>
                <dd className="font-semibold">{formatCertificateDate(result.issuedAt)}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-fg">Emitido por</dt>
                <dd className="font-semibold">{CERTIFICATE_ISSUER}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-fg">Código</dt>
                <dd className="font-mono font-semibold">{code}</dd>
              </div>
            </dl>
          </>
        ) : result ? (
          <>
            <span className="mx-auto mt-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-decom-blue-soft text-decom-blue-text">
              <ShieldAlert className="h-7 w-7" aria-hidden="true" />
            </span>
            <h1 className="mt-3 text-2xl font-semibold">Certificado revocado</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-fg">
              Este certificado fue emitido
              {result.issuedAt ? ` el ${formatCertificateDate(result.issuedAt)}` : ""} y
              {result.revokedAt
                ? ` se revocó el ${formatCertificateDate(result.revokedAt)}`
                : " ya no está vigente"}
              . Ya no es válido.
            </p>
          </>
        ) : (
          <>
            <span className="mx-auto mt-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-decom-blue-soft text-decom-blue-text">
              <SearchX className="h-7 w-7" aria-hidden="true" />
            </span>
            <h1 className="mt-3 text-2xl font-semibold">No encontramos este certificado</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-fg">
              Revisa que el código esté completo o escanea de nuevo el código QR del documento.
            </p>
          </>
        )}
        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-5 py-2.5 text-sm font-semibold text-muted-fg"
        >
          Ir al inicio
        </Link>
      </section>
    </main>
  );
}

// Con cacheComponents, lo que depende de la petición (código en la URL, sesión) va dentro de Suspense.
export default function VerifyCertificatePage({ params }: { params: Promise<{ codigo: string }> }) {
  return (
    <Suspense
      fallback={
        <main
          id="contenido"
          className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-fg"
        >
          Verificando certificado...
        </main>
      }
    >
      <CertificateResult params={params} />
    </Suspense>
  );
}
