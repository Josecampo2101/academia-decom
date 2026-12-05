// La migración que registra la aceptación al crear el usuario debe usar la misma versión que la aplicación.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { CONSENT_VERSION } from "../../lib/consent/notice.mjs";

const FILE = "20270101000022_aceptacion_al_crear_usuario.sql";
const PATHS = [`supabase/pending/${FILE}`, `supabase/migrations/${FILE}`];

test("la versión de la migración coincide con CONSENT_VERSION", () => {
  const path = PATHS.find((candidate) => existsSync(candidate));
  assert.ok(path, "No se encontró la migración de aceptación al crear el usuario.");
  const sql = readFileSync(path, "utf8");
  assert.ok(
    sql.includes(`values (new.id, '${CONSENT_VERSION}')`),
    `La migración debe registrar la versión ${CONSENT_VERSION}.`,
  );
});
