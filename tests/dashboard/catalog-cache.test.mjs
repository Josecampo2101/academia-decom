import test from "node:test";
import assert from "node:assert/strict";
import {
  CATALOG_TTL_MS,
  catalogKey,
  readCatalogCache,
  writeCatalogCache,
} from "../../lib/dashboard/catalog-cache.mjs";

function fakeStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => {
      data[k] = v;
    },
    data,
  };
}

test("la clave depende del usuario y de los cursos, sin importar el orden", () => {
  assert.equal(catalogKey("u1", ["b", "a"]), catalogKey("u1", ["a", "b", "a"]));
  assert.notEqual(catalogKey("u1", ["a"]), catalogKey("u2", ["a"]));
  assert.notEqual(catalogKey("u1", ["a"]), catalogKey("u1", ["a", "b"]));
});

test("guarda y lee dentro del tiempo permitido", () => {
  const s = fakeStorage();
  assert.equal(writeCatalogCache(s, "k", { lessons: [1, 2] }, 1000), true);
  assert.deepEqual(readCatalogCache(s, "k", 1000 + CATALOG_TTL_MS), { lessons: [1, 2] });
});

test("vencido, inexistente o con hora futura devuelve null", () => {
  const s = fakeStorage();
  writeCatalogCache(s, "k", { a: 1 }, 1000);
  assert.equal(readCatalogCache(s, "k", 1000 + CATALOG_TTL_MS + 1), null);
  assert.equal(readCatalogCache(s, "otra", 1000), null);
  assert.equal(readCatalogCache(s, "k", 500), null);
});

test("datos dañados o con forma inválida se ignoran sin lanzar", () => {
  assert.equal(readCatalogCache(fakeStorage({ k: "{no es json" }), "k"), null);
  assert.equal(readCatalogCache(fakeStorage({ k: JSON.stringify({ t: "x", v: 1 }) }), "k"), null);
  assert.equal(readCatalogCache(fakeStorage({ k: JSON.stringify({ t: 1 }) }), "k", 2), null);
  assert.equal(readCatalogCache(null, "k"), null);
});

test("si el almacenamiento falla (lleno o bloqueado) no lanza", () => {
  const roto = {
    getItem: () => {
      throw new Error("bloqueado");
    },
    setItem: () => {
      throw new Error("lleno");
    },
  };
  assert.equal(writeCatalogCache(roto, "k", { a: 1 }), false);
  assert.equal(readCatalogCache(roto, "k"), null);
  assert.equal(writeCatalogCache(null, "k", { a: 1 }), false);
});
