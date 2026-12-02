// Convierte errores técnicos (red, base de datos) en mensajes claros en español.
// Puro: no depende de React ni de Supabase.

const NETWORK_RE =
  /failed to fetch|networkerror|network request failed|load failed|fetch failed|err_internet_disconnected|err_network|network error/i;

/** Extrae el texto de cualquier cosa que se haya lanzado. */
export function errorText(error) {
  if (!error) return "";
  if (typeof error === "string") return error;
  if (typeof error === "object" && typeof error.message === "string") return error.message;
  return "";
}

/** true si el error parece una caída de conexión. */
export function isNetworkError(error) {
  return NETWORK_RE.test(errorText(error));
}

// Mensajes confirmados que devuelve la base de datos → texto para la persona.
const KNOWN = [
  [/authentication required/i, "Tu sesión terminó. Vuelve a iniciar sesión para continuar."],
  [
    /submission is not available for revision/i,
    "Esta entrega ya no se puede corregir. Recarga la página para ver su estado actual.",
  ],
  [
    /assignment is no longer available/i,
    "Esta actividad ya no está disponible para ti. Escribe a tu tutor o coordinador.",
  ],
  [
    /submission deadline has passed/i,
    "El plazo de esta actividad ya venció y el sistema no recibe entregas fuera de plazo. Habla con tu tutor para que te habilite una nueva oportunidad.",
  ],
  [/maximum attempts reached/i, "Ya usaste todos los intentos permitidos para esta actividad."],
  [
    /draft unavailable/i,
    "Este borrador ya no está disponible. Recarga la página para ver el estado actual.",
  ],
  [/enrollment not found/i, "No encontramos tu matrícula en este curso. Escribe a tu coordinador."],
  [/submission is not awaiting review/i, "Esta entrega ya no está pendiente de revisión."],
  [/score outside activity range/i, "La nota está fuera del rango permitido para esta actividad."],
  [/not authorized to review this submission/i, "No tienes permiso para calificar esta entrega."],
  [/a tutor cannot review their own submission/i, "Un tutor no puede calificar su propia entrega."],
  [
    /this activity has no rubric criteria/i,
    "Esta actividad no tiene criterios de rúbrica configurados.",
  ],
  [
    /rubric criterion not found/i,
    "Uno de los criterios de la rúbrica ya no existe. Recarga la página.",
  ],
  [
    /published library resources are immutable|cannot be reverted to draft/i,
    "Un recurso publicado no se puede modificar. Crea una versión nueva.",
  ],
  [
    /file or reading content is required before publication/i,
    "Antes de publicar, agrega el archivo o escribe el texto del recurso.",
  ],
  [
    /valid http or https url is required/i,
    "Escribe una dirección válida que empiece por http:// o https://.",
  ],
  [
    /uploaded resource file does not exist/i,
    "El archivo aún no está subido. Súbelo de nuevo antes de publicar.",
  ],
  [
    /only academic editors or national administrators can publish/i,
    "Solo los editores académicos o la administración nacional pueden publicar o archivar recursos y actividades.",
  ],
  [
    /version must keep the original category/i,
    "Una versión nueva debe conservar la categoría del recurso original.",
  ],
  [
    /version must reference an original resource/i,
    "Una versión nueva debe partir del recurso original, no de otra versión.",
  ],
  [/row-level security/i, "No tienes permiso para realizar esta acción en este distrito."],
  [
    /published academic content is immutable/i,
    "Lo publicado no se puede modificar. Si hay un error, avisa a la administración nacional.",
  ],
  [/archived academic catalog records are immutable/i, "Lo archivado ya no se puede modificar."],
  [
    /physical deletion is disabled/i,
    "El catálogo no permite borrar contenido; usa «Archivar» en su lugar.",
  ],
  [
    /course needs at least one published module/i,
    "Para publicar el curso, primero publica al menos un módulo.",
  ],
  [
    /course needs at least one published lesson/i,
    "Para publicar el curso, primero publica al menos una lección dentro de un módulo publicado.",
  ],
  [
    /published curriculum version is required/i,
    "Un curso se publica con el botón «Publicar» del curso, que guarda su versión del currículo.",
  ],
  [
    /lesson needs non-empty content/i,
    "La lección necesita contenido antes de publicarse. Escríbelo o importa un archivo.",
  ],
  [
    /module needs at least one published lesson/i,
    "Para publicar el módulo, primero publica al menos una lección con contenido.",
  ],
  [
    /program needs at least one published course/i,
    "Para publicar el programa, primero publica al menos un curso.",
  ],
  [
    /only national administrators can publish academic courses/i,
    "Solo la administración nacional puede publicar cursos.",
  ],
  [
    /cannot manage the academic catalog/i,
    "No tienes permiso para administrar el catálogo de este distrito.",
  ],
  [
    /courses inside archived programs cannot be published/i,
    "No se pueden publicar cursos dentro de un programa archivado.",
  ],
  [/only draft courses can be published/i, "Solo se pueden publicar cursos que estén en borrador."],
  [
    /published course has no published curriculum version/i,
    "Este curso figura publicado pero no tiene versión del currículo. Avisa a soporte.",
  ],
  [
    /only draft activities can be published/i,
    "Solo se pueden publicar actividades en borrador. Recarga la página por si ya se publicó.",
  ],
  [
    /only (an authorized )?academic editors? or national administrators? can publish/i,
    "Solo un editor académico autorizado del distrito o la administración nacional puede publicar o archivar actividades.",
  ],
  [
    /activity rubric must contain criteria/i,
    "La rúbrica debe tener criterios cuyos puntos sumen exactamente el puntaje total de la actividad.",
  ],
  [
    /lesson, module, course and program must all be published first/i,
    "Antes de publicar la actividad deben estar publicados su programa, curso, módulo y lección.",
  ],
  [
    /rubric cannot be changed after students have started/i,
    "La rúbrica ya no se puede cambiar porque hay estudiantes con entregas iniciadas.",
  ],
  [
    /rubric maximum points cannot exceed/i,
    "Los puntos de la rúbrica no pueden superar el puntaje total de la actividad.",
  ],
  [
    /activity structure and grading settings are immutable/i,
    "Esta actividad ya fue asignada: no se puede cambiar su ubicación, tipo de respuesta, puntaje ni intentos.",
  ],
  [/activity could not be published/i, "No fue posible publicar la actividad. Intenta de nuevo."],
  [/maximum attempts reached/i, "Ya usaste todos los intentos permitidos de esta evaluación."],
  [
    /complete all published lessons before taking the final/i,
    "Para presentar el examen final, primero completa todas las lecciones publicadas del curso.",
  ],
  [
    /active course enrollment is required/i,
    "Necesitas una matrícula activa en este curso para presentar la evaluación.",
  ],
  [
    /assessment time limit has expired/i,
    "Se acabó el tiempo de este intento. Si te quedan intentos, comienza otro.",
  ],
  [
    /attempt is no longer active/i,
    "Este intento ya no está activo. Recarga la página para ver su estado.",
  ],
  [
    /answers must contain exactly one entry|answers contain unknown question|invalid (answer option|multiple-choice answer|short answer)/i,
    "Hay respuestas que no son válidas. Revisa que cada pregunta tenga una respuesta y vuelve a enviar.",
  ],
  [/published assessment not found/i, "Esta evaluación ya no está disponible. Avisa a tu tutor."],
  [/duplicate key value|already exists/i, "Ya existe un registro con ese nombre o esa versión."],
];

