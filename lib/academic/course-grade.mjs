// Lógica pura de la nota final del curso (sin React). La calcula la base de datos
// (`get_course_grade`); aquí solo se interpreta la respuesta para mostrarla.

/** Nota mínima para aprobar el curso, sobre 5.0. */
export const MIN_COURSE_GRADE = 3.0;

/** Interpreta la respuesta de `get_course_grade`. Devuelve null si no tiene la forma esperada. */
export function parseCourseGrade(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const items = Array.isArray(value.items) ? value.items : [];
  const toNumber = (x) => (x === null || x === undefined || x === "" ? null : Number(x));
  const parsed = items.map((item) => ({
    kind: item?.kind === "exam" ? "exam" : "activity",
    title: String(item?.title ?? ""),
    weight: Number(item?.weight) || 0,
    grade: toNumber(item?.grade),
  }));
  return {
    finalGrade: toNumber(value.final_grade),
    minGrade: toNumber(value.min_grade) ?? MIN_COURSE_GRADE,
    items: parsed,
  };
}

/** "4.2", con un decimal y punto, igual que en el plan de evaluación. */
export function formatGrade(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return "—";
  return Number(value).toFixed(1);
}

/** Estado de la nota: "pending" (falta calificar), "passing" o "failing". */
export function gradeState(grade) {
  if (!grade || grade.finalGrade === null) return "pending";
  return grade.finalGrade >= grade.minGrade ? "passing" : "failing";
}

/** Cuántos componentes ya están calificados y cuántos cuentan en total. */
export function gradedCount(grade) {
  const items = grade?.items ?? [];
  return { graded: items.filter((x) => x.grade !== null).length, total: items.length };
}

/** Texto de apoyo según el estado y quién lo lee. */
export function gradeMessage(grade, audience = "student") {
  const state = gradeState(grade);
  const { graded, total } = gradedCount(grade);
  const subject = audience === "tutor" ? "El estudiante" : "Tú";
  if (state === "pending") {
    return total
      ? `Faltan por calificar ${total - graded} de ${total} componentes. La nota final aparece cuando todo esté calificado.`
      : "Este curso aún no tiene componentes con peso en la nota.";
  }
  if (state === "passing") {
    return `${subject} ${audience === "tutor" ? "supera" : "superas"} la nota mínima de ${formatGrade(grade.minGrade)}. El curso se completa al aprobar también el examen final.`;
  }
  return `${subject} ${audience === "tutor" ? "no alcanza" : "no alcanzas"} la nota mínima de ${formatGrade(grade.minGrade)} con las calificaciones actuales.`;
}
