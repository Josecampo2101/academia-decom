// Motor de insignias y reconocimientos: funciones puras, sin dependencias, probadas con node:test.
// Las insignias se CALCULAN a partir del progreso del estudiante; no se almacenan (no requiere cambios en la base).
// IMPORTANTE: los umbrales, puntos y niveles son una PROPUESTA de diseño. Deben validarse con la coordinación de DECOM.

export const TIERS = { bronze: "Bronce", silver: "Plata", gold: "Oro" };

export const CATEGORIES = {
  learning: "Aprendizaje",
  practice: "Práctica",
  assessment: "Evaluación",
  consistency: "Constancia",
  program: "Programa",
};

/** Nombre legible de cada métrica de progreso: [singular, plural]. */
export const METRIC_LABELS = {
  lessonsCompleted: ["lección completada", "lecciones completadas"],
  activitiesSubmitted: ["actividad entregada", "actividades entregadas"],
  activitiesGraded: ["actividad calificada", "actividades calificadas"],
  assessmentsPassed: ["evaluación superada", "evaluaciones superadas"],
  longestStreakDays: ["día seguido de actividad", "días seguidos de actividad"],
  longestWeekStreak: ["semana seguida con actividad", "semanas seguidas con actividad"],
  coursesCompleted: ["curso completado", "cursos completados"],
  levelOneCourses: ["curso del Nivel I aprobado", "cursos del Nivel I aprobados"],
  levelTwoCourses: ["curso del Nivel II aprobado", "cursos del Nivel II aprobados"],
  levelThreeCourses: ["curso del Nivel III aprobado", "cursos del Nivel III aprobados"],
  levelFourCourses: ["curso del Nivel IV aprobado", "cursos del Nivel IV aprobados"],
};

/**
 * T28 (20 dic 2026): cada familia de códigos de curso corresponde a un nivel de la malla.
 * FDC = Nivel I (6 cursos), FTP = Nivel II (6), POI = Nivel III (6), GLP = Nivel IV (5).
 */
export const LEVEL_METRIC_BY_FAMILY = {
  FDC: "levelOneCourses",
  FTP: "levelTwoCourses",
  POI: "levelThreeCourses",
  GLP: "levelFourCourses",
};

/** Etiqueta de una métrica concordando con la cantidad (1 curso completado, 3 cursos completados). */
export function metricLabel(metric, amount) {
  const [singular, plural] = METRIC_LABELS[metric];
  return amount === 1 ? singular : plural;
}

