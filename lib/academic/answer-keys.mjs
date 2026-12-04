// Presentación de las claves de respuesta de los exámenes para quien revisa el curso.
// Funciones puras (probadas con node:test). Las claves llegan de la función de base de datos
// get_course_assessment_answer_keys; esta capa solo las ordena y las convierte en texto legible.

export const QUESTION_TYPE_LABELS = {
  single_choice: "Selección única",
  true_false: "Verdadero o falso",
  multiple_choice: "Selección múltiple",
  short_answer: "Respuesta corta",
};

/** Etiqueta en español del tipo de pregunta (si es desconocido, se devuelve tal cual). */
export function questionTypeLabel(type) {
  return QUESTION_TYPE_LABELS[type] ?? String(type ?? "Pregunta");
}

/** Convierte un valor de la base (texto, lista o nulo) en una lista de textos sin vacíos. */
function toTextList(value) {
  if (value === null || value === undefined) return [];
  const list = Array.isArray(value) ? value : [value];
  return list.map((item) => String(item).trim()).filter((item) => item.length > 0);
}

/**
 * Respuestas correctas de una pregunta como lista de textos.
 * - selección única, verdadero/falso y múltiple: la clave es una opción (o varias).
 * - respuesta corta: una o varias respuestas aceptadas.
 * Devuelve [] si la pregunta no tiene clave cargada.
 */
export function answerKeyAsList(question) {
  return toTextList(question?.answer_key);
}

/** Opciones de la pregunta como lista de textos (vacía en respuesta corta). */
export function questionOptions(question) {
  return toTextList(question?.options);
}

/** Indica si una opción es una de las respuestas correctas. */
export function isCorrectOption(question, option) {
  const correct = answerKeyAsList(question);
  return correct.includes(String(option).trim());
}

/** Preguntas ordenadas por sort_order, sin modificar el arreglo original. */
export function sortedQuestions(assessment) {
  const questions = Array.isArray(assessment?.questions) ? assessment.questions : [];
  return [...questions].sort((a, b) => (a?.sort_order ?? 0) - (b?.sort_order ?? 0));
}

/** Resumen de una evaluación: cuántas preguntas hay, puntos totales y cuántas no tienen clave. */
export function summarizeAssessment(assessment) {
  const questions = sortedQuestions(assessment);
  const totalPoints = questions.reduce((sum, q) => sum + (Number(q?.points) || 0), 0);
  const withoutKey = questions.filter((q) => answerKeyAsList(q).length === 0).length;
  return { questionCount: questions.length, totalPoints, withoutKey };
}
