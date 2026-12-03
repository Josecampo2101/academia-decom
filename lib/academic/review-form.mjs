// Lógica pura del formulario de calificación del tutor (sin React).
// Se separa para poder probar con certeza que un formulario nunca arrastra datos de otra entrega.

/** Estado inicial del formulario para una entrega: lo ya guardado, o vacío. */
export function initialReviewForm(submission) {
  const rubric = Array.isArray(submission?.rubric_scores) ? submission.rubric_scores : [];
  return {
    scores: Object.fromEntries(rubric.map((x) => [x.criterion_id, Number(x.awarded_points)])),
    overall: String(submission?.awarded_points ?? 0),
    feedback: "",
    decision: "graded",
  };
}

/** Puntaje total y máximo según haya rúbrica o un puntaje global. */
export function computeTotals({ criteria = [], scores = {}, overall = "0", totalPoints = 0 }) {
  if (criteria.length) {
    return {
      total: criteria.reduce((sum, c) => sum + (Number(scores[c.id]) || 0), 0),
      max: criteria.reduce((sum, c) => sum + Number(c.max_points), 0),
    };
  }
  return { total: Number(overall || 0), max: Number(totalPoints) || 0 };
}

/** Devuelve el texto del error en español, o null si el formulario se puede enviar. */
export function validateReview({
  decision,
  criteria = [],
  scores = {},
  overall = "0",
  totalPoints = 0,
  feedback = "",
}) {
  if (decision === "changes_requested") {
    return feedback.trim()
      ? null
      : "Escribe las observaciones necesarias para que el estudiante pueda corregir.";
  }
  if (criteria.length && criteria.some((c) => typeof scores[c.id] !== "number")) {
    return "Asigna un puntaje a todos los criterios de la rúbrica.";
  }
  const { total, max } = computeTotals({ criteria, scores, overall, totalPoints });
  if (!Number.isFinite(total)) return "Escribe un puntaje válido.";
  if (total < 0 || total > max) return "El puntaje total supera el máximo permitido.";
  return null;
}

/** Puntajes por criterio listos para enviar a la base (vacío si no es calificación con rúbrica). */
export function buildRubricScores({ decision, criteria = [], scores = {} }) {
  if (decision !== "graded" || !criteria.length) return [];
  return criteria.map((c) => ({ criterion_id: c.id, awarded_points: scores[c.id] ?? 0 }));
}