/** Catálogo de insignias. `icon` es el nombre de un icono de Lucide (ver components/recognitions/icons.ts). */
export const BADGE_CATALOG = [
  {
    id: "first-lesson",
    title: "Primera lección",
    description: "Completaste tu primera lección de formación.",
    category: "learning",
    tier: "bronze",
    points: 10,
    icon: "BookOpen",
    metric: "lessonsCompleted",
    target: 1,
  },
  {
    id: "steady-learner",
    title: "Aprendiz constante",
    description: "Completaste cinco lecciones de formación.",
    category: "learning",
    tier: "silver",
    points: 25,
    icon: "Library",
    metric: "lessonsCompleted",
    target: 5,
  },
  {
    id: "learning-marathon",
    title: "Maratón formativo",
    description: "Completaste quince lecciones de formación.",
    category: "learning",
    tier: "gold",
    points: 60,
    icon: "Rocket",
    metric: "lessonsCompleted",
    target: 15,
  },
  {
    id: "first-delivery",
    title: "Primera entrega",
    description: "Entregaste tu primera actividad práctica.",
    category: "practice",
    tier: "bronze",
    points: 15,
    icon: "PenLine",
    metric: "activitiesSubmitted",
    target: 1,
  },
  {
    id: "recognized-practice",
    title: "Práctica reconocida",
    description: "Tres de tus actividades ya fueron calificadas.",
    category: "practice",
    tier: "silver",
    points: 35,
    icon: "ClipboardCheck",
    metric: "activitiesGraded",
    target: 3,
  },
  {
    id: "practice-master",
    title: "Maestría en la práctica",
    description: "Ocho de tus actividades fueron calificadas.",
    category: "practice",
    tier: "gold",
    points: 80,
    icon: "Award",
    metric: "activitiesGraded",
    target: 8,
  },
  {
    id: "first-assessment",
    title: "Evaluación superada",
    description: "Aprobaste tu primera evaluación.",
    category: "assessment",
    tier: "bronze",
    points: 20,
    icon: "BadgeCheck",
    metric: "assessmentsPassed",
    target: 1,
  },
  {
    id: "sharp-mind",
    title: "Mente afinada",
    description: "Aprobaste tres evaluaciones distintas.",
    category: "assessment",
    tier: "silver",
    points: 50,
    icon: "Target",
    metric: "assessmentsPassed",
    target: 3,
  },
  {
    id: "proven-mastery",
    title: "Dominio comprobado",
    description: "Aprobaste seis evaluaciones distintas.",
    category: "assessment",
    tier: "gold",
    points: 100,
    icon: "Trophy",
    metric: "assessmentsPassed",
    target: 6,
  },
  {
    id: "streak-3",
    title: "Tres días seguidos",
    description: "Tuviste actividad de formación durante tres días consecutivos.",
    category: "consistency",
    tier: "bronze",
    points: 15,
    icon: "Flame",
    metric: "longestStreakDays",
    target: 3,
  },
  {
    id: "streak-7",
    title: "Semana de constancia",
    description: "Tuviste actividad de formación durante siete días consecutivos.",
    category: "consistency",
    tier: "silver",
    points: 40,
    icon: "Zap",
    metric: "longestStreakDays",
    target: 7,
  },
  {
    id: "streak-21",
    title: "Hábito de comunicador",
    description: "Tuviste actividad de formación durante veintiún días consecutivos.",
    category: "consistency",
    tier: "gold",
    points: 120,
    icon: "Crown",
    metric: "longestStreakDays",
    target: 21,
  },
  // ---- T28 (20 dic 2026): rachas semanales; una semana cuenta con al menos una clase, entrega o evaluación ----
  {
    id: "week-streak-4",
    title: "Un mes constante",
    description: "Tuviste actividad cuatro semanas seguidas.",
    category: "consistency",
    tier: "bronze",
    points: 30,
    icon: "CalendarCheck",
    metric: "longestWeekStreak",
    target: 4,
  },
  {
    id: "week-streak-8",
    title: "Dos meses constante",
    description: "Tuviste actividad ocho semanas seguidas.",
    category: "consistency",
    tier: "silver",
    points: 60,
    icon: "CalendarDays",
    metric: "longestWeekStreak",
    target: 8,
  },
  {
    id: "week-streak-16",
    title: "Fiel en lo poco",
    description: "Dieciséis semanas seguidas sin soltar tu formación (Lucas 16:10).",
    category: "consistency",
    tier: "gold",
    points: 120,
    icon: "Sprout",
    metric: "longestWeekStreak",
    target: 16,
  },
  {
    id: "week-streak-26",
    title: "Medio año constante",
    description: "Tuviste actividad veintiséis semanas seguidas: medio año de constancia.",
    category: "consistency",
    tier: "gold",
    points: 200,
    icon: "CalendarHeart",
    metric: "longestWeekStreak",
    target: 26,
  },
  {
    id: "course-complete",
    title: "Curso completado",
    description: "Finalizaste un curso completo de la Escuela.",
    category: "program",
    tier: "silver",
    points: 80,
    icon: "GraduationCap",
    metric: "coursesCompleted",
    target: 1,
  },
  {
    id: "purposeful-communicator",
    title: "Comunicador con propósito",
    description: "Finalizaste tres cursos de la Escuela.",
    category: "program",
    tier: "gold",
    points: 200,
    icon: "Sparkles",
    metric: "coursesCompleted",
    target: 3,
  },
  // ---- T28 (aprobado por José, 20 dic 2026): logros a lo largo de todo el programa ----
  {
    id: "halfway-lessons",
    title: "Medio camino",
    description: "Completaste sesenta clases: ya vas por la mitad de la Escuela.",
    category: "learning",
    tier: "gold",
    points: 120,
    icon: "Mountain",
    metric: "lessonsCompleted",
    target: 60,
  },
  {
    id: "all-lessons",
    title: "Todas las clases",
    description: "Completaste las 119 clases de la Escuela.",
    category: "learning",
    tier: "gold",
    points: 250,
    icon: "BookCheck",
    metric: "lessonsCompleted",
    target: 119,
  },
  {
    id: "expert-evaluator",
    title: "Evaluador experto",
    description: "Aprobaste doce evaluaciones finales.",
    category: "assessment",
    tier: "gold",
    points: 150,
    icon: "ListChecks",
    metric: "assessmentsPassed",
    target: 12,
  },
  {
    id: "all-assessments",
    title: "Todas las evaluaciones",
    description: "Aprobaste las 23 evaluaciones finales de la Escuela.",
    category: "assessment",
    tier: "gold",
    points: 250,
    icon: "ShieldCheck",
    metric: "assessmentsPassed",
    target: 23,
  },
  {
    id: "level-1-complete",
    title: "Fundamentos completos",
    description: "Aprobaste los seis cursos del Nivel I · Fundamentos del comunicador cristiano.",
    category: "program",
    tier: "gold",
    points: 150,
    icon: "Layers",
    metric: "levelOneCourses",
    target: 6,
  },
  {
    id: "level-2-complete",
    title: "Técnico en producción",
    description: "Aprobaste los seis cursos del Nivel II · Fundamentos técnicos y producción.",
    category: "program",
    tier: "gold",
    points: 150,
    icon: "Clapperboard",
    metric: "levelTwoCourses",
    target: 6,
  },
  {
    id: "level-3-complete",
    title: "Especialista en medios",
    description:
      "Aprobaste los seis cursos del Nivel III · Especialización operativa e integración.",
    category: "program",
    tier: "gold",
    points: 150,
    icon: "Radio",
    metric: "levelThreeCourses",
    target: 6,
  },
  {
    id: "level-4-complete",
    title: "Líder en comunicaciones",
    description: "Aprobaste los cinco cursos del Nivel IV · Gestión, liderazgo y proyección.",
    category: "program",
    tier: "gold",
    points: 150,
    icon: "UsersRound",
    metric: "levelFourCourses",
    target: 5,
  },
  {
    id: "school-graduate",
    title: "Comunicador de la Escuela D34",
    description: "Aprobaste los 23 cursos: te graduaste de la Escuela de Comunicadores D34.",
    category: "program",
    tier: "gold",
    points: 500,
    icon: "Gem",
    metric: "coursesCompleted",
    target: 23,
  },
];

