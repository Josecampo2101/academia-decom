import test from "node:test";
import assert from "node:assert/strict";
import {
  CONSENT_PATH,
  mustAcceptConsent,
  shouldRedirectToConsent,
} from "../../lib/consent/gate.mjs";
import { CONSENT_VERSION, NOTICE_SECTIONS } from "../../lib/consent/notice.mjs";
import { IPUC_POLICY } from "../../lib/consent/politica-ipuc.mjs";

test("solo se redirige dentro del panel y fuera de las pantallas libres", () => {
  assert.equal(shouldRedirectToConsent("/dashboard"), true);
  assert.equal(shouldRedirectToConsent("/dashboard/estudiante/formacion"), true);
  assert.equal(shouldRedirectToConsent("/dashboard/aviso-de-datos"), false);
  assert.equal(shouldRedirectToConsent("/dashboard/aviso-de-datos/"), false);
  assert.equal(shouldRedirectToConsent("/dashboard/ayuda"), false);
  assert.equal(shouldRedirectToConsent("/conexion"), false);
  assert.equal(shouldRedirectToConsent(null), false);
  assert.equal(CONSENT_PATH, "/dashboard/aviso-de-datos");
});

test("solo bloquea si se exige y aún no aceptó", () => {
  assert.equal(mustAcceptConsent({ required: true, accepted: false }), true);
  assert.equal(mustAcceptConsent({ required: true, accepted: true }), false);
  assert.equal(mustAcceptConsent({ required: false, accepted: false }), false);
  assert.equal(mustAcceptConsent(null), false);
  assert.equal(mustAcceptConsent({}), false);
});

test("la versión y los textos son válidos para la base", () => {
  assert.match(CONSENT_VERSION, /^[a-z0-9._-]{3,60}$/);
  assert.ok(NOTICE_SECTIONS.length >= 8);
  for (const s of NOTICE_SECTIONS) {
    assert.ok(s.title && s.body.length > 0);
  }
  assert.ok(IPUC_POLICY.length > 20);
  assert.ok(IPUC_POLICY.some((p) => p.t.includes("890.102.513-4")));
});
