// ¿Cumple un curso lo que la base exige para publicarse? (la base sigue siendo quien decide)
// Regla de la base: al menos un módulo publicado con al menos una lección publicada con contenido.

const hasContent = (lesson) => String(lesson?.content?.markdown ?? "").trim() !== "";

export function courseReadiness(course) {
  const modules = course?.modules ?? [];
  const publishedModules = modules.filter((m) => m.status === "published");
  if (!publishedModules.length)
    return { ready: false, reason: "Publica primero al menos un módulo de este curso." };
  const hasLesson = publishedModules.some((m) =>
    (m.lessons ?? []).some((l) => l.status === "published" && hasContent(l)),
  );
  if (!hasLesson)
    return {
      ready: false,
      reason: "Publica primero al menos una lección con contenido en un módulo publicado.",
    };
  return { ready: true, reason: "" };
}
