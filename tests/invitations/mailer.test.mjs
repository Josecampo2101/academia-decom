import assert from "node:assert/strict";
import test from "node:test";
import { MAIL_CONFIG_ERROR, htmlToText, resolveMailConfig } from "../../lib/invitations/mailer.mjs";

test("sin variables de correo no hay proveedor", () => {
  assert.equal(resolveMailConfig({}), null);
  assert.equal(resolveMailConfig({ GMAIL_USER: "a@gmail.com" }), null);
  assert.equal(resolveMailConfig({ RESEND_API_KEY: "re_x" }), null);
});

test("Gmail se elige con usuario y clave de aplicación, y se quitan los espacios de la clave", () => {
  const config = resolveMailConfig({
    GMAIL_USER: " rsdistrito34@gmail.com ",
    GMAIL_APP_PASSWORD: "abcd efgh ijkl mnop",
  });
  assert.deepEqual(config, {
    provider: "gmail",
    user: "rsdistrito34@gmail.com",
    password: "abcdefghijklmnop",
  });
});

test("Resend se usa solo si no está Gmail", () => {
  const resend = { RESEND_API_KEY: "re_x", RESEND_FROM_EMAIL: "DECOM <n@dominio.org>" };
  assert.equal(resolveMailConfig(resend)?.provider, "resend");
  assert.equal(
    resolveMailConfig({ ...resend, GMAIL_USER: "a@gmail.com", GMAIL_APP_PASSWORD: "clave" })
      ?.provider,
    "gmail",
  );
});

test("el mensaje de configuración nombra las dos opciones", () => {
  assert.match(MAIL_CONFIG_ERROR, /GMAIL_USER/);
  assert.match(MAIL_CONFIG_ERROR, /RESEND_API_KEY/);
});

test("htmlToText deja el mensaje legible y conserva el enlace del botón", () => {
  const text = htmlToText(
    "<div><h1>¡Tu solicitud fue aprobada!</h1><p>Hola, <strong>Ana &amp; Co</strong>.</p>" +
      '<p><a href="https://app.test/activar?t=1" style="x">Activar mi cuenta</a></p></div>',
  );
  assert.match(text, /¡Tu solicitud fue aprobada!/);
  assert.match(text, /Hola, Ana & Co\./);
  assert.match(text, /Activar mi cuenta: https:\/\/app\.test\/activar\?t=1/);
  assert.doesNotMatch(text, /[<>]/);
});
