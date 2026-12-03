// Cobertura de tutores: cuántos tutores activos tiene cada curso publicado.

/** @returns {Map<string, number>} id de curso → número de asignaciones activas */
export function activeTutorCounts(assignments = []) {
  const counts = new Map();
  for (const a of assignments) {
    if (a.status !== "active") continue;
    counts.set(a.course_id, (counts.get(a.course_id) ?? 0) + 1);
  }
  return counts;
}

/** Cursos publicados sin ningún tutor activo (los que dejarían entregas sin revisor). */
export function coursesWithoutTutor(courses = [], assignments = []) {
  const counts = activeTutorCounts(assignments);
  return courses.filter((c) => c.status === "published" && !counts.get(c.id));
}

/** Etiqueta corta para el selector de cursos. */
export function courseOptionLabel(course, counts) {
  const n = counts.get(course.id) ?? 0;
  if (course.status !== "published") return course.title;
  return n === 0
    ? `${course.title} · sin tutor`
    : `${course.title} · ${n} ${n === 1 ? "tutor" : "tutores"}`;
}
