import test from "node:test";
import assert from "node:assert/strict";
import {
  AUDIENCES,
  buildVideoRow,
  currentVideo,
  mustWatchOnboarding,
  nextPosition,
  onboardingProgress,
  pendingVideos,
  validateVideoForm,
} from "../../lib/onboarding/series.mjs";

const valid = {
  title: "Bienvenida",
  description: "",
  audience: "student",
  position: 1,
  youtubeUrl: "https://youtu.be/dQw4w9WgXcQ",
  status: "published",
};

test("las audiencias coinciden con la base de datos", () => {
  assert.deepEqual(Object.keys(AUDIENCES), ["student", "tutor", "coordinator"]);
});

test("validateVideoForm acepta un video correcto y explica cada error", () => {
  assert.equal(validateVideoForm(valid), "");
  assert.match(validateVideoForm({ ...valid, title: "ab" }), /título/);
  assert.match(validateVideoForm({ ...valid, description: "x".repeat(1001) }), /descripción/);
  assert.match(validateVideoForm({ ...valid, audience: "otro" }), /dirigido/);
  assert.match(validateVideoForm({ ...valid, position: 0 }), /orden/);
  assert.match(validateVideoForm({ ...valid, position: 1.5 }), /orden/);
  assert.match(validateVideoForm({ ...valid, youtubeUrl: "https://vimeo.com/1" }), /YouTube/);
  assert.match(
    validateVideoForm({ ...valid, youtubeUrl: "http://youtu.be/dQw4w9WgXcQ" }),
    /YouTube/,
  );
  assert.match(validateVideoForm({ ...valid, status: "x" }), /borrador/);
  assert.match(validateVideoForm(null), /título/);
});

test("buildVideoRow recorta textos y deja la descripción vacía como null", () => {
  const row = buildVideoRow(
    { ...valid, title: "  Bienvenida  ", position: "2" },
    { districtId: "d1", userId: "u1" },
  );
  assert.deepEqual(row, {
    district_id: "d1",
    audience: "student",
    position: 2,
    title: "Bienvenida",
    description: null,
    youtube_url: "https://youtu.be/dQw4w9WgXcQ",
    status: "published",
    created_by: "u1",
  });
});

test("nextPosition sigue el orden de cada audiencia", () => {
  const videos = [
    { audience: "student", position: 1 },
    { audience: "student", position: 3 },
    { audience: "tutor", position: 7 },
  ];
  assert.equal(nextPosition(videos, "student"), 4);
  assert.equal(nextPosition(videos, "tutor"), 8);
  assert.equal(nextPosition(videos, "coordinator"), 1);
  assert.equal(nextPosition([{ audience: "student", position: 200 }], "student"), 200);
});

test("el avance y el bloqueo dependen de los videos pendientes", () => {
  const list = [
    { id: "a", completed: true },
    { id: "b", completed: false },
    { id: "c", completed: false },
  ];
  assert.deepEqual(
    pendingVideos(list).map((v) => v.id),
    ["b", "c"],
  );
  assert.equal(currentVideo(list)?.id, "b");
  assert.deepEqual(onboardingProgress(list), { done: 1, total: 3, percent: 33, finished: false });
  assert.equal(mustWatchOnboarding(list), true);
});

test("sin videos publicados o con todo visto no se bloquea a nadie", () => {
  assert.equal(mustWatchOnboarding([]), false);
  assert.equal(mustWatchOnboarding(null), false);
  assert.equal(currentVideo([]), null);
  assert.deepEqual(onboardingProgress([]), { done: 0, total: 0, percent: 100, finished: true });
  assert.equal(mustWatchOnboarding([{ id: "a", completed: true }]), false);
});

test("la puerta solo redirige dentro del panel y deja libres bienvenida y ayuda", async () => {
  const { shouldRedirectToWelcome, WELCOME_PATH } = await import("../../lib/onboarding/gate.mjs");
  assert.equal(WELCOME_PATH, "/dashboard/bienvenida");
  for (const path of [
    "/dashboard",
    "/dashboard/",
    "/dashboard/estudiante",
    "/dashboard/estudiante/biblioteca",
    "/dashboard/administracion/induccion",
  ]) {
    assert.equal(shouldRedirectToWelcome(path), true, path);
  }
  for (const path of [
    "/dashboard/bienvenida",
    "/dashboard/bienvenida/",
    "/dashboard/ayuda",
    "/dashboard/ayuda/otra",
    "/",
    "/conexion",
    "/dashboardx",
    "",
    null,
  ]) {
    assert.equal(shouldRedirectToWelcome(path), false, String(path));
  }
});
