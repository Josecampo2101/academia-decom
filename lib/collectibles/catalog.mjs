// Tarjetas coleccionables e infografías de curso.
// - Cada clase aprobada entrega una tarjeta-frase numerada (N.º 001 a N.º 119) que se puede descargar.
// - Al completar todas las clases de un curso se entrega su infografía (también está en Biblioteca).
// Las clases se reconocen por el código del curso y el número de "Clase N" de su título,
// así no dependen de los ids de la base de datos.

import { CARDS, COURSES } from "./data.mjs";

export { CARDS, COURSES };

export const TOTAL_CARDS = CARDS.length;

const BASE = "/recursos";

/** Número de clase a partir del título ("Clase 3 · Seis principios…" → 3). null si no lo trae. */
export function lessonNumberFromTitle(title) {
  const match = /^\s*clase\s+(\d{1,2})\b/i.exec(String(title ?? ""));
  return match ? Number(match[1]) : null;
}

/** Normaliza un código de curso ("fdc101", "FDC-101 ") → "FDC-101". null si no es válido. */
export function normalizeCourseCode(code) {
  const match = /^\s*([a-z]{3})-?(\d{3})\s*$/i.exec(String(code ?? ""));
  return match ? `${match[1].toUpperCase()}-${match[2]}` : null;
}

const byKey = new Map(CARDS.map((card) => [`${card.code}#${card.clase}`, card]));
const byNum = new Map(CARDS.map((card) => [card.num, card]));
const courseByCode = new Map(COURSES.map((course) => [course.code, course]));

/** Tarjeta de una clase, o null si la clase no tiene tarjeta. */
export function cardFor(courseCode, lessonTitle) {
  const code = normalizeCourseCode(courseCode);
  const n = lessonNumberFromTitle(lessonTitle);
  if (!code || !n) return null;
  return byKey.get(`${code}#${n}`) ?? null;
}

export function cardByNumber(num) {
  return byNum.get(Number(num)) ?? null;
}

export function courseInfo(courseCode) {
  const code = normalizeCourseCode(courseCode);
  return code ? (courseByCode.get(code) ?? null) : null;
}

const pad = (n) => String(n).padStart(3, "0");

/** Ruta pública de la tarjeta en alta (1080×1350). */
export function cardImage(num) {
  return `${BASE}/tarjetas/tarjeta-${pad(num)}.jpg`;
}

/** Ruta pública de la miniatura (432×540) para el álbum. */
export function cardThumb(num) {
  return `${BASE}/miniaturas/tarjeta-${pad(num)}.jpg`;
}

/** Nombre del archivo al descargar. */
export function cardFileName(num) {
  return `Tarjeta ${pad(num)} - Escuela de Comunicadores D34.jpg`;
}

/** Ruta pública de la infografía del curso, o null si el curso no tiene. */
export function infographicImage(courseCode) {
  const info = courseInfo(courseCode);
  return info ? `${BASE}/infografias/${info.code}.jpg` : null;
}

export function infographicFileName(courseCode) {
  const info = courseInfo(courseCode);
  return info ? `Resumen ${info.code} - ${info.title}.jpg` : "Resumen del curso.jpg";
}

/**
 * Números de tarjeta ganados a partir de las clases completadas.
 * @param {Iterable<{courseCode: string|null|undefined, lessonTitle: string|null|undefined}>} completed
 * @returns {Set<number>}
 */
export function collectedNumbers(completed) {
  const nums = new Set();
  for (const item of completed ?? []) {
    const card = cardFor(item?.courseCode, item?.lessonTitle);
    if (card) nums.add(card.num);
  }
  return nums;
}

/** Resumen por nivel para el álbum: { level, total, collected }. */
export function collectionByLevel(collected) {
  const levels = [1, 2, 3, 4].map((level) => ({ level, total: 0, collected: 0 }));
  for (const card of CARDS) {
    const row = levels[card.level - 1];
    row.total += 1;
    if (collected.has(card.num)) row.collected += 1;
  }
  return levels;
}

export const LEVEL_NAMES = { 1: "Nivel I", 2: "Nivel II", 3: "Nivel III", 4: "Nivel IV" };
