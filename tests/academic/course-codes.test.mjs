// T66: los estudiantes ven el nombre del curso en lugar del código (FDC-101, FTP-201…).
import test from "node:test";
import assert from "node:assert/strict";
import {
  UNKNOWN_COURSE_TEXT,
  buildCourseNameMap,
  hasCourseCode,
  humanizeCourseCodes,
  normalizeCourseCode,
} from "../../lib/academic/course-codes.ts";

const names = buildCourseNameMap([
  { code: "FDC-101", title: "Fundamentos bíblicos y ministeriales de la comunicación" },
  { code: "FDC-105", title: "Escritura, redacción y expresión comunicativa" },
  { code: "FTP-201", title: "Fundamentos de fotografía y documentación visual" },
  { code: "GLP-404", title: "Analítica, evaluación y mejora" },
  { code: null, title: "Sin código" },
  { code: "POI-301", title: "  " },
]);

test("el mapa ignora filas incompletas", () => {
  assert.equal(names.size, 4);
  assert.equal(normalizeCourseCode("ftp201"), "FTP-201");
});

test("prerrequisitos y títulos de evaluación muestran el nombre", () => {
  assert.equal(
    humanizeCourseCodes("**Prerrequisitos:** FDC-101.", names),
    "**Prerrequisitos:** Fundamentos bíblicos y ministeriales de la comunicación.",
  );
  assert.equal(
    humanizeCourseCodes("Evaluación final · FDC-101", names),
    "Evaluación final · Fundamentos bíblicos y ministeriales de la comunicación",
  );
});

test("la línea de identificación de las lecciones queda sin código", () => {
  assert.equal(
    humanizeCourseCodes(
      "**1. Identificación.** Nivel I · FDC-105 · Unidad 3 · Clase 3 de 4",
      names,
    ),
    "**1. Identificación.** Nivel I · Escritura, redacción y expresión comunicativa · Unidad 3 · Clase 3 de 4",
  );
});

test("referencias entre paréntesis y varias en el mismo texto", () => {
  assert.equal(
    humanizeCourseCodes("lo que ya sabes de fotografía (FTP-201); métricas en GLP-404.", names),
    "lo que ya sabes de fotografía (Fundamentos de fotografía y documentación visual); métricas en Analítica, evaluación y mejora.",
  );
});

test("un código que no está en el catálogo nunca se muestra", () => {
  const result = humanizeCourseCodes("Ver POI-306 más adelante", names);
  assert.equal(result, `Ver ${UNKNOWN_COURSE_TEXT} más adelante`);
  assert.equal(hasCourseCode(result), false);
});

test("si el catálogo no cargó, tampoco aparecen códigos", () => {
  const result = humanizeCourseCodes("Evaluación final · FTP-201", new Map());
  assert.equal(hasCourseCode(result), false);
});

test("no toca textos sin códigos ni palabras parecidas", () => {
  assert.equal(humanizeCourseCodes("Unidad 2 · OBS Studio", names), "Unidad 2 · OBS Studio");
  assert.equal(humanizeCourseCodes("SFTP-2010 y FTPS", names), "SFTP-2010 y FTPS");
  assert.equal(humanizeCourseCodes("", names), "");
  assert.equal(humanizeCourseCodes(null, names), null);
});
