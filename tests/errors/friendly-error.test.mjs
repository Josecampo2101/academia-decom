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
