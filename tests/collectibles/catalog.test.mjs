import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  CARDS,
  COURSES,
  TOTAL_CARDS,
  cardFor,
  cardImage,
  cardThumb,
  collectedNumbers,
  collectionByLevel,
  infographicImage,
  lessonNumberFromTitle,
  normalizeCourseCode,
} from "../../lib/collectibles/catalog.mjs";
import { LESSON_CARDS } from "../../lib/lessons/cards.mjs";

const publicDir = fileURLToPath(new URL("../../public", import.meta.url));

test("hay 119 tarjetas numeradas de 1 a 119, una por clase", () => {
  assert.equal(TOTAL_CARDS, 119);
  assert.deepEqual(
    CARDS.map((card) => card.num),
    Array.from({ length: 119 }, (_, i) => i + 1),
  );
  const keys = new Set(CARDS.map((card) => `${card.code}#${card.clase}`));
  assert.equal(keys.size, 119);
});

test("cada curso tiene tantas tarjetas como clases, y los niveles suman 25 + 32 + 33 + 29", () => {
  assert.equal(COURSES.length, 23);
  for (const course of COURSES) {
    assert.equal(
      CARDS.filter((card) => card.code === course.code).length,
      course.lessons,
      course.code,
    );
  }
  assert.deepEqual(
    collectionByLevel(new Set()).map((row) => row.total),
    [25, 32, 33, 29],
  );
});

test("las frases son cortas, sin espacios sobrantes y sin códigos de curso", () => {
  for (const card of CARDS) {
    assert.ok(card.phrase.length > 10 && card.phrase.length <= 110, `N.º ${card.num}`);
    assert.equal(card.phrase, card.phrase.trim());
    assert.doesNotMatch(card.phrase, /\b(FDC|FTP|POI|GLP)-?\d{3}\b/);
  }
});

test("todas las imágenes existen en public/", () => {
  for (const card of CARDS) {
    assert.ok(existsSync(publicDir + cardImage(card.num)), cardImage(card.num));
    assert.ok(existsSync(publicDir + cardThumb(card.num)), cardThumb(card.num));
  }
  for (const course of COURSES) {
    assert.ok(existsSync(publicDir + infographicImage(course.code)), course.code);
  }
});

test("la clase se reconoce por el código del curso y el número de su título", () => {
  assert.equal(lessonNumberFromTitle("Clase 3 · Seis principios para comunicar con propósito"), 3);
  assert.equal(lessonNumberFromTitle("Introducción"), null);
  assert.equal(normalizeCourseCode("fdc101"), "FDC-101");
  assert.equal(normalizeCourseCode("Curso"), null);
  assert.equal(cardFor("FDC-101", "Clase 2 · Comunicar para servir")?.num, 2);
  assert.equal(cardFor("GLP-405", "Clase 5 · Reflexión y mejora")?.num, 119);
  assert.equal(cardFor("FDC-101", "Clase 9 · No existe"), null);
  assert.equal(cardFor(null, "Clase 1 · X"), null);
});

test("las clases con tarjetas de lectura también tienen tarjeta coleccionable", () => {
  for (const title of Object.keys(LESSON_CARDS)) {
    const n = lessonNumberFromTitle(title);
    assert.ok(n, title);
    assert.ok(
      CARDS.some((card) => card.clase === n),
      title,
    );
  }
});

test("las clases completadas se convierten en tarjetas ganadas, sin repetir", () => {
  const got = collectedNumbers([
    { courseCode: "FDC-101", lessonTitle: "Clase 1 · Dios habla" },
    { courseCode: "FDC-101", lessonTitle: "Clase 1 · Dios habla" },
    { courseCode: "FTP-201", lessonTitle: "Clase 1 · Fundamentos de fotografía" },
    { courseCode: null, lessonTitle: "Clase 1 · X" },
  ]);
  assert.deepEqual(
    [...got].sort((a, b) => a - b),
    [1, 26],
  );
  const levels = collectionByLevel(got);
  assert.equal(levels[0].collected, 1);
  assert.equal(levels[1].collected, 1);
});

test("las descargas son JPG", () => {
  assert.match(cardImage(1), /\.jpg$/);
  assert.match(infographicImage("FDC-101"), /\.jpg$/);
});
