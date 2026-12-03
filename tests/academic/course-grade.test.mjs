import test from "node:test";
import assert from "node:assert/strict";
import {
  formatGrade,
  gradeMessage,
  gradeState,
  gradedCount,
  parseCourseGrade,
} from "../../lib/academic/course-grade.mjs";

const respuesta = (final, items) => ({
  enrollment_id: "e1",
  min_grade: 3,
  final_grade: final,
  items,
});

test("una respuesta inválida no se interpreta", () => {
  assert.equal(parseCourseGrade(null), null);
  assert.equal(parseCourseGrade("x"), null);
  assert.equal(parseCourseGrade([]), null);
});

test("sin nota final el estado es pendiente y cuenta lo calificado", () => {
  const g = parseCourseGrade(
    respuesta(null, [
      { kind: "exam", title: "Examen", weight: 20, grade: 4.5 },
      { kind: "activity", title: "Actividad 1", weight: 7.5, grade: null },
    ]),
  );
  assert.equal(gradeState(g), "pending");
  assert.deepEqual(gradedCount(g), { graded: 1, total: 2 });
  assert.match(gradeMessage(g), /Faltan por calificar 1 de 2/);
});

test("la nota mínima 3.0 aprueba y 2.9 no", () => {
  assert.equal(gradeState(parseCourseGrade(respuesta(3, []))), "passing");
  assert.equal(gradeState(parseCourseGrade(respuesta(2.9, []))), "failing");
  assert.match(gradeMessage(parseCourseGrade(respuesta(2.6, [])), "tutor"), /no alcanza/);
  assert.match(gradeMessage(parseCourseGrade(respuesta(4.2, [])), "student"), /superas/);
});

test("la nota se muestra con un decimal y un guion si falta", () => {
  assert.equal(formatGrade(4.25), "4.3");
  assert.equal(formatGrade(5), "5.0");
  assert.equal(formatGrade(null), "—");
});

test("los números llegan como texto desde la base y se convierten", () => {
  const g = parseCourseGrade(
    respuesta("4.00", [{ kind: "exam", title: "E", weight: "20.00", grade: "4.50" }]),
  );
  assert.equal(g.finalGrade, 4);
  assert.equal(g.items[0].weight, 20);
  assert.equal(g.items[0].grade, 4.5);
});
