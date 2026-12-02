import test from "node:test";
import assert from "node:assert/strict";
import {
  buildCongregationReport,
  weekStart,
  weeklyActivity,
  congregationReportCsv,
} from "../../lib/academic/reports.mjs";

const congs = [
  { id: "c2", name: "Bosque" },
  { id: "c1", name: "Álamos" },
];
const mem = [
  { user_id: "a", congregation_id: "c1", member_status: "active" },
  { user_id: "b", congregation_id: "c1", member_status: "active" },
  { user_id: "c", congregation_id: "c2", member_status: "active" },
  { user_id: "d", congregation_id: "c2", member_status: "inactive" },
  { user_id: "e", congregation_id: "c1", member_status: "pending" },
];
const enr = [
  { user_id: "a", status: "active" },
  { user_id: "a", status: "completed" },
  { user_id: "b", status: "withdrawn" },
  { user_id: "c", status: "completed" },
  { user_id: "d", status: "active" }, // sin membresía activa
];
const subs = [
  { user_id: "a", status: "submitted" },
  { user_id: "a", status: "graded" },
  { user_id: "c", status: "changes_requested" },
  { user_id: "x", status: "submitted" },
];

test("cuenta por congregación, ordena por nombre y separa lo no ubicable", () => {
  const r = buildCongregationReport(congs, mem, enr, subs);
  assert.deepEqual(
    r.rows.map((x) => x.name),
    ["Álamos", "Bosque"],
  );
  const [al, bo] = r.rows;
  assert.equal(al.members, 2);
  assert.equal(al.enrolledPeople, 1); // b se retiró
  assert.equal(al.activeEnrollments, 1);
  assert.equal(al.completedEnrollments, 1);
  assert.equal(al.completionRate, 50);
  assert.equal(al.submitted, 1);
  assert.equal(al.graded, 1);
  assert.equal(bo.members, 1);
  assert.equal(bo.changesRequested, 1);
  assert.equal(bo.completionRate, 100);
  assert.deepEqual(r.unassigned, { enrollments: 1, submissions: 1 });
  assert.equal(r.totals.members, 3);
  assert.equal(r.totals.completionRate, 67);
});

test("sin datos: ceros y porcentaje vacío, no 0 ni NaN", () => {
  const r = buildCongregationReport([{ id: "c", name: "Z" }], [], [], []);
  assert.equal(r.rows[0].completionRate, null);
  assert.equal(r.totals.completionRate, null);
  assert.deepEqual(buildCongregationReport(undefined, undefined, undefined, undefined).rows, []);
});

test("weekStart devuelve el lunes", () => {
  assert.equal(weekStart("2026-12-02T15:00:00Z"), "2026-11-30"); // miércoles
  assert.equal(weekStart("2026-11-29T23:00:00Z"), "2026-11-23"); // domingo
  assert.equal(weekStart("nada"), null);
});

test("actividad semanal: personas distintas, semanas vacías incluidas, más reciente primero", () => {
  const out = weeklyActivity(
    [
      { user_id: "a", at: "2026-12-01T10:00:00Z" },
      { user_id: "a", at: "2026-12-02T10:00:00Z" },
      { user_id: "b", at: "2026-12-02T11:00:00Z" },
      { user_id: "a", at: "2026-11-17T10:00:00Z" },
    ],
    "2026-12-02T12:00:00Z",
    4,
  );
  assert.deepEqual(out, [
    { week: "2026-11-30", people: 2 },
    { week: "2026-11-23", people: 0 },
    { week: "2026-11-16", people: 1 },
    { week: "2026-11-09", people: 0 },
  ]);
});

test("CSV escapa comillas y deja vacío el porcentaje sin datos", () => {
  const r = buildCongregationReport([{ id: "c", name: 'Ig. "Central"' }], [], [], []);
  const csv = congregationReportCsv(r);
  assert.match(csv.split("\r\n")[1], /^"Ig\. ""Central""","0"/);
  assert.match(csv.split("\r\n")[1], /,"",/);
});
