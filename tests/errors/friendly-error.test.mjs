import test from "node:test";
import assert from "node:assert/strict";
import { errorText, friendlyError, isNetworkError } from "../../lib/errors/friendly-error.mjs";

const FB = "No se pudo completar la acción.";

test("errorText", () => {
  assert.equal(errorText(null), "");
  assert.equal(errorText("hola"), "hola");
  assert.equal(errorText(new Error("x")), "x");
  assert.equal(errorText({ message: "m" }), "m");
  assert.equal(errorText(42), "");
});
test("isNetworkError", () => {
  for (const m of [
    "Failed to fetch",
    "NetworkError when attempting to fetch",
    "Load failed",
    "fetch failed",
    "net::ERR_INTERNET_DISCONNECTED",
    "Network request failed",
  ]) {
    assert.equal(isNetworkError(new TypeError(m)), true, m);
  }
  assert.equal(isNetworkError(new Error("Maximum attempts reached")), false);
  assert.equal(isNetworkError(null), false);
});
test("red caída, con y sin borrador local", () => {
  const e = new TypeError("Failed to fetch");
  assert.match(friendlyError(e, FB), /No hay conexión/);
  assert.doesNotMatch(friendlyError(e, FB), /guardado en este dispositivo/);
  assert.match(friendlyError(e, FB, { hasLocalDraft: true }), /sigue guardado en este dispositivo/);
});
test("traduce los mensajes de la base", () => {
  const cases = {
    "Authentication required": /sesión/,
    "Submission deadline has passed": /plazo.*venció/,
    "Submission is not available for revision": /ya no se puede corregir/,
    "Assignment is no longer available": /ya no está disponible/,
    "Maximum attempts reached": /intentos/,
    "Draft unavailable": /borrador ya no está disponible/,
    "Enrollment not found": /matrícula/,
    "Submission is not awaiting review": /pendiente de revisión/,
    "Score outside activity range": /rango/,
    "Not authorized to review this submission": /permiso/,
    "A tutor cannot review their own submission": /propia entrega/,
    "This activity has no rubric criteria": /rúbrica/,
    "Rubric criterion not found": /criterios de la rúbrica/,
  };
  for (const [msg, re] of Object.entries(cases)) {
    assert.match(friendlyError({ message: msg, code: "P0001" }, FB), re, msg);
    assert.match(friendlyError(new Error(msg), FB), re, msg);
  }
});
test("error de base desconocido usa el respaldo", () => {
  const text = friendlyError({ message: 'relation "x" does not exist', code: "42P01" }, FB);
  assert.equal(text, `${FB} (código 42P01)`);
  assert.doesNotMatch(text, /relation/); // no se filtra el texto técnico
});
test("Error propio en español se conserva; lo demás usa respaldo", () => {
  assert.equal(
    friendlyError(new Error("Escribe tu respuesta antes de enviar."), FB),
    "Escribe tu respuesta antes de enviar.",
  );
  assert.equal(friendlyError(undefined, FB), FB);
  assert.equal(friendlyError(new Error("  "), FB), FB);
  assert.equal(friendlyError("texto suelto", FB), FB);
});

test("reglas de negocio en español de la base (P0001/42501) se muestran tal cual", () => {
  const rule = (message, code = "P0001") => ({ message, code });
  assert.equal(
    friendlyError(rule("La congregación de destino debe ser diferente a la actual."), "Falló"),
    "La congregación de destino debe ser diferente a la actual.",
  );
  assert.equal(
    friendlyError(rule("No tienes autorización para realizar este traslado.", "42501"), "Falló"),
    "No tienes autorización para realizar este traslado.",
  );
  assert.equal(
    friendlyError(rule("Solo se pueden trasladar membresías activas."), "Falló"),
    "Solo se pueden trasladar membresías activas.",
  );
});
test("no se muestran tal cual: otros códigos ni textos en inglés", () => {
  assert.equal(
    friendlyError({ message: "El valor duplicado viola la restricción", code: "23505" }, "Falló"),
    "Falló (código 23505)",
  );
  assert.equal(
    friendlyError({ message: "permission denied for table x", code: "42501" }, "Falló"),
    "Falló (código 42501)",
  );
});

