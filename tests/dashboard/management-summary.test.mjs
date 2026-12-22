import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { invitationStatus, summaryCards } from "../../lib/dashboard/management-summary.mjs";

const NOW = Date.parse("2026-12-21T20:00:00-05:00");
const link = (expires_at, extra = {}) => ({
  reusable: true,
  accepted_at: null,
  revoked_at: null,
  expires_at,
  ...extra,
});
const base = {
  requests: 0,
  submissions: 0,
  assessments: 0,
  students: 6,
  activeWeek: 5,
  links: invitationStatus([link("2027-02-01T12:00:00Z")], NOW),
};
const card = (data, id) => summaryCards({ ...base, ...data }).find((c) => c.id === id);

test("solo cuentan los enlaces generales vigentes", () => {
  const s = invitationStatus(
    [
      link("2026-12-25T10:22:00Z"),
      link("2027-01-04T13:58:00Z"),
      link("2026-12-20T12:00:00Z"),
      link("2027-01-10T12:00:00Z", { revoked_at: "2026-12-21T00:00:00Z" }),
      link("2027-01-20T12:00:00Z", { reusable: false }),
    ],
    NOW,
  );
  assert.equal(s.active, 2);
  assert.equal(s.expiring, 1);
  assert.match(s.lastExpiry, /^2027-01-04/);
});

test("avisa solo si pronto no quedará ningún enlace sirviendo", () => {
  const both = invitationStatus([link("2026-12-25T10:22:00Z"), link("2027-01-04T13:58:00Z")], NOW);
  assert.equal(card({ links: both }, "links").attention, false);
  assert.match(card({ links: both }, "links").detail, /1 vence pronto · otro sirve hasta el 4/);
  const one = invitationStatus([link("2026-12-25T10:22:00Z")], NOW);
  assert.equal(card({ links: one }, "links").attention, true);
  assert.equal(card({ links: invitationStatus([], NOW) }, "links").attention, true);
});

test("entregas: suma actividades y evaluaciones y abre la bandeja correcta", () => {
  const c = card({ submissions: 1, assessments: 2 }, "review");
  assert.equal(c.value, 3);
  assert.equal(c.detail, "1 actividad · 2 evaluaciones");
  assert.equal(c.href, "/dashboard/administracion/entregas-pendientes");
  assert.equal(card({ assessments: 1 }, "review").href, "/dashboard/tutor/evaluaciones");
  assert.equal(card({}, "review").detail, "Todo al día");
});

test("un dato que no se pudo leer no aparece como cero", () => {
  assert.equal(card({ requests: null }, "requests").value, null);
  assert.equal(card({ submissions: null }, "review").value, null);
  assert.equal(card({ students: null }, "students").detail, "No se pudo consultar");
  assert.equal(card({ links: null }, "links").value, null);
  assert.equal(card({ links: null }, "links").attention, false);
});

test("el panel principal ya no gestiona áreas ni muestra la verificación técnica", () => {
  const src = readFileSync(new URL("../../app/dashboard/page.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(src, /Áreas de formación|Verificación de Administración|from\("areas"\)/);
  assert.match(src, /canManageInvitations \? <ManagementSummary/);
});
