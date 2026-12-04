import test from "node:test";
import assert from "node:assert/strict";
import {
  RESOURCE_TYPES,
  filterResources,
  formatFileSize,
  normalizeText,
  resourceOpenMode,
  safeExternalUrl,
  typeLabel,
  youtubeEmbedUrl,
  youtubeVideoId,
} from "../../lib/library/resources.mjs";

test("los ocho tipos de la base de datos tienen etiqueta en español", () => {
  for (const type of [
    "document",
    "guide",
    "template",
    "video",
    "audio",
    "link",
    "reading",
    "infographic",
  ]) {
    assert.ok(RESOURCE_TYPES[type], type);
  }
  assert.equal(typeLabel("guide"), "Guía");
  assert.equal(typeLabel("otro"), "Recurso");
});

test("safeExternalUrl solo acepta http y https", () => {
  assert.equal(safeExternalUrl("https://ipuc.org.co/recursos"), "https://ipuc.org.co/recursos");
  assert.equal(safeExternalUrl("  http://ejemplo.org "), "http://ejemplo.org/");
  assert.equal(safeExternalUrl("javascript:alert(1)"), "");
  assert.equal(safeExternalUrl("data:text/html,<script>"), "");
  assert.equal(safeExternalUrl("ftp://ejemplo.org/a"), "");
  assert.equal(safeExternalUrl("no es url"), "");
  assert.equal(safeExternalUrl(null), "");
});

test("resourceOpenMode decide cómo abrir cada recurso", () => {
  assert.equal(resourceOpenMode({ resource_type: "link", external_url: "https://a.org" }), "link");
  assert.equal(resourceOpenMode({ resource_type: "link", external_url: "javascript:x" }), "none");
  assert.equal(resourceOpenMode({ resource_type: "guide", storage_path: "d/a.pdf" }), "file");
  assert.equal(resourceOpenMode({ resource_type: "reading", content: "Texto" }), "text");
  assert.equal(resourceOpenMode({ resource_type: "reading", content: "   " }), "none");
  assert.equal(resourceOpenMode({}), "none");
});

test("normalizeText y filterResources ignoran tildes y mayúsculas", () => {
  assert.equal(normalizeText("  Fotografía Básica "), "fotografia basica");
  const items = [
    {
      title: "Fundamentos de fotografía",
      description: "Luz y encuadre",
      category_id: "c1",
      resource_type: "video",
    },
    {
      title: "Manual de identidad",
      description: "Uso del logo",
      category_id: "c2",
      resource_type: "guide",
    },
    {
      title: "Plantilla de nota",
      description: "Redacción informativa",
      category_id: "c1",
      resource_type: "template",
    },
  ];
  assert.equal(filterResources(items).length, 3);
  assert.deepEqual(
    filterResources(items, { query: "FOTOGRAFIA" }).map((i) => i.title),
    ["Fundamentos de fotografía"],
  );
  assert.equal(filterResources(items, { categoryId: "c1" }).length, 2);
  assert.equal(filterResources(items, { type: "guide" }).length, 1);
  assert.equal(
    filterResources(items, { categoryId: "c1", type: "template", query: "nota" }).length,
    1,
  );
  assert.equal(filterResources(items, { query: "inexistente" }).length, 0);
});

test("formatFileSize usa coma decimal y unidades", () => {
  assert.equal(formatFileSize(null), "");
  assert.equal(formatFileSize(0), "");
  assert.equal(formatFileSize(512), "512 B");
  assert.equal(formatFileSize(1536), "1,5 KB");
  assert.equal(formatFileSize(1024 * 1024), "1 MB");
  assert.equal(formatFileSize(5 * 1024 * 1024 + 300 * 1024), "5,3 MB");
});

test("youtubeEmbedUrl convierte los formatos de YouTube y rechaza lo demás", () => {
  const esperado = "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1";
  for (const url of [
    "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "https://youtube.com/watch?v=dQw4w9WgXcQ&t=30s",
    "https://m.youtube.com/watch?v=dQw4w9WgXcQ",
    "https://youtu.be/dQw4w9WgXcQ?si=abc",
    "https://www.youtube.com/embed/dQw4w9WgXcQ",
    "https://www.youtube.com/shorts/dQw4w9WgXcQ",
    "https://www.youtube.com/live/dQw4w9WgXcQ",
  ]) {
    assert.equal(youtubeEmbedUrl(url), esperado, url);
  }
  for (const url of [
    "http://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "https://www.youtube.com/watch?v=corto",
    "https://www.youtube.com/watch?v=dQw4w9WgXcQ%22onload=x",
    "https://www.youtube.com.evil.com/watch?v=dQw4w9WgXcQ",
    "https://evil.com/watch?v=dQw4w9WgXcQ",
    "https://vimeo.com/123456789",
    "https://www.youtube.com/@canal",
    "javascript:alert(1)",
    "",
    null,
  ]) {
    assert.equal(youtubeEmbedUrl(url), "", String(url));
  }
});

test("resourceOpenMode usa 'video' solo para enlaces de YouTube", () => {
  assert.equal(
    resourceOpenMode({ resource_type: "link", external_url: "https://youtu.be/dQw4w9WgXcQ" }),
    "video",
  );
  assert.equal(
    resourceOpenMode({ resource_type: "link", external_url: "https://example.com/a" }),
    "link",
  );
  assert.equal(
    resourceOpenMode({ resource_type: "document", external_url: "https://youtu.be/dQw4w9WgXcQ" }),
    "none",
  );
});

test("youtubeVideoId devuelve solo el identificador de 11 caracteres", () => {
  assert.equal(youtubeVideoId("https://youtu.be/dQw4w9WgXcQ?si=abc"), "dQw4w9WgXcQ");
  assert.equal(youtubeVideoId("https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3"), "dQw4w9WgXcQ");
  assert.equal(youtubeVideoId("https://www.youtube.com/@canal"), "");
  assert.equal(youtubeVideoId("http://youtu.be/dQw4w9WgXcQ"), "");
  assert.equal(youtubeVideoId(undefined), "");
});
