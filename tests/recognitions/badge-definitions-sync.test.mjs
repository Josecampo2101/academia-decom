// Garantiza que las reglas guardadas en la base (migración T29) coinciden con el catálogo del motor.
// Si se cambia un umbral o puntos en el motor, hay que cambiarlo también en la migración (y viceversa).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { BADGE_CATALOG } from "../../lib/recognitions/engine.mjs";

function findMigration() {
  for (const dir of ["supabase/pending", "supabase/migrations"]) {
    const file = readdirSync(dir).find((name) => name.includes("student_badges"));
    if (file) return readFileSync(`${dir}/${file}`, "utf8");
  }
  throw new Error("No se encontró la migración de insignias guardadas");
}

test("las definiciones de insignias en la base coinciden con el catálogo del motor", () => {
  const sql = findMigration();
  const rows = [...sql.matchAll(/\(\s*'([a-z0-9-]+)',\s*'([A-Za-z]+)',\s*(\d+),\s*(\d+)\)/g)].map(
    (m) => ({ id: m[1], metric: m[2], target: Number(m[3]), points: Number(m[4]) }),
  );

  assert.equal(rows.length, BADGE_CATALOG.length, "misma cantidad de insignias");
  for (const badge of BADGE_CATALOG) {
    const row = rows.find((r) => r.id === badge.id);
    assert.ok(row, `falta en la base: ${badge.id}`);
    assert.equal(row.metric, badge.metric, `${badge.id}: métrica`);
    assert.equal(row.target, badge.target, `${badge.id}: umbral`);
    assert.equal(row.points, badge.points, `${badge.id}: puntos`);
  }
});
