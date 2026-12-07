// T66: en las pantallas del estudiante no se muestran los códigos de curso (FDC-101, FTP-201, POI-301, GLP-401).
// El contenido de la base no se toca (ya pasó revisión doctrinal): al mostrarlo, cada código se cambia por el
// nombre del curso. Coordinadores y editores siguen viendo los códigos en sus pantallas.

/** Códigos de la malla: tres letras de la familia, guion opcional y tres números. */
export const COURSE_CODE_PATTERN = /\b(FDC|FTP|POI|GLP)-?(\d{3})\b/g;

/** Texto que se usa si aparece un código que no está en el catálogo. */
export const UNKNOWN_COURSE_TEXT = "el curso correspondiente";

/** Clave normalizada de un código: "ftp201" o "FTP-201" → "FTP-201". */
export function normalizeCourseCode(code: string): string {
  const match = /^([A-Za-z]{3})-?(\d{3})$/.exec(code.trim());
  return match ? `${match[1].toUpperCase()}-${match[2]}` : code.trim().toUpperCase();
}

/** Arma el mapa código → nombre a partir de las filas de cursos. Ignora filas incompletas. */
export function buildCourseNameMap(
  rows: ReadonlyArray<{ code: string | null; title: string | null }> | null | undefined,
): Map<string, string> {
  const map = new Map<string, string>();
  for (const row of rows ?? []) {
    if (!row.code || !row.title?.trim()) continue;
    map.set(normalizeCourseCode(row.code), row.title.trim());
  }
  return map;
}

/**
 * Cambia cada código de curso por su nombre.
 *   "Prerrequisitos: FDC-101." → "Prerrequisitos: Fundamentos bíblicos y ministeriales de la comunicación."
 *   "Evaluación final · FDC-101" → "Evaluación final · Fundamentos bíblicos y ministeriales de la comunicación"
 * Si el catálogo todavía no cargó (mapa vacío), el código se cambia por un texto genérico,
 * para que el estudiante nunca vea el código.
 */
export function humanizeCourseCodes(text: string, names: ReadonlyMap<string, string>): string;
export function humanizeCourseCodes(
  text: string | null | undefined,
  names: ReadonlyMap<string, string>,
): string | null | undefined;
export function humanizeCourseCodes(
  text: string | null | undefined,
  names: ReadonlyMap<string, string>,
): string | null | undefined {
  if (!text) return text;
  return text.replace(COURSE_CODE_PATTERN, (_match, family: string, number: string) => {
    return names.get(`${family}-${number}`) ?? UNKNOWN_COURSE_TEXT;
  });
}

/** ¿El texto contiene algún código de curso? */
export function hasCourseCode(text: string | null | undefined): boolean {
  if (!text) return false;
  COURSE_CODE_PATTERN.lastIndex = 0;
  const found = COURSE_CODE_PATTERN.test(text);
  COURSE_CODE_PATTERN.lastIndex = 0;
  return found;
}
