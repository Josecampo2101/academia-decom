// Garantiza que las reglas guardadas en la base (migración T29) coinciden con el catálogo del motor.
// Si se cambia un umbral o puntos en el motor, hay que cambiarlo también en la migración (y viceversa).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { BADGE_CATALOG } from "../../lib/recognitions/engine.mjs";

// T29 creó las 14 primeras; T28 (migración «insignias_del_programa») agregó las demás.
function findMigration() {
  const parts = [];
  for (const dir of ["supabase/pending", "supabase/migrations"]) {
    for (const name of readdirSync(dir)) {
      if (name.includes("student_badges") || name.includes("insignias_del_programa")) {
        parts.push(readFileSync(`${dir}/${name}`, "utf8"));
      }
    }
  }
  if (!parts.length) throw new Error("No se encontró la migración de insignias guardadas");
  return parts.join("\n");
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
