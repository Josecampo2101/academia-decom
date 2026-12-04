import assert from "node:assert/strict";
import test from "node:test";

import {
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  describePasswordProblems,
  getPasswordProblems,
} from "../../lib/auth/password-policy.mjs";

test("una contraseña que cumple todo es válida", () => {
  assert.deepEqual(getPasswordProblems("Decom2026#Seguro"), []);
  assert.equal(describePasswordProblems("Decom2026#Seguro"), "");
});

test("exactamente el mínimo de caracteres es válido y uno menos no", () => {
  const ok = "Abcdef1#xy";
  assert.equal(ok.length, PASSWORD_MIN_LENGTH);
  assert.deepEqual(getPasswordProblems(ok), []);
  assert.ok(getPasswordProblems(ok.slice(0, -1)).some((p) => p.includes("caracteres")));
});

test("detecta cada requisito que falta", () => {
  assert.ok(getPasswordProblems("DECOM2026#SEGURO").some((p) => p.includes("minúscula")));
  assert.ok(getPasswordProblems("decom2026#seguro").some((p) => p.includes("mayúscula")));
  assert.ok(getPasswordProblems("Decom#Seguro#Ok").some((p) => p.includes("número")));
  assert.ok(getPasswordProblems("Decom2026Seguro").some((p) => p.includes("símbolo")));
});

test("acepta letras con tilde y la eñe y el mensaje lista todo lo que falta", () => {
  assert.deepEqual(getPasswordProblems("Contraseña2026!"), []);
  const message = describePasswordProblems("abc");
  assert.match(message, /^La contraseña debe tener: /);
  assert.match(message, /10 caracteres/);
  assert.match(message, /mayúscula/);
  assert.match(message, /número/);
  assert.match(message, /símbolo/);
});

test("rechaza más de 72 caracteres y valores que no son texto", () => {
  const long = `Aa1!${"x".repeat(PASSWORD_MAX_LENGTH)}`;
  assert.ok(getPasswordProblems(long).some((p) => p.includes("máximo")));
  assert.ok(getPasswordProblems(undefined).length > 0);
  assert.ok(getPasswordProblems(null).length > 0);
});
