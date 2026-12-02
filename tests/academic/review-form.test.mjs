import test from "node:test";
import assert from "node:assert/strict";
import {
  buildRubricScores,
  computeTotals,
  initialReviewForm,
  validateReview,
} from "../../lib/academic/review-form.mjs";

const criteria = [
  { id: "c1", max_points: 40 },
  { id: "c2", max_points: "60" },
];

test("el formulario inicial nunca trae retroalimentación de otra entrega", () => {
  const a = initialReviewForm({
    rubric_scores: [{ criterion_id: "c1", awarded_points: 30 }],
    awarded_points: 30,
  });
  assert.deepEqual(a.scores, { c1: 30 });
  assert.equal(a.feedback, "");
  assert.equal(a.decision, "graded");
  const b = initialReviewForm({ rubric_scores: [], awarded_points: null });
  assert.deepEqual(b.scores, {});
  assert.equal(b.overall, "0");
  assert.deepEqual(initialReviewForm(null).scores, {});
});
test("totales con rúbrica y sin rúbrica", () => {
  assert.deepEqual(computeTotals({ criteria, scores: { c1: 10, c2: 25 } }), {
    total: 35,
    max: 100,
  });
  assert.deepEqual(computeTotals({ criteria: [], overall: "7.5", totalPoints: 10 }), {
    total: 7.5,
    max: 10,
  });
  assert.deepEqual(computeTotals({ criteria, scores: {} }), { total: 0, max: 100 });
});
test("pedir ajustes exige observaciones", () => {
  assert.match(validateReview({ decision: "changes_requested", feedback: "  " }), /observaciones/);
  assert.equal(validateReview({ decision: "changes_requested", feedback: "Corrige X" }), null);
});
test("calificar con rúbrica exige todos los criterios y respeta el máximo", () => {
  assert.match(
    validateReview({ decision: "graded", criteria, scores: { c1: 10 } }),
    /todos los criterios/,
  );
  assert.equal(validateReview({ decision: "graded", criteria, scores: { c1: 40, c2: 60 } }), null);
  assert.match(
    validateReview({ decision: "graded", criteria, scores: { c1: 40, c2: 61 } }),
    /máximo/,
  );
});
test("calificar sin rúbrica valida el puntaje global", () => {
  const base = { decision: "graded", criteria: [], totalPoints: 10 };
  assert.equal(validateReview({ ...base, overall: "10" }), null);
  assert.match(validateReview({ ...base, overall: "11" }), /máximo/);
  assert.match(validateReview({ ...base, overall: "-1" }), /máximo/);
  assert.match(validateReview({ ...base, overall: "abc" }), /válido/);
});
test("puntajes por criterio solo al calificar con rúbrica", () => {
  assert.deepEqual(buildRubricScores({ decision: "graded", criteria, scores: { c1: 5 } }), [
    { criterion_id: "c1", awarded_points: 5 },
    { criterion_id: "c2", awarded_points: 0 },
  ]);
  assert.deepEqual(
    buildRubricScores({ decision: "changes_requested", criteria, scores: { c1: 5 } }),
    [],
  );
  assert.deepEqual(buildRubricScores({ decision: "graded", criteria: [], scores: {} }), []);
});
