import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_MAX_AGE_MS,
  buildDraftKey,
  createDraftStore,
  formatSavedAgo,
  hasContent,
  parseDraft,
  planRestore,
  serializeDraft,
} from "../../lib/drafts/local-draft.mjs";

const NOW = 1_800_000_000_000;
function fakeStorage() {
  const m = new Map();
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => void m.set(k, v),
    removeItem: (k) => void m.delete(k),
    _m: m,
  };
}

test("clave de borrador", () => {
  assert.equal(
    buildDraftKey({ userId: "u1", scope: "activity", id: "a1" }),
    "decom:draft:v1:u1:activity:a1",
  );
  assert.equal(
    buildDraftKey({ userId: "u1", scope: "activity", id: "a1", variant: 2 }),
    "decom:draft:v1:u1:activity:a1:2",
  );
  assert.equal(buildDraftKey({ scope: "activity", id: "a1" }), null);
  assert.equal(buildDraftKey({ userId: "u 1", scope: "activity", id: "a1" }), null);
  assert.equal(buildDraftKey(), null);
});
test("hasContent ignora espacios y valores no texto", () => {
  assert.equal(hasContent({ text: "  ", link: "" }), false);
  assert.equal(hasContent({ text: " hola " }), true);
  assert.equal(hasContent(null), false);
  assert.equal(hasContent({ n: 5 }), false);
});
test("serializar y leer", () => {
  const raw = serializeDraft({ text: "a" }, NOW);
  assert.deepEqual(parseDraft(raw, NOW + 1000), { fields: { text: "a" }, savedAt: NOW });
});
test("parseDraft rechaza lo que no sirve", () => {
  assert.equal(parseDraft("{no json", NOW), null);
  assert.equal(parseDraft("", NOW), null);
  assert.equal(parseDraft(null, NOW), null);
  assert.equal(parseDraft(JSON.stringify({ v: 99, savedAt: NOW, fields: { a: "b" } }), NOW), null);
  assert.equal(parseDraft(JSON.stringify({ v: 1, savedAt: "x", fields: {} }), NOW), null);
  assert.equal(parseDraft(JSON.stringify({ v: 1, savedAt: NOW, fields: [] }), NOW), null);
  assert.equal(parseDraft(serializeDraft({ t: "a" }, NOW), NOW + DEFAULT_MAX_AGE_MS + 1), null);
  assert.equal(parseDraft(serializeDraft({ t: "a" }, NOW + 3 * 86400000), NOW), null);
  assert.notEqual(parseDraft(serializeDraft({ t: "a" }, NOW + 3600000), NOW), null);
});
test("planRestore", () => {
  const local = { fields: { text: "mi respuesta", link: "" }, savedAt: NOW };
  assert.equal(planRestore(local, { text: "otra", link: "" }), "offer");
  assert.equal(planRestore(local, { text: "  mi respuesta ", link: "" }), "none");
  assert.equal(planRestore({ fields: { text: "  " }, savedAt: NOW }, { text: "" }), "none");
  assert.equal(planRestore(null, { text: "x" }), "none");
  assert.equal(planRestore(local, null), "offer");
});
test("formatSavedAgo", () => {
  assert.equal(formatSavedAgo(NOW - 10_000, NOW), "hace un momento");
  assert.equal(formatSavedAgo(NOW - 60_000, NOW), "hace 1 minuto");
  assert.equal(formatSavedAgo(NOW - 5 * 60_000, NOW), "hace 5 minutos");
  assert.equal(formatSavedAgo(NOW - 3600_000, NOW), "hace 1 hora");
  assert.equal(formatSavedAgo(NOW - 2 * 86400_000, NOW), "hace 2 días");
});
test("almacén: guardar, cargar, borrar", () => {
  const s = fakeStorage();
  const store = createDraftStore(() => s);
  const key = "k";
  assert.equal(store.save(key, { text: "hola" }, NOW), true);
  assert.deepEqual(store.load(key, NOW + 1).fields, { text: "hola" });
  store.clear(key);
  assert.equal(store.load(key, NOW), null);
});
test("almacén: texto vacío borra la clave", () => {
  const s = fakeStorage();
  const store = createDraftStore(() => s);
  store.save("k", { text: "algo" }, NOW);
  assert.equal(store.save("k", { text: "  " }, NOW), false);
  assert.equal(s._m.has("k"), false);
});
test("almacén: dañado o vencido se elimina al cargar", () => {
  const s = fakeStorage();
  const store = createDraftStore(() => s);
  s.setItem("bad", "{{{");
  assert.equal(store.load("bad", NOW), null);
  assert.equal(s._m.has("bad"), false);
  store.save("old", { t: "x" }, NOW);
  assert.equal(store.load("old", NOW + DEFAULT_MAX_AGE_MS + 5), null);
  assert.equal(s._m.has("old"), false);
});
test("almacén: nunca lanza", () => {
  const boom = {
    getItem() {
      throw new Error("x");
    },
    setItem() {
      throw new Error("quota");
    },
    removeItem() {
      throw new Error("x");
    },
  };
  const store = createDraftStore(() => boom);
  assert.equal(store.save("k", { t: "a" }), false);
  assert.equal(store.load("k"), null);
  assert.doesNotThrow(() => store.clear("k"));
  const none = createDraftStore(() => null);
  assert.equal(none.save("k", { t: "a" }), false);
  assert.equal(none.load("k"), null);
  const thrower = createDraftStore(() => {
    throw new Error("denegado");
  });
  assert.equal(thrower.load("k"), null);
  assert.equal(store.load(null), null);
});
