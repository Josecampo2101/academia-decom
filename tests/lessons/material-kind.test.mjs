import test from "node:test";
import assert from "node:assert/strict";
import { materialDisplayKind } from "../../lib/lessons/material-kind.mjs";

test("un video de YouTube se reproduce dentro de la lección", () => {
  assert.equal(
    materialDisplayKind({ material_type: "video", external_url: "https://youtu.be/dQw4w9WgXcQ" }),
    "youtube",
  );
});

test("un enlace que no es YouTube se abre aparte", () => {
  assert.equal(
    materialDisplayKind({ material_type: "video", external_url: "https://example.com/v" }),
    "other",
  );
});

test("los archivos de video, audio e imagen se muestran dentro", () => {
  assert.equal(materialDisplayKind({ material_type: "video", storage_path: "a/b/c.mp4" }), "video");
  assert.equal(materialDisplayKind({ material_type: "audio", storage_path: "a/b/c.mp3" }), "audio");
  assert.equal(
    materialDisplayKind({ material_type: "infographic", storage_path: "a/b/c.png" }),
    "image",
  );
  assert.equal(materialDisplayKind({ material_type: "image", storage_path: "a/b/c.png" }), "image");
});

test("PDF, documentos y otros siguen con el botón de abrir", () => {
  assert.equal(materialDisplayKind({ material_type: "pdf", storage_path: "a/b/c.pdf" }), "other");
  assert.equal(materialDisplayKind({ material_type: "lesson_text" }), "other");
});
