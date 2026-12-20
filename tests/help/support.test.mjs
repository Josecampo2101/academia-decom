import test from "node:test";
import assert from "node:assert/strict";
import { SUPPORT_EMAIL, supportMailto, supportErrorMailto } from "../../lib/help/support.mjs";

test("el canal de soporte es el correo oficial del Distrito 34", () => {
  assert.equal(SUPPORT_EMAIL, "rsdistrito34@gmail.com");
});

test("mailto sin asunto ni cuerpo apunta solo al correo", () => {
  assert.equal(supportMailto(), "mailto:rsdistrito34@gmail.com");
});

test("mailto codifica asunto y cuerpo", () => {
  const url = supportMailto("Duda · acceso", "Hola\nno puedo entrar");
  assert.ok(url.startsWith("mailto:rsdistrito34@gmail.com?subject="));
  assert.match(url, /subject=Duda%20%C2%B7%20acceso/);
  assert.match(url, /body=Hola%0Ano%20puedo%20entrar/);
});

test("el reporte de error lleva el código de referencia en asunto y cuerpo", () => {
  const url = decodeURIComponent(supportErrorMailto("abc123"));
  assert.match(url, /subject=Escuela D34 · Error \(código abc123\)/);
  assert.match(url, /Código de referencia: abc123/);
});

test("el reporte de error funciona sin código", () => {
  const url = decodeURIComponent(supportErrorMailto(undefined));
  assert.match(url, /Error en la plataforma/);
  assert.doesNotMatch(url, /Código de referencia/);
});
