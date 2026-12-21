import test from "node:test";
import assert from "node:assert/strict";
import {
  BADGE_CATALOG,
  DEMO_PROGRESS,
  EMPTY_PROGRESS,
  LEVELS,
  buildProgress,
  evaluateBadges,
  levelFor,
  longestStreak,
  longestWeekStreak,
  metricLabel,
  streakStatus,
  summarizeRecognitions,
} from "../../lib/recognitions/engine.mjs";

test("el catálogo es coherente: ids únicos, objetivos positivos y métricas conocidas", () => {
  const ids = BADGE_CATALOG.map((badge) => badge.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const badge of BADGE_CATALOG) {
    assert.ok(badge.target > 0, badge.id);
    assert.ok(badge.points > 0, badge.id);
    assert.ok(badge.metric in EMPTY_PROGRESS, `${badge.id}: métrica desconocida ${badge.metric}`);
    assert.ok(["bronze", "silver", "gold"].includes(badge.tier), badge.id);
  }
});

test("sin actividad no hay insignias, puntos 0 y nivel inicial", () => {
  const summary = summarizeRecognitions(evaluateBadges(EMPTY_PROGRESS));
  assert.equal(summary.earnedCount, 0);
  assert.equal(summary.points, 0);
  assert.equal(summary.level.name, "Aprendiz");
  assert.ok(summary.nextBadge, "debe sugerir una próxima insignia");
});

test("una insignia se obtiene exactamente al alcanzar su objetivo", () => {
  const below = evaluateBadges({ ...EMPTY_PROGRESS, lessonsCompleted: 4 }).find(
    (b) => b.id === "steady-learner",
  );
  const exact = evaluateBadges({ ...EMPTY_PROGRESS, lessonsCompleted: 5 }).find(
    (b) => b.id === "steady-learner",
  );
  assert.equal(below.earned, false);
  assert.equal(below.percent, 80);
  assert.equal(below.remaining, 1);
  assert.equal(exact.earned, true);
  assert.equal(exact.percent, 100);
});

test("el progreso mostrado nunca supera el objetivo", () => {
  const badge = evaluateBadges({ ...EMPTY_PROGRESS, lessonsCompleted: 99 }).find(
    (b) => b.id === "first-lesson",
  );
  assert.equal(badge.current, 1);
  assert.equal(badge.percent, 100);
  assert.equal(badge.remaining, 0);
});

test("los puntos suman solo las insignias obtenidas y definen el nivel", () => {
  const summary = summarizeRecognitions(evaluateBadges(DEMO_PROGRESS));
  const manual = evaluateBadges(DEMO_PROGRESS)
    .filter((b) => b.earned)
    .reduce((t, b) => t + b.points, 0);
  assert.equal(summary.points, manual);
  assert.ok(summary.earnedCount > 0 && summary.earnedCount < summary.total);
});

test("levelFor calcula avance hacia el siguiente nivel y el tope", () => {
  assert.equal(levelFor(0).name, "Aprendiz");
  // T28: niveles repartidos a lo largo del programa (150 / 600 / 1400 / 2400).
  assert.equal(levelFor(149).name, "Aprendiz");
  assert.equal(levelFor(150).name, "Practicante");
  const mid = levelFor(375);
  assert.equal(mid.name, "Practicante");
  assert.equal(mid.nextName, "Comunicador");
  assert.equal(mid.pointsToNext, 225);
  assert.equal(mid.percent, 50);
  assert.equal(levelFor(2400).name, "Mentor");
  const top = levelFor(10_000);
  assert.equal(top.name, LEVELS.at(-1).name);
  assert.equal(top.nextName, null);
  assert.equal(top.percent, 100);
});

test("longestStreak cuenta días consecutivos en hora de Colombia", () => {
  assert.equal(longestStreak([]), 0);
  assert.equal(
    longestStreak(["2026-11-10T15:00:00Z", "2026-11-11T15:00:00Z", "2026-11-12T15:00:00Z"]),
    3,
  );
  // hueco de un día: la racha más larga es 2
  assert.equal(
    longestStreak(["2026-11-10T15:00:00Z", "2026-11-11T15:00:00Z", "2026-11-13T15:00:00Z"]),
    2,
  );
  // varias actividades el mismo día cuentan una vez
  assert.equal(longestStreak(["2026-11-10T15:00:00Z", "2026-11-10T18:00:00Z"]), 1);
  // 04:30 UTC del 16 es 23:30 del 15 en Colombia: junto al 16 a las 15:00Z forman 2 días
  assert.equal(longestStreak(["2026-11-16T04:30:00Z", "2026-11-16T15:00:00Z"]), 2);
  // valores inválidos o vacíos se ignoran
  assert.equal(longestStreak([null, undefined, "no-es-fecha", "2026-11-10T15:00:00Z"]), 1);
});

test("buildProgress convierte filas reales sin contar duplicados", () => {
  const progress = buildProgress({
    lessonCompletedAt: ["2026-11-10T15:00:00Z", "2026-11-11T15:00:00Z"],
    submissions: [
      { assignment_id: "a1", status: "graded", submitted_at: "2026-11-11T16:00:00Z" },
      { assignment_id: "a1", status: "graded", submitted_at: "2026-11-12T16:00:00Z" }, // reintento: misma actividad
      { assignment_id: "a2", status: "submitted", submitted_at: "2026-11-12T17:00:00Z" },
      { assignment_id: "a3", status: "available", submitted_at: null }, // no entregada
    ],
    attempts: [
      { assessment_id: "e1", passed: true, submitted_at: "2026-11-12T18:00:00Z" },
      { assessment_id: "e1", passed: true, submitted_at: "2026-11-13T18:00:00Z" }, // misma evaluación
      { assessment_id: "e2", passed: false, submitted_at: "2026-11-13T19:00:00Z" },
    ],
    enrollments: [
      { course_id: "c1", status: "completed", completed_at: "2026-11-13T20:00:00Z" },
      { course_id: "c2", status: "active", completed_at: null },
    ],
  });
  assert.deepEqual(progress, {
    lessonsCompleted: 2,
    activitiesSubmitted: 2,
    activitiesGraded: 1,
    assessmentsPassed: 1,
    longestStreakDays: 4,
    longestWeekStreak: 1,
    coursesCompleted: 1,
    levelOneCourses: 0,
    levelTwoCourses: 0,
    levelThreeCourses: 0,
    levelFourCourses: 0,
  });
});

