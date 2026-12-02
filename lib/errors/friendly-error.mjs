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
];

const NETWORK_MESSAGE = "No hay conexión con el servidor. Revisa tu internet e inténtalo de nuevo.";
const SAVED_NOTE = " Lo que escribiste sigue guardado en este dispositivo.";

/**
 * Mensaje amigable para mostrar en pantalla.
 * - Red caída → aviso claro (y, si hay borrador local, tranquiliza).
 * - Mensajes conocidos de la base → traducción.
 * - Error de base con `code` desconocido → texto de respaldo + (código XXXX) para soporte.
 * - Error propio ya en español (Error sin code) → se conserva.
 */
export function friendlyError(error, fallback, { hasLocalDraft = false } = {}) {
  if (isNetworkError(error)) return NETWORK_MESSAGE + (hasLocalDraft ? SAVED_NOTE : "");
  const text = errorText(error);
  for (const [re, message] of KNOWN) if (re.test(text)) return message;
  // Error de la base sin traducción conocida: texto claro + código corto para que soporte lo pueda ubicar.
  const dbCode =
    typeof error === "object" && error !== null && "code" in error && error.code
      ? String(error.code)
      : "";
  if (dbCode) return `${fallback} (código ${dbCode})`;
  if (error instanceof Error && text.trim() !== "") return text;
  return fallback;
}
