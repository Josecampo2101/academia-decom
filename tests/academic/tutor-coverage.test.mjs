import test from "node:test";
import assert from "node:assert/strict";
import {
  activeTutorCounts,
  courseOptionLabel,
  coursesWithoutTutor,
} from "../../lib/academic/tutor-coverage.mjs";

const courses = [
  { id: "c1", title: "Fotografía", status: "published" },
  { id: "c2", title: "Redes", status: "published" },
  { id: "c3", title: "Borrador", status: "draft" },
];
const asg = [
  { course_id: "c1", status: "active" },
  { course_id: "c1", status: "active" },
  { course_id: "c1", status: "revoked" },
  { course_id: "c2", status: "revoked" },
];
test("cuenta solo las asignaciones activas", () => {
  const m = activeTutorCounts(asg);
  assert.equal(m.get("c1"), 2);
  assert.equal(m.get("c2"), undefined);
});
test("cursos publicados sin tutor activo (revocadas no cuentan; borradores se ignoran)", () => {
  assert.deepEqual(
    coursesWithoutTutor(courses, asg).map((c) => c.id),
    ["c2"],
  );
  assert.deepEqual(
    coursesWithoutTutor(courses, []).map((c) => c.id),
    ["c1", "c2"],
  );
  assert.deepEqual(coursesWithoutTutor([], asg), []);
});
test("etiquetas del selector", () => {
  const m = activeTutorCounts(asg);
  assert.equal(courseOptionLabel(courses[0], m), "Fotografía · 2 tutores");
  assert.equal(courseOptionLabel(courses[1], m), "Redes · sin tutor");
  assert.equal(courseOptionLabel(courses[2], m), "Borrador");
  assert.equal(courseOptionLabel(courses[0], new Map([["c1", 1]])), "Fotografía · 1 tutor");
});