test("reglas del guardián de la biblioteca, en español", () => {
  const e = (m) => ({ message: m, code: "P0001" });
  assert.match(
    friendlyError(e("Published library resources are immutable; create a new version"), "x"),
    /Crea una versión nueva/,
  );
  assert.match(
    friendlyError(e("A file or reading content is required before publication"), "x"),
    /agrega el archivo/,
  );
  assert.match(
    friendlyError(e("The uploaded resource file does not exist"), "x"),
    /Súbelo de nuevo/,
  );
  assert.match(
    friendlyError(e("A resource version must keep the original category"), "x"),
    /misma categoría|conservar la categoría/,
  );
  assert.match(
    friendlyError(
      { message: 'new row violates row-level security policy for table "x"', code: "42501" },
      "x",
    ),
    /No tienes permiso/,
  );
  assert.match(
    friendlyError(
      {
        message:
          'duplicate key value violates unique constraint "academic_library_categories_district_slug_unique"',
        code: "23505",
      },
      "x",
    ),
    /Ya existe/,
  );
});

test("reglas del catálogo académico, en español y sin código", () => {
  const e = (m) => ({ message: m, code: "P0001" });
  const cases = [
    [
      "A course needs at least one published module before publication",
      /publica al menos un módulo/,
    ],
    ["A course needs at least one published lesson before publication", /al menos una lección/],
    ["A lesson needs non-empty content before publication", /necesita contenido/],
    ["A module needs at least one published lesson with content", /publica al menos una lección/],
    [
      "A program needs at least one published course before publication",
      /publica al menos un curso/,
    ],
    [
      "Published academic content is immutable; create a new version instead",
      /no se puede modificar/,
    ],
    ["Archived academic catalog records are immutable", /archivado/],
    ["Academic catalog records are archived; physical deletion is disabled", /Archivar/],
    ["Only national administrators can publish academic courses", /administración nacional/],
    ["You cannot manage the academic catalog for this district", /No tienes permiso/],
  ];
  for (const [msg, re] of cases) {
    const out = friendlyError(e(msg), "Falló");
    assert.match(out, re, msg);
    assert.doesNotMatch(out, /código|curriculum|published|lesson/i, msg);
  }
});
test("un Error propio con texto de la base también se traduce", () => {
  assert.match(
    friendlyError(
      new Error("A course needs at least one published module before publication"),
      "x",
    ),
    /publica al menos un módulo/,
  );
});

test("reglas de actividades académicas, en español", () => {
  const e = (m) => ({ message: m, code: "P0001" });
  const cases = [
    ["Only draft activities can be published", /borrador/],
    [
      "Only an authorized academic editor or national administrator can publish activities in this district",
      /editor académico/,
    ],
    [
      "Only academic editors or national administrators can publish or archive activities",
      /archivar recursos y actividades/,
    ],
    [
      "The activity rubric must contain criteria whose points equal the activity total",
      /sumen exactamente/,
    ],
    [
      "The lesson, module, course and program must all be published first",
      /deben estar publicados/,
    ],
    ["The rubric cannot be changed after students have started submitting", /entregas iniciadas/],
    ["Rubric maximum points cannot exceed the activity total", /no pueden superar/],
    ["Activity structure and grading settings are immutable after assignment", /ya fue asignada/],
  ];
  for (const [msg, re] of cases) {
    const out = friendlyError(e(msg), "Falló");
    assert.match(out, re, msg);
    assert.doesNotMatch(out, /rubric|activity|published/i, msg);
  }
});

test("reglas de evaluaciones tipo examen, en español", () => {
  const e = (m) => ({ message: m, code: "P0001" });
  const cases = [
    ["Maximum attempts reached", /intentos permitidos/],
    [
      "Complete all published lessons before taking the final assessment",
      /completa todas las lecciones/,
    ],
    ["An active course enrollment is required", /matrícula activa/],
    ["Assessment time limit has expired", /Se acabó el tiempo/],
    ["This assessment attempt is no longer active", /ya no está activo/],
    ["Answers must contain exactly one entry for every question", /respuestas que no son válidas/],
    ["Invalid answer option for question abc", /respuestas que no son válidas/],
    ["Published assessment not found", /ya no está disponible/],
  ];
  for (const [msg, re] of cases) {
    const out = friendlyError(e(msg), "Falló");
    assert.match(out, re, msg);
    assert.doesNotMatch(out, /assessment|attempt|question/i, msg);
  }
});