test("T28: buildProgress cuenta los cursos aprobados de cada nivel por su código", () => {
  const progress = buildProgress({
    enrollments: [
      { course_id: "c1", status: "completed", course_code: "FDC-101" },
      { course_id: "c1", status: "completed", course_code: "FDC-101" }, // duplicado
      { course_id: "c2", completed_at: "2026-12-01T00:00:00Z", course_code: "fdc-102" },
      { course_id: "c3", status: "completed", course_code: "FTP-201" },
      { course_id: "c4", status: "completed", course_code: "GLP-405" },
      { course_id: "c5", status: "active", course_code: "POI-301" }, // no aprobado
      { course_id: "c6", status: "completed", course_code: null }, // sin código: cuenta en total, no en nivel
    ],
  });
  assert.equal(progress.coursesCompleted, 5);
  assert.equal(progress.levelOneCourses, 2);
  assert.equal(progress.levelTwoCourses, 1);
  assert.equal(progress.levelThreeCourses, 0);
  assert.equal(progress.levelFourCourses, 1);
});

test("T28: el catálogo suma 3 130 puntos y Mentor es alcanzable", () => {
  const total = BADGE_CATALOG.reduce((s, b) => s + b.points, 0);
  assert.equal(BADGE_CATALOG.length, 27);
  assert.equal(total, 3130);
  assert.ok(LEVELS.at(-1).min <= total, "Mentor debe poder alcanzarse");
});

test("T28: las insignias de nivel piden todos los cursos de ese nivel", () => {
  const byId = Object.fromEntries(BADGE_CATALOG.map((b) => [b.id, b]));
  assert.equal(byId["level-1-complete"].target, 6);
  assert.equal(byId["level-2-complete"].target, 6);
  assert.equal(byId["level-3-complete"].target, 6);
  assert.equal(byId["level-4-complete"].target, 5);
  assert.equal(byId["school-graduate"].target, 23);
});

test("metricLabel concuerda en singular y plural", () => {
  assert.equal(metricLabel("coursesCompleted", 1), "curso completado");
  assert.equal(metricLabel("coursesCompleted", 3), "cursos completados");
  assert.equal(metricLabel("longestStreakDays", 1), "día seguido de actividad");
  assert.equal(metricLabel("lessonsCompleted", 0), "lecciones completadas");
});

test("buildProgress sin datos devuelve ceros", () => {
  assert.deepEqual(buildProgress(), EMPTY_PROGRESS);
});

test("T28: longestWeekStreak cuenta semanas seguidas (lunes a domingo, hora de Colombia)", () => {
  assert.equal(longestWeekStreak([]), 0);
  // Lunes 7, miércoles 16 y domingo 22 de diciembre de 2026 (semanas seguidas: 7–13, 14–20, 21–27).
  assert.equal(
    longestWeekStreak(["2026-12-07T15:00:00Z", "2026-12-16T15:00:00Z", "2026-12-22T15:00:00Z"]),
    3,
  );
  // Dos actividades en la misma semana cuentan como una.
  assert.equal(longestWeekStreak(["2026-12-14T15:00:00Z", "2026-12-18T15:00:00Z"]), 1);
  // Semana vacía en medio: la racha más larga es 2.
  assert.equal(
    longestWeekStreak(["2026-11-30T15:00:00Z", "2026-12-07T15:00:00Z", "2026-12-21T15:00:00Z"]),
    2,
  );
  // Domingo 13 a las 11 p. m. de Colombia (lunes 14 en UTC) sigue siendo la semana del 7.
  assert.equal(longestWeekStreak(["2026-12-07T15:00:00Z", "2026-12-14T04:00:00Z"]), 1);
});

test("T28: streakStatus muestra la racha actual y avisa cuando está en riesgo", () => {
  const now = new Date("2026-12-23T20:00:00Z"); // miércoles 23 dic, 3 p. m. en Colombia
  const active = streakStatus(
    [
      "2026-12-21T15:00:00Z",
      "2026-12-22T15:00:00Z",
      "2026-12-23T15:00:00Z",
      "2026-12-15T15:00:00Z",
    ],
    now,
  );
  assert.equal(active.currentDays, 3);
  assert.equal(active.currentWeeks, 2);
  assert.equal(active.activeToday, true);
  assert.equal(active.weekAtRisk, false);

  // Sin actividad esta semana, pero sí la anterior: la racha de semanas sigue viva y está en riesgo.
  const risk = streakStatus(["2026-12-08T15:00:00Z", "2026-12-15T15:00:00Z"], now);
  assert.equal(risk.currentWeeks, 2);
  assert.equal(risk.weekAtRisk, true);
  assert.equal(risk.currentDays, 0);

  // Nada reciente: todo en cero.
  const none = streakStatus(["2026-10-01T15:00:00Z"], now);
  assert.equal(none.currentDays, 0);
  assert.equal(none.currentWeeks, 0);
  assert.equal(none.weekAtRisk, false);
});
