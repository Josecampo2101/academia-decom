import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Regresión (21 dic 2026): en el celular el menú lateral no se podía deslizar porque el cajón fijo
// llevaba `self-start`, que lo ajusta al alto del contenido en lugar de a la pantalla.
test("el cajón del menú en móvil no lleva self-start (solo en escritorio)", () => {
  const src = readFileSync(
    new URL("../../components/dashboard/DashboardShell.tsx", import.meta.url),
    "utf8",
  );
  const aside = src.match(/className=\{`fixed inset-y-0 left-0[^`]*/)?.[0] ?? "";
  assert.ok(aside, "no se encontró la clase del cajón");
  assert.doesNotMatch(aside, /(^|\s)self-start/);
  assert.match(aside, /lg:self-start/);
});