// Reglas de negocio de la base (RAISE EXCEPTION) que ya están escritas en español para la persona:
// códigos P0001 (regla propia) y 42501 (sin permiso) con frase que empieza como español.
const SPANISH_RULE_CODES = new Set(["P0001", "42501"]);
const SPANISH_START =
  /^(el|la|los|las|un|una|tu|debes|esta|este|ya|solo|ingresa|no|usuario|las observaciones|la administración)\b/i;

const NETWORK_MESSAGE = "No hay conexión con el servidor. Revisa tu internet e inténtalo de nuevo.";
const SAVED_NOTE = " Lo que escribiste sigue guardado en este dispositivo.";

/**
 * Mensaje amigable para mostrar en pantalla.
 * - Red caída → aviso claro (y, si hay borrador local, tranquiliza).
 * - Mensajes conocidos de la base → traducción.
 * - Reglas de negocio de la base ya escritas en español (código P0001/42501) → se muestran tal cual.
 * - Error de base con `code` desconocido → texto de respaldo + (código XXXX) para soporte.
 * - Error propio ya en español (Error sin code) → se conserva.
 */
export function friendlyError(error, fallback, { hasLocalDraft = false } = {}) {
  if (isNetworkError(error)) return NETWORK_MESSAGE + (hasLocalDraft ? SAVED_NOTE : "");
  const text = errorText(error);
  for (const [re, message] of KNOWN) if (re.test(text)) return message;
  const rawCode =
    typeof error === "object" && error !== null && "code" in error && error.code
      ? String(error.code)
      : "";
  if (SPANISH_RULE_CODES.has(rawCode) && SPANISH_START.test(text.trim())) return text.trim();
  // Error de la base sin traducción conocida: texto claro + código corto para que soporte lo pueda ubicar.
  const dbCode =
    typeof error === "object" && error !== null && "code" in error && error.code
      ? String(error.code)
      : "";
  if (dbCode) return `${fallback} (código ${dbCode})`;
  if (error instanceof Error && text.trim() !== "") return text;
  return fallback;
}