/** Niveles según puntos acumulados (propuesta). */
// T28 (20 dic 2026): niveles repartidos a lo largo de todo el programa (máximo posible: 3 130 puntos).
export const LEVELS = [
  { name: "Aprendiz", min: 0 },
  { name: "Practicante", min: 150 },
  { name: "Comunicador", min: 600 },
  { name: "Referente", min: 1400 },
  { name: "Mentor", min: 2400 },
];

/** Progreso vacío: punto de partida para estudiantes sin actividad. */
export const EMPTY_PROGRESS = {
  lessonsCompleted: 0,
  activitiesSubmitted: 0,
  activitiesGraded: 0,
  assessmentsPassed: 0,
  longestStreakDays: 0,
  longestWeekStreak: 0,
  coursesCompleted: 0,
  levelOneCourses: 0,
  levelTwoCourses: 0,
  levelThreeCourses: 0,
  levelFourCourses: 0,
};

/** Progreso de ejemplo para la vista previa (claramente marcado como ejemplo en la interfaz). */
export const DEMO_PROGRESS = {
  lessonsCompleted: 7,
  activitiesSubmitted: 4,
  activitiesGraded: 3,
  assessmentsPassed: 1,
  longestStreakDays: 4,
  longestWeekStreak: 2,
  coursesCompleted: 0,
  levelOneCourses: 0,
  levelTwoCourses: 0,
  levelThreeCourses: 0,
  levelFourCourses: 0,
};

