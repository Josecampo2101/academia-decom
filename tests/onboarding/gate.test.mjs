import test from "node:test";
import assert from "node:assert/strict";
import { ONBOARDING_RECHECK_MS, shouldCheckOnboarding } from "../../lib/onboarding/gate.mjs";

const now = 1_000_000_000;

test("se consulta la primera vez", () => {
  assert.equal(shouldCheckOnboarding(null, 0, now, "/dashboard"), true);
});

test("si sigue pendiente, se consulta al entrar a pantallas del panel pero no en las libres", () => {
  assert.equal(shouldCheckOnboarding(true, now, now, "/dashboard/formacion"), true);
  assert.equal(shouldCheckOnboarding(true, now, now, "/dashboard/bienvenida"), false);
  assert.equal(shouldCheckOnboarding(true, now, now, "/dashboard/ayuda"), false);
});

test("sin pendientes, no vuelve a consultar antes de 5 minutos", () => {
  assert.equal(shouldCheckOnboarding(false, now - 60_000, now, "/dashboard/formacion"), false);
});

test("sin pendientes, vuelve a consultar después de 5 minutos (videos nuevos sin recargar)", () => {
  assert.equal(
    shouldCheckOnboarding(false, now - ONBOARDING_RECHECK_MS, now, "/dashboard/formacion"),
    true,
  );
});
