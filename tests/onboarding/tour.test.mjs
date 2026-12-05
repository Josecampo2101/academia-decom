import test from "node:test";
import assert from "node:assert/strict";
import { TOUR_STEPS, selectTourSteps, shouldAutoStartTour } from "../../lib/onboarding/tour.mjs";

test("las claves de los pasos son únicas y todos tienen título y texto", () => {
  const keys = TOUR_STEPS.map((step) => step.key);
  assert.equal(new Set(keys).size, keys.length);
  for (const step of TOUR_STEPS) {
    assert.ok(step.title.trim() && step.text.trim());
  }
});

test("selectTourSteps conserva el orden del recorrido e ignora claves desconocidas", () => {
  const steps = selectTourSteps(["ayuda", "inicio", "otra-cosa", "seguimiento"]);
  assert.deepEqual(
    steps.map((step) => step.key),
    ["inicio", "seguimiento", "ayuda"],
  );
  assert.deepEqual(selectTourSteps(undefined), []);
});

test("shouldAutoStartTour: solo la primera vez, con pasos y fuera de la bienvenida", () => {
  const base = { seen: false, pathname: "/dashboard", stepCount: 3 };
  assert.equal(shouldAutoStartTour(base), true);
  assert.equal(shouldAutoStartTour({ ...base, seen: true }), false);
  assert.equal(shouldAutoStartTour({ ...base, stepCount: 0 }), false);
  assert.equal(shouldAutoStartTour({ ...base, pathname: "/dashboard/bienvenida" }), false);
  assert.equal(shouldAutoStartTour({ ...base, pathname: "/dashboard/bienvenida/" }), false);
  assert.equal(shouldAutoStartTour({ ...base, pathname: "/conexion" }), false);
  assert.equal(shouldAutoStartTour({ ...base, pathname: "/dashboard/estudiante" }), true);
});