const DAY_MS = 24 * 60 * 60 * 1000;
const BOGOTA_OFFSET_MS = -5 * 60 * 60 * 1000; // Colombia: UTC-5, sin horario de verano

/** Racha más larga de días consecutivos con actividad, contando los días en hora de Colombia. */
export function longestStreak(dates) {
  const days = new Set();
  for (const value of dates ?? []) {
    if (!value) continue;
    const time = new Date(value).getTime();
    if (Number.isNaN(time)) continue;
    days.add(Math.floor((time + BOGOTA_OFFSET_MS) / DAY_MS));
  }
  const sorted = [...days].sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  let previous = null;
  for (const day of sorted) {
    run = previous !== null && day === previous + 1 ? run + 1 : 1;
    if (run > best) best = run;
    previous = day;
  }
  return best;
}

/** Día (en hora de Colombia) como número entero; null si la fecha no sirve. */
function bogotaDay(value) {
  if (!value) return null;
  const time = new Date(value).getTime();
  if (Number.isNaN(time)) return null;
  return Math.floor((time + BOGOTA_OFFSET_MS) / DAY_MS);
}

/** Semana (lunes a domingo, hora de Colombia) a la que pertenece un día. El día 0 (1 ene 1970) fue jueves. */
function weekOfDay(day) {
  return Math.floor((day + 3) / 7);
}

/** Racha más larga de semanas consecutivas con al menos una actividad (T28). */
export function longestWeekStreak(dates) {
  const weeks = new Set();
  for (const value of dates ?? []) {
    const day = bogotaDay(value);
    if (day !== null) weeks.add(weekOfDay(day));
  }
  const sorted = [...weeks].sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  let previous = null;
  for (const week of sorted) {
    run = previous !== null && week === previous + 1 ? run + 1 : 1;
    if (run > best) best = run;
    previous = week;
  }
  return best;
}

/** Largo de la racha que termina en `end` (contando hacia atrás mientras haya actividad). */
function runEndingAt(set, end) {
  let n = 0;
  while (set.has(end - n)) n += 1;
  return n;
}

/**
 * Racha ACTUAL para mostrar en pantalla (T28): días y semanas seguidas hasta hoy.
 * Si hoy (o esta semana) todavía no hay actividad, la racha sigue viva desde ayer (o la semana pasada)
 * y se marca «en riesgo» para invitar a la persona a no perderla.
 */
export function streakStatus(dates, now = new Date()) {
  const days = new Set();
  for (const value of dates ?? []) {
    const day = bogotaDay(value);
    if (day !== null) days.add(day);
  }
  const today = bogotaDay(now);
  const weeks = new Set([...days].map(weekOfDay));
  const thisWeek = weekOfDay(today);

  const activeToday = days.has(today);
  const currentDays = activeToday ? runEndingAt(days, today) : runEndingAt(days, today - 1);
  const activeThisWeek = weeks.has(thisWeek);
  const currentWeeks = activeThisWeek
    ? runEndingAt(weeks, thisWeek)
    : runEndingAt(weeks, thisWeek - 1);

  return {
    currentDays,
    currentWeeks,
    activeToday,
    activeThisWeek,
    dayAtRisk: !activeToday && currentDays > 0,
    weekAtRisk: !activeThisWeek && currentWeeks > 0,
  };
}

/** Fechas de actividad (clases terminadas, entregas y evaluaciones) para calcular rachas. */
export function activityDates({ lessonCompletedAt = [], submissions = [], attempts = [] } = {}) {
  return [
    ...lessonCompletedAt,
    ...submissions.map((row) => row.submitted_at),
    ...attempts.map((row) => row.submitted_at),
  ];
}

function uniqueCount(items, keyOf) {
  return new Set(items.map((item, index) => keyOf(item) ?? `__${index}`)).size;
}

