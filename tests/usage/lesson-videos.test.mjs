import test from "node:test";
import assert from "node:assert/strict";
import { lessonVideoEmbedUrl, personVideos, videoCount } from "../../lib/usage/lesson-videos.mjs";

test("la dirección usa el dominio sin cookies y activa los avisos del reproductor", () => {
  const url = new URL(lessonVideoEmbedUrl("https://youtu.be/FPjHFJGiDLE", "https://escuela.test"));
  assert.equal(url.host, "www.youtube-nocookie.com");
  assert.equal(url.pathname, "/embed/FPjHFJGiDLE");
  assert.equal(url.searchParams.get("enablejsapi"), "1");
  assert.equal(url.searchParams.get("origin"), "https://escuela.test");
});

test("lo que no es de YouTube no se incrusta", () => {
  assert.equal(lessonVideoEmbedUrl("https://ejemplo.test/v", "https://escuela.test"), "");
  assert.equal(lessonVideoEmbedUrl(null, "https://escuela.test"), "");
});

test("la lista de videos tolera datos incompletos", () => {
  assert.deepEqual(personVideos(null), []);
  const list = personVideos([
    { id: "a", course: "C", lesson: "L", started_at: "2026-12-23T10:00:00Z", finished_at: null },
    { id: "b" },
    null,
  ]);
  assert.equal(list.length, 1);
  assert.equal(list[0].finishedAt, null);
});

test("cuenta de videos", () => {
  assert.equal(videoCount(2, 119), "2 de 119");
  assert.equal(videoCount(undefined, null), "0 de 0");
});
