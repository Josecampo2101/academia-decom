import test from "node:test";
import assert from "node:assert/strict";
import {
  chunk,
  describeBulkPlan,
  planBulkEnrollment,
} from "../../lib/academic/bulk-enrollment.mjs";

const enrollments = [
  { course_id: "c1", user_id: "activo", status: "active" },
  { course_id: "c1", user_id: "retirado", status: "withdrawn" },
  { course_id: "c1", user_id: "completo", status: "completed" },
  { course_id: "c2", user_id: "otro-curso", status: "active" }, // otro curso: no cuenta
];

test("clasifica por estado actual en ese curso", () => {
  const plan = planBulkEnrollment({
    memberIds: ["nuevo", "activo", "retirado", "completo", "otro-curso"],
    courseId: "c1",
    enrollments,
  });
  assert.deepEqual(plan.toCreate, ["nuevo", "otro-curso"]);
  assert.deepEqual(plan.toReactivate, ["retirado"]);
  assert.deepEqual(plan.alreadyActive, ["activo"]);
  assert.deepEqual(plan.completed, ["completo"]);
});
test("no repite ni modifica matrículas completadas", () => {
  const plan = planBulkEnrollment({
    memberIds: ["completo", "completo", "nuevo", "nuevo"],
    courseId: "c1",
    enrollments,
  });
  assert.deepEqual(plan.completed, ["completo"]);
  assert.deepEqual(plan.toCreate, ["nuevo"]);
});
test("sin selección o sin matrículas previas", () => {
  assert.deepEqual(planBulkEnrollment({ courseId: "c1" }), {
    toCreate: [],
    toReactivate: [],
    alreadyActive: [],
    completed: [],
  });
  assert.deepEqual(planBulkEnrollment({ memberIds: ["a", "b"], courseId: "c1" }).toCreate, [
    "a",
    "b",
  ]);
});
test("chunk reparte en tramos", () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  assert.deepEqual(chunk([], 3), []);
  assert.equal(
    chunk(
      Array.from({ length: 250 }, (_, i) => i),
      100,
    ).length,
    3,
  );
  assert.deepEqual(chunk([1, 2], 0), [[1], [2]]); // tamaño inválido se corrige a 1
});
test("resumen en español", () => {
  const plan = {
    toCreate: ["a", "b"],
    toReactivate: ["c"],
    alreadyActive: ["d"],
    completed: ["e", "f"],
  };
  assert.equal(
    describeBulkPlan(plan),
    "Se matricularán 2 estudiantes nuevos · se reactivarán 1 matrícula retirada · 1 ya estaba activo · 2 ya completaron el curso (no se modifican).",
  );
  assert.match(
    describeBulkPlan(plan, { done: true }),
    /^Matriculados 2 estudiantes nuevos · reactivadas 1/,
  );
  assert.equal(
    describeBulkPlan({ toCreate: [], toReactivate: [], alreadyActive: [], completed: [] }),
    "No hay estudiantes seleccionados.",
  );
  assert.match(
    describeBulkPlan({ toCreate: ["a"], toReactivate: [], alreadyActive: [], completed: [] }),
    /1 estudiante nuevo\./,
  );
});
