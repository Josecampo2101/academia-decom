import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const dir = new URL("../../supabase/migrations/", import.meta.url);
const files = readdirSync(dir)
  .filter((f) => f.endsWith(".sql"))
  .sort();

test("cada migración tiene versión de 14 dígitos, nombre válido y versión única", () => {
  const versions = new Set();
  for (const f of files) {
    assert.match(f, /^\d{14}_[a-z0-9_]+\.sql$/, f);
    const v = f.slice(0, 14);
    assert.ok(!versions.has(v), `versión repetida: ${v}`);
    versions.add(v);
  }
  assert.ok(files.length >= 66);
});

test("ninguna migración está vacía", () => {
  for (const f of files) {
    assert.ok(readFileSync(new URL(f, dir), "utf8").trim().length > 20, f);
  }
});

test("las 12 migraciones recuperadas de Supabase están en Git", () => {
  const recovered = [
    "20261114024357",
    "20261114024429",
    "20261114024510",
    "20261114114354",
    "20261114114554",
    "20261114115504",
    "20261114115614",
    "20261114122257",
    "20261114141624",
    "20261114141654",
    "20261114142250",
    "20261114144501",
  ];
  for (const v of recovered)
    assert.ok(
      files.some((f) => f.startsWith(v)),
      v,
    );
});
