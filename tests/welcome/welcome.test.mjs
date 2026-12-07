// T65: pruebas del mensaje de bienvenida del primer ingreso.
import test from "node:test";
import assert from "node:assert/strict";
import {
  buildWelcomeMessage,
  formatCongregation,
  formatFirstName,
  greetingWord,
  parseWelcome,
  toTitleCase,
} from "../../lib/welcome/welcome.ts";
import { isValidGender } from "../../lib/invitations/validation.mjs";

test("el saludo cambia según el sexo", () => {
  assert.equal(greetingWord("male"), "Bienvenido");
  assert.equal(greetingWord("female"), "Bienvenida");
  assert.equal(greetingWord(null), null);
});

test("el nombre de la congregación queda presentable", () => {
  assert.equal(formatCongregation("ARACATACA CENTRAL, MAGD"), "Aracataca Central");
  assert.equal(formatCongregation("ALGARROBO 2 MAGD"), "Algarrobo 2");
  assert.equal(formatCongregation("BELLA UNION ARIGUANI MAGDALENA"), "Bella Union Ariguani");
  assert.equal(formatCongregation("ALTOS DE VILLA CONCHA"), "Altos de Villa Concha");
  assert.equal(formatCongregation("IPUC SECTOR II, MAGD"), "Sector II");
  assert.equal(formatCongregation("  "), null);
  assert.equal(formatCongregation(null), null);
});

test("solo el primer nombre, con mayúscula inicial", () => {
  assert.equal(formatFirstName("MARÍA JOSÉ PÉREZ"), "María");
  assert.equal(formatFirstName("  alberto   gómez "), "Alberto");
  assert.equal(formatFirstName(""), null);
  assert.equal(toTitleCase("ñAME"), "Ñame");
});

test("mensaje completo para una mujer con congregación", () => {
  const message = buildWelcomeMessage({
    first_name: "MARÍA",
    gender: "female",
    congregation: "ARACATACA CENTRAL, MAGD",
  });
  assert.equal(message.title, "¡Bienvenida, María!");
  assert.equal(
    message.body,
    "De IPUC Aracataca Central, estamos muy contentos de que estés aquí y hagas parte de este mundo de las comunicaciones.",
  );
  assert.equal(message.blessing, "Que Dios bendiga tu aprendizaje.");
});

test("mensaje para un hombre sin congregación (por ejemplo, un coordinador)", () => {
  const message = buildWelcomeMessage({ first_name: "Pedro", gender: "male", congregation: null });
  assert.equal(message.title, "¡Bienvenido, Pedro!");
  assert.equal(
    message.body,
    "Estamos muy contentos de que estés aquí y hagas parte de este mundo de las comunicaciones.",
  );
});

test("sin nombre, el saludo sigue siendo correcto", () => {
  const message = buildWelcomeMessage({ first_name: null, gender: "female", congregation: null });
  assert.equal(message.title, "¡Bienvenida!");
});

test("la respuesta de la base se lee de forma segura", () => {
  assert.equal(parseWelcome(null), null);
  assert.equal(parseWelcome([]), null);
  assert.deepEqual(parseWelcome({ needs_welcome: true, gender: "otro", first_name: 5 }), {
    needs_welcome: true,
    first_name: null,
    gender: null,
    congregation: null,
  });
});

test("el formulario solo acepta hombre o mujer", () => {
  assert.equal(isValidGender("male"), true);
  assert.equal(isValidGender("female"), true);
  assert.equal(isValidGender("otro"), false);
  assert.equal(isValidGender(undefined), false);
});
