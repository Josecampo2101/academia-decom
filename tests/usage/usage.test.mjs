import test from "node:test";
import assert from "node:assert/strict";
import {
  MAX_SECONDS_PER_VISIT,
  createActiveTimer,
  ensureSessionId,
  isTrackablePath,
  readEnabledCache,
  secondsToReport,
  writeEnabledCache,
} from "../../lib/usage/usage.mjs";

function fakeStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => {
      data[k] = v;
    },
  };
}

test("solo se registran pantallas del panel", () => {
  assert.equal(isTrackablePath("/dashboard"), true);
  assert.equal(isTrackablePath("/dashboard/estudiante/formacion"), true);
  assert.equal(isTrackablePath("/dashboardx"), false);
  assert.equal(isTrackablePath("/"), false);
  assert.equal(isTrackablePath("/verificar/ABC"), false);
  assert.equal(isTrackablePath(null), false);
  assert.equal(isTrackablePath(undefined), false);
});

test("segundos: parpadeos y valores raros no se envían; el tope es 30 minutos", () => {
  assert.equal(secondsToReport(0), 0);
  assert.equal(secondsToReport(1), 0);
  assert.equal(secondsToReport(1.4), 0);
  assert.equal(secondsToReport(2), 2);
  assert.equal(secondsToReport(59.6), 60);
  assert.equal(secondsToReport(99999), MAX_SECONDS_PER_VISIT);
  assert.equal(secondsToReport(-10), 0);
  assert.equal(secondsToReport("abc"), 0);
  assert.equal(secondsToReport(NaN), 0);
  assert.equal(secondsToReport(Infinity), 0);
});

test("el cronómetro cuenta solo mientras está activo", () => {
  let t = 0;
  const timer = createActiveTimer(() => t);
  assert.equal(timer.seconds(), 0);
  timer.start();
  t += 10_000;
  assert.equal(timer.seconds(), 10);
  timer.pause();
  t += 60_000; // pestaña oculta: no cuenta
  assert.equal(timer.seconds(), 10);
  timer.start();
  t += 5_000;
  assert.equal(timer.seconds(), 15);
});

test("start repetido no reinicia y reset deja en cero sin detener", () => {
  let t = 0;
  const timer = createActiveTimer(() => t);
  timer.start();
  t += 4_000;
  timer.start(); // no debe reiniciar el conteo
  t += 4_000;
  assert.equal(timer.seconds(), 8);
  timer.reset();
  assert.equal(timer.seconds(), 0);
  assert.equal(timer.isRunning(), true);
  t += 3_000;
  assert.equal(timer.seconds(), 3);
  timer.pause();
  timer.reset();
  assert.equal(timer.seconds(), 0);
  assert.equal(timer.isRunning(), false);
});

test("un reloj que retrocede nunca da tiempo negativo", () => {
  let t = 10_000;
  const timer = createActiveTimer(() => t);
  timer.start();
  t = 5_000;
  assert.equal(timer.seconds(), 0);
  timer.pause();
  assert.equal(timer.seconds(), 0);
});

test("la caché de encendido respeta el tiempo y los datos dañados", () => {
  const s = fakeStorage();
  assert.equal(readEnabledCache(s, "k", 1000), null);
  writeEnabledCache(s, "k", true, 1000);
  assert.equal(readEnabledCache(s, "k", 1000 + 60_000), true);
  writeEnabledCache(s, "k", false, 2000);
  assert.equal(readEnabledCache(s, "k", 3000), false);
  assert.equal(readEnabledCache(s, "k", 2000 + 16 * 60_000), null);
  assert.equal(readEnabledCache(fakeStorage({ k: "{roto" }), "k"), null);
  assert.equal(
    readEnabledCache(fakeStorage({ k: JSON.stringify({ t: 1, v: "si" }) }), "k", 2),
    null,
  );
  assert.equal(readEnabledCache(null, "k"), null);
});

test("la caché no lanza si el almacenamiento falla", () => {
  const roto = {
    getItem: () => {
      throw new Error("bloqueado");
    },
    setItem: () => {
      throw new Error("lleno");
    },
  };
  assert.equal(readEnabledCache(roto, "k"), null);
  assert.doesNotThrow(() => writeEnabledCache(roto, "k", true));
});

test("la sesión se reutiliza, se regenera si está dañada y funciona sin almacenamiento", () => {
  const s = fakeStorage();
  const ids = ["11111111-1111-4111-8111-111111111111", "22222222-2222-4222-8222-222222222222"];
  let i = 0;
  const make = () => ids[i++];
  const a = ensureSessionId(s, "k", make);
  const b = ensureSessionId(s, "k", make);
  assert.equal(a, ids[0]);
  assert.equal(b, ids[0]);
  assert.equal(i, 1);
  const dañada = fakeStorage({ k: "no-es-uuid" });
  assert.equal(ensureSessionId(dañada, "k", make), ids[1]);
  assert.match(
    ensureSessionId(null, "k", () => ids[0]),
    /^[0-9a-f-]{36}$/,
  );
});
