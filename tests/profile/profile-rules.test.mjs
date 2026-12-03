import test from "node:test";
import assert from "node:assert/strict";
import {
  cleanName,
  isProfileComplete,
  needsProfileRedirect,
  validateName,
  validatePhone,
} from "../../lib/profile/profile-rules.mjs";

test("nombre: limpia espacios y valida largo", () => {
  assert.equal(cleanName("  Ana   María  Gómez "), "Ana María Gómez");
  assert.equal(validateName("Ana Gómez"), null);
  assert.match(validateName("Al"), /nombre completo/);
  assert.match(validateName("x".repeat(121)), /nombre completo/);
  assert.match(validateName("   "), /nombre completo/);
  assert.match(validateName(null), /nombre completo/);
});
test("WhatsApp: acepta formatos comunes", () => {
  for (const ok of [
    "3001234567",
    "+57 300 123 4567",
    "(300) 123-4567",
    "+1 (555) 010-9999",
    "300.123.4567",
  ])
    assert.equal(validatePhone(ok), null, ok);
});
test("WhatsApp: rechaza letras, pocos o demasiados dígitos y vacíos", () => {
  assert.match(validatePhone("abcdefgh"), /solo puede tener números/);
  assert.match(validatePhone("300 abc 4567"), /solo puede tener números/);
  assert.match(validatePhone("12345"), /entre 7 y 15 dígitos/);
  assert.match(validatePhone("1".repeat(16)), /entre 7 y 15 dígitos/);
  assert.match(validatePhone(""), /solo puede tener números/);
  assert.match(validatePhone("-------"), /entre 7 y 15 dígitos/);
});
test("perfil completo = nombre ≥3 y WhatsApp con ≥7 dígitos", () => {
  assert.equal(isProfileComplete({ full_name: "Ana Gómez", phone: "3001234567" }), true);
  assert.equal(isProfileComplete({ full_name: "Ana Gómez", phone: "" }), false);
  assert.equal(isProfileComplete({ full_name: " ", phone: "3001234567" }), false);
  assert.equal(isProfileComplete({ full_name: "Ana", phone: "12-34" }), false);
  assert.equal(isProfileComplete(null), false);
});
test("redirección: cualquier pantalla del panel menos el propio perfil", () => {
  const vacio = { full_name: null, phone: null };
  const ok = { full_name: "Ana Gómez", phone: "3001234567" };
  assert.equal(needsProfileRedirect("/dashboard/estudiante", vacio), true);
  assert.equal(needsProfileRedirect("/dashboard", vacio), true);
  assert.equal(needsProfileRedirect("/dashboard/perfil", vacio), false);
  assert.equal(needsProfileRedirect("/dashboard/estudiante", ok), false);
  assert.equal(needsProfileRedirect("/acceso-denegado", vacio), false);
  assert.equal(needsProfileRedirect("/", vacio), false);
});
