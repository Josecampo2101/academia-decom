import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Garantiza que la auditoría de permisos siga siendo SOLO LECTURA (nadie le cuela un cambio).
const sql = readFileSync(
  new URL("../../supabase/audits/permissions-audit.sql", import.meta.url),
  "utf8",
);
const code = sql
  .split("\n")
  .filter((l) => !l.trim().startsWith("--"))
  .join("\n")
  .toLowerCase();

test("la auditoría de permisos no contiene instrucciones que modifiquen la base", () => {
  for (const word of [
    "insert ",
    "update ",
    "delete ",
    "drop ",
    "alter ",
    "create ",
    "grant ",
    "revoke ",
    "truncate ",
  ]) {
    assert.ok(!code.includes(word), `no debe contener «${word.trim()}»`);
  }
  assert.match(code, /^\s*select /);
});

test("cubre los seis chequeos documentados", () => {
  for (const name of [
    "rls_off",
    "rls_no_policy",
    "policy_for_anon_or_public",
    "definer_without_search_path",
    "anon_can_execute_public_fn",
    "anon_table_grant",
  ]) {
    assert.ok(code.includes(`'${name}'`), name);
  }
});
