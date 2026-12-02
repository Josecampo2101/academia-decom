import test from "node:test";
import assert from "node:assert/strict";
import {
  allowedDestinations,
  confirmTransferText,
  isCrossDistrict,
  transferSuccessMessage,
} from "../../lib/academic/transfer-rules.mjs";

const D = [
  { id: "g1", name: "Central", district_id: "d1", district_name: "D34" },
  { id: "g2", name: "Norte", district_id: "d1", district_name: "D34" },
  { id: "g3", name: "Lejana", district_id: "d2", district_name: "D35" },
];
const sel = {
  full_name: "Ana Gómez",
  congregation_id: "g1",
  congregation_name: "Central",
  district_id: "d1",
  district_name: "D34",
  active_area_assignments: 0,
};

test("coordinador: solo su distrito y nunca la congregación actual", () => {
  assert.deepEqual(
    allowedDestinations(D, sel, false).map((d) => d.id),
    ["g2"],
  );
});
test("administración nacional: todas menos la actual", () => {
  assert.deepEqual(
    allowedDestinations(D, sel, true).map((d) => d.id),
    ["g2", "g3"],
  );
});
test("sin selección", () => {
  assert.deepEqual(allowedDestinations(D, null, false), []);
  assert.equal(allowedDestinations(D, null, true).length, 3);
});
test("detecta cambio de distrito", () => {
  assert.equal(isCrossDistrict(sel, D[1]), false);
  assert.equal(isCrossDistrict(sel, D[2]), true);
  assert.equal(isCrossDistrict(null, D[2]), false);
});
test("confirmación: dice qué se conserva; avisa de áreas y de cambio de distrito solo si aplica", () => {
  const simple = confirmTransferText(sel, D[1]);
  assert.match(simple, /Se conserva su cuenta, sus matrículas, entregas y calificaciones/);
  assert.doesNotMatch(simple, /pendientes de revisión|cambia de distrito/);
  const full = confirmTransferText({ ...sel, active_area_assignments: 2 }, D[2]);
  assert.match(full, /2 responsabilidades en áreas/);
  assert.match(full, /cambia de distrito/);
  assert.match(
    confirmTransferText({ ...sel, active_area_assignments: 1 }, D[1]),
    /1 responsabilidad en áreas/,
  );
  assert.match(confirmTransferText({ ...sel, full_name: null }, D[1]), /este creyente/);
});
test("mensaje de éxito sin códigos internos", () => {
  const m = transferSuccessMessage(sel, D[1]);
  assert.equal(m, "Ana Gómez fue trasladado de Central a Norte. Quedó registrado en el historial.");
  assert.match(
    transferSuccessMessage({ ...sel, active_area_assignments: 1 }, D[1]),
    /pestaña de revisiones/,
  );
});
