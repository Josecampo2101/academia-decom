import assert from "node:assert/strict";
import test from "node:test";
import {
  hasManagementRole,
  isManagementPath,
  shouldBlockManagementPath,
} from "../../lib/dashboard/route-guard.mjs";

test("las rutas de gestión se reconocen con y sin subrutas, sin confundir prefijos", () => {
  assert.equal(isManagementPath("/dashboard/invitaciones"), true);
  assert.equal(isManagementPath("/dashboard/tutor/calificaciones"), true);
  assert.equal(isManagementPath("/dashboard/administracion/registro"), true);
  assert.equal(isManagementPath("/dashboard/tutoria-falsa"), false);
  assert.equal(isManagementPath("/dashboard/estudiante/actividades"), false);
  assert.equal(isManagementPath("/dashboard"), false);
});

test("quien solo es integrante (o no tiene roles) no entra a gestión", () => {
  assert.equal(shouldBlockManagementPath("/dashboard/matriculas", ["member"]), true);
  assert.equal(shouldBlockManagementPath("/dashboard/matriculas", []), true);
  assert.equal(shouldBlockManagementPath("/dashboard/matriculas", null), true);
});

test("cualquier rol de gestión pasa a la guardia (la pantalla aplica su regla fina)", () => {
  for (const role of [
    "tutor",
    "district_coordinator",
    "area_coordinator",
    "national_admin",
    "academic_editor",
    "local_responsible",
  ]) {
    assert.equal(hasManagementRole(["member", role]), true, role);
    assert.equal(shouldBlockManagementPath("/dashboard/reportes", [role]), false, role);
  }
});

test("las pantallas del estudiante nunca se bloquean", () => {
  assert.equal(shouldBlockManagementPath("/dashboard/estudiante/actividades", ["member"]), false);
  assert.equal(shouldBlockManagementPath("/dashboard/perfil", []), false);
});
