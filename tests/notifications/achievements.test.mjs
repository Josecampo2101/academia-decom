// T64: pruebas de la lógica de avisos de logros (sin navegador ni base de datos).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import {
  badgeVisualFor,
  isMilestone,
  markLocally,
  mergeNotifications,
  pendingToShow,
  relativeTime,
  splitPending,
  unreadCount,
  unreadLabel,
} from "../../lib/notifications/achievements.ts";
import { BADGE_CATALOG } from "../../lib/recognitions/engine.mjs";

function aviso(id, kind, created_at, extra = {}) {
  return {
    id,
    kind,
    title: `Aviso ${id}`,
    body: null,
    link: null,
    payload: {},
    created_at,
    shown_at: null,
    read_at: null,
    ...extra,
  };
}

test("los avisos pendientes salen en el orden en que ocurrieron", () => {
  const items = [
    aviso("b", "lesson_completed", "2026-12-07T10:05:00Z"),
    aviso("a", "lesson_completed", "2026-12-07T10:00:00Z"),
    aviso("c", "lesson_completed", "2026-12-07T09:00:00Z", { shown_at: "2026-12-07T09:01:00Z" }),
  ];
  assert.deepEqual(
    pendingToShow(items).map((item) => item.id),
    ["a", "b"],
  );
});

test("las insignias van a la ventana y lo demás a los avisos pequeños", () => {
  const items = [
    aviso("1", "lesson_completed", "2026-12-07T10:00:00Z"),
    aviso("2", "badge_earned", "2026-12-07T10:00:01Z", { payload: { badge_id: "first-lesson" } }),
    aviso("3", "activity_graded", "2026-12-07T10:00:02Z"),
    aviso("4", "badge_earned", "2026-12-07T10:00:03Z", { shown_at: "2026-12-07T10:01:00Z" }),
  ];
  const { badges, toasts } = splitPending(items);
  assert.deepEqual(
    badges.map((item) => item.id),
    ["2"],
  );
  assert.deepEqual(
    toasts.map((item) => item.id),
    ["1", "3"],
  );
});

test("el globo de la campana cuenta lo no leído y se limita a 9+", () => {
  assert.equal(unreadLabel([]), "");
  const pocos = [aviso("1", "lesson_completed", "2026-12-07T10:00:00Z")];
  assert.equal(unreadLabel(pocos), "1");
  const muchos = Array.from({ length: 12 }, (_, i) =>
    aviso(String(i), "lesson_completed", `2026-12-07T10:${String(i).padStart(2, "0")}:00Z`),
  );
  assert.equal(unreadLabel(muchos), "9+");
  assert.equal(unreadCount(muchos), 12);
  const leidos = muchos.map((item) => ({ ...item, read_at: "2026-12-07T11:00:00Z" }));
  assert.equal(unreadLabel(leidos), "");
});

test("la insignia del aviso usa el catálogo; si no la conoce, muestra una genérica", () => {
  const conocida = badgeVisualFor({ payload: { badge_id: "first-lesson" }, body: null });
  assert.equal(conocida.title, "Primera lección");
  assert.equal(conocida.tier, "bronze");
  const desconocida = badgeVisualFor({ payload: { badge_id: "no-existe" }, body: "Texto" });
  assert.equal(desconocida.title, "Insignia nueva");
  assert.equal(desconocida.description, "Texto");
});

test("unir avisos no duplica y deja el más nuevo primero, con límite", () => {
  const actuales = [aviso("1", "lesson_completed", "2026-12-07T10:00:00Z")];
  const nuevos = [
    aviso("1", "lesson_completed", "2026-12-07T10:00:00Z", { read_at: "2026-12-07T10:10:00Z" }),
    aviso("2", "activity_submitted", "2026-12-07T10:05:00Z"),
  ];
  const unidos = mergeNotifications(actuales, nuevos);
  assert.deepEqual(
    unidos.map((item) => item.id),
    ["2", "1"],
  );
  assert.equal(unidos[1].read_at, "2026-12-07T10:10:00Z");
  assert.equal(mergeNotifications(actuales, nuevos, 1).length, 1);
});

test("marcar leído también lo da por visto; marcar visto no lo da por leído", () => {
  const items = [
    aviso("1", "lesson_completed", "2026-12-07T10:00:00Z"),
    aviso("2", "lesson_completed", "2026-12-07T10:01:00Z"),
  ];
  const vistos = markLocally(items, ["1"], "shown_at", "2026-12-07T12:00:00Z");
  assert.equal(vistos[0].shown_at, "2026-12-07T12:00:00Z");
  assert.equal(vistos[0].read_at, null);
  assert.equal(vistos[1].shown_at, null);
  const leidos = markLocally(items, null, "read_at", "2026-12-07T12:00:00Z");
  assert.ok(leidos.every((item) => item.read_at && item.shown_at));
});

test("tiempo relativo en español", () => {
  const now = new Date("2026-12-07T12:00:00Z");
  assert.equal(relativeTime("2026-12-07T11:59:30Z", now), "Hace un momento");
  assert.equal(relativeTime("2026-12-07T11:55:00Z", now), "Hace 5 min");
  assert.equal(relativeTime("2026-12-07T09:00:00Z", now), "Hace 3 h");
  assert.equal(relativeTime("2026-12-06T10:00:00Z", now), "Ayer");
  assert.equal(relativeTime("2026-12-03T12:00:00Z", now), "Hace 4 días");
  assert.equal(relativeTime("no es fecha", now), "");
});

test("los logros grandes se distinguen de los avisos de rutina", () => {
  assert.equal(isMilestone("level_completed"), true);
  assert.equal(isMilestone("lesson_completed"), false);
});

test("los nombres de insignias en la migración 30 coinciden con el catálogo", () => {
  // Vive en supabase/pending hasta aplicarse en producción; después pasa a supabase/migrations.
  // Los nombres de las insignias de T28 están en la migración «insignias_del_programa».
  let sql = "";
  for (const dir of ["supabase/pending", "supabase/migrations"]) {
    for (const name of readdirSync(dir)) {
      if (name.includes("notificaciones_de_logros") || name.includes("insignias_del_programa")) {
        sql += readFileSync(`${dir}/${name}`, "utf8") + "\n";
      }
    }
  }
  assert.ok(sql, "falta la migración de avisos de logros");
  const rows = [...sql.matchAll(/\(\s*'([a-z0-9-]+)',\s*'([^']+)'\s*\)/g)].map((m) => ({
    id: m[1],
    title: m[2],
  }));
  assert.equal(rows.length, BADGE_CATALOG.length, "misma cantidad de insignias");
  for (const badge of BADGE_CATALOG) {
    const row = rows.find((r) => r.id === badge.id);
    assert.ok(row, `falta el nombre en la base: ${badge.id}`);
    assert.equal(row.title, badge.title, `${badge.id}: nombre`);
  }
});