/**
 * Convierte filas reales de la base de datos en el progreso que usa el motor.
 * - lessonCompletedAt: fechas de lecciones completadas.
 * - submissions: entregas de actividades ({ assignment_id, status, submitted_at }).
 * - attempts: intentos de evaluación ({ assessment_id, passed, submitted_at }).
 * - enrollments: matrículas ({ course_id, status, completed_at, course_code? }).
 *   course_code (FDC-101…) permite contar los cursos aprobados de cada nivel.
 */
export function buildProgress({
  lessonCompletedAt = [],
  submissions = [],
  attempts = [],
  enrollments = [],
} = {}) {
  const delivered = submissions.filter(
    (row) => row.submitted_at || ["submitted", "graded", "changes_requested"].includes(row.status),
  );
  const graded = submissions.filter((row) => row.status === "graded");
  const passed = attempts.filter((row) => row.passed === true);
  const completedCourses = enrollments.filter(
    (row) => row.status === "completed" || row.completed_at,
  );

  return {
    lessonsCompleted: lessonCompletedAt.length,
    activitiesSubmitted: uniqueCount(delivered, (row) => row.assignment_id),
    activitiesGraded: uniqueCount(graded, (row) => row.assignment_id),
    assessmentsPassed: uniqueCount(passed, (row) => row.assessment_id),
    longestStreakDays: longestStreak(activityDates({ lessonCompletedAt, submissions, attempts })),
    longestWeekStreak: longestWeekStreak(
      activityDates({ lessonCompletedAt, submissions, attempts }),
    ),
    coursesCompleted: uniqueCount(completedCourses, (row) => row.course_id),
    ...levelCounts(completedCourses),
  };
}

/** Cursos aprobados por nivel, según la familia del código del curso (FDC, FTP, POI, GLP). */
function levelCounts(completedCourses) {
  const out = { levelOneCourses: 0, levelTwoCourses: 0, levelThreeCourses: 0, levelFourCourses: 0 };
  const seen = new Set();
  for (const row of completedCourses) {
    const family = String(row.course_code ?? "")
      .slice(0, 3)
      .toUpperCase();
    const metric = LEVEL_METRIC_BY_FAMILY[family];
    const key = row.course_id ?? row.course_code;
    if (!metric || seen.has(key)) continue;
    seen.add(key);
    out[metric] += 1;
  }
  return out;
}

/** Evalúa cada insignia del catálogo contra el progreso. */
export function evaluateBadges(progress, catalog = BADGE_CATALOG) {
  return catalog.map((badge) => {
    const current = Math.max(0, Number(progress?.[badge.metric] ?? 0));
    const earned = current >= badge.target;
    return {
      ...badge,
      current: Math.min(current, badge.target),
      earned,
      percent: Math.min(100, Math.floor((current / badge.target) * 100)),
      remaining: Math.max(0, badge.target - current),
    };
  });
}

/** Nivel actual y avance hacia el siguiente, según puntos. */
export function levelFor(points, levels = LEVELS) {
  let index = 0;
  levels.forEach((level, i) => {
    if (points >= level.min) index = i;
  });
  const current = levels[index];
  const next = levels[index + 1] ?? null;
  return {
    index,
    name: current.name,
    min: current.min,
    nextName: next ? next.name : null,
    nextMin: next ? next.min : null,
    pointsToNext: next ? next.min - points : 0,
    percent: next ? Math.floor(((points - current.min) / (next.min - current.min)) * 100) : 100,
  };
}

/** Resumen: insignias obtenidas, puntos, nivel y la próxima insignia más cercana. */
export function summarizeRecognitions(evaluated) {
  const earned = evaluated.filter((badge) => badge.earned);
  const points = earned.reduce((total, badge) => total + badge.points, 0);
  const pending = evaluated.filter((badge) => !badge.earned);
  const nextBadge =
    [...pending].sort((a, b) => b.percent - a.percent || a.remaining - b.remaining)[0] ?? null;
  return {
    earnedCount: earned.length,
    total: evaluated.length,
    points,
    level: levelFor(points),
    nextBadge,
  };
}
