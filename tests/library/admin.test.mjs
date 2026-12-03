import test from "node:test";
import assert from "node:assert/strict";
import {
  actionsFor,
  buildInsertRow,
  buildStoragePath,
  countByStatus,
  filterAdminResources,
  nextVersionLabel,
  rootIdFor,
  sanitizeFileName,
  slugify,
  validateFile,
  validateResourceForm,
} from "../../lib/library/admin.mjs";

const ok = {
  title: "Manual DECOM",
  description: "Guía de identidad visual.",
  categoryId: "c1",
  courseId: "",
  type: "document",
  versionLabel: "1.0",
  externalUrl: "",
  content: "",
  file: { name: "a.pdf", type: "application/pdf", size: 1000 },
};

test("slugify cumple el patrón de la base", () => {
  assert.equal(slugify("Diseño y comunicación"), "diseno-y-comunicacion");
  assert.equal(slugify("  Audio e IA!! "), "audio-e-ia");
  assert.match(slugify("Fotografía 2026"), /^[a-z0-9]+(-[a-z0-9]+)*$/);
  assert.equal(slugify("¿¿??"), "");
});
test("nombre de archivo seguro y ruta <distrito>/<recurso>/<archivo>", () => {
  assert.equal(sanitizeFileName("Manual de Identidad (v2).PDF"), "manual-de-identidad-v2.pdf");
  assert.equal(sanitizeFileName("../../etc/passwd"), "passwd");
  assert.equal(sanitizeFileName("C:\\fotos\\niño.png"), "nino.png");
  assert.equal(sanitizeFileName("???"), "archivo");
  assert.equal(buildStoragePath("d1", "r1", "Guía.pdf"), "d1/r1/guia.pdf");
  assert.ok(sanitizeFileName("x".repeat(200) + ".pdf").length <= 69);
});
test("archivos: tipo, vacío y tamaño", () => {
  assert.equal(validateFile(null), null);
  assert.equal(validateFile({ type: "application/pdf", size: 10 }), null);
  assert.match(validateFile({ type: "application/x-msdownload", size: 10 }), /no está permitido/);
  assert.match(validateFile({ type: "application/pdf", size: 0 }), /vacío/);
  assert.match(validateFile({ type: "application/pdf", size: 52428801 }), /50 MB/);
  assert.equal(validateFile({ type: "application/pdf", size: 52428800 }), null);
});
test("formulario: reglas de título, descripción, categoría, versión", () => {
  assert.equal(validateResourceForm(ok), null);
  assert.match(validateResourceForm({ ...ok, title: "ab" }), /título/);
  assert.match(validateResourceForm({ ...ok, description: "corta" }), /descripción/);
  assert.match(validateResourceForm({ ...ok, categoryId: "" }), /categoría/);
  assert.match(validateResourceForm({ ...ok, type: "otro" }), /tipo/);
  assert.match(validateResourceForm({ ...ok, versionLabel: " " }), /versión/);
  assert.match(validateResourceForm({ ...ok, versionLabel: "x".repeat(25) }), /versión/);
});
test("formulario: enlace exige URL http(s); los demás exigen archivo o texto", () => {
  const link = { ...ok, type: "link", file: null };
  assert.match(validateResourceForm({ ...link, externalUrl: "javascript:alert(1)" }), /http/);
  assert.match(validateResourceForm({ ...link, externalUrl: "" }), /http/);
  assert.equal(validateResourceForm({ ...link, externalUrl: "https://decom.org/x" }), null);
  const none = { ...ok, file: null, content: "  " };
  assert.match(validateResourceForm(none), /archivo o escribe el texto/);
  assert.equal(validateResourceForm({ ...none, content: "Texto de la lectura" }), null);
  assert.equal(validateResourceForm(none, { hasExistingPayload: true }), null);
  assert.match(
    validateResourceForm({
      ...ok,
      file: { name: "x.exe", type: "application/x-msdownload", size: 5 },
    }),
    /no está permitido/,
  );
});
test("fila de inserción: siempre borrador, con autor y sin campos ajenos al tipo", () => {
  const row = buildInsertRow({
    id: "r1",
    districtId: "d1",
    userId: "u1",
    form: { ...ok, title: " Manual " },
    storagePath: "d1/r1/a.pdf",
  });
  assert.equal(row.status, "draft");
  assert.equal(row.created_by, "u1");
  assert.equal(row.title, "Manual");
  assert.equal(row.storage_path, "d1/r1/a.pdf");
  assert.equal(row.mime_type, "application/pdf");
  assert.equal(row.external_url, null);
  assert.equal(row.course_id, null);
  const link = buildInsertRow({
    id: "r2",
    districtId: "d1",
    userId: "u1",
    form: { ...ok, type: "link", file: null, externalUrl: "https://a.co/x" },
  });
  assert.equal(link.external_url, "https://a.co/x");
  assert.equal(link.storage_path, null);
  assert.equal(link.uploaded_by, null);
  const text = buildInsertRow({
    id: "r3",
    districtId: "d1",
    userId: "u1",
    form: { ...ok, type: "reading", file: null, content: " Hola " },
  });
  assert.equal(text.content, "Hola");
  assert.equal(text.storage_path, null);
});
test("versiones: cuelgan del original y la etiqueta sube", () => {
  assert.equal(rootIdFor({ id: "a", version_parent_id: null }), "a");
  assert.equal(rootIdFor({ id: "b", version_parent_id: "a" }), "a");
  assert.equal(nextVersionLabel(["1.0"]), "1.1");
  assert.equal(nextVersionLabel(["1.0", "1.9", "1.10"]), "1.11");
  assert.equal(nextVersionLabel(["2.3", "1.7"]), "2.4");
  assert.equal(nextVersionLabel(["borrador"]), "2.0");
  assert.equal(nextVersionLabel([]), "2.0");
});
test("acciones por estado: lo publicado no se edita", () => {
  assert.deepEqual(actionsFor({ status: "draft" }), ["edit", "publish", "delete"]);
  assert.deepEqual(actionsFor({ status: "published" }), ["open", "new_version", "archive"]);
  assert.deepEqual(actionsFor({ status: "archived" }), ["open"]);
});
test("filtros y conteos", () => {
  const L = [
    {
      status: "draft",
      resource_type: "link",
      title: "Fotografía básica",
      description: "Intro a la luz",
      category_name: "Foto",
      course_title: null,
    },
    {
      status: "published",
      resource_type: "document",
      title: "Manual",
      description: "Identidad visual",
      category_name: "Marca",
      course_title: "Medios",
    },
    {
      status: "archived",
      resource_type: "document",
      title: "Viejo",
      description: "Obsoleto total",
      category_name: "Marca",
      course_title: null,
    },
  ];
  assert.equal(filterAdminResources(L, { query: "fotografia" }).length, 1);
  assert.equal(filterAdminResources(L, { query: "medios" }).length, 1);
  assert.equal(filterAdminResources(L, { status: "published" }).length, 1);
  assert.equal(filterAdminResources(L, { type: "document" }).length, 2);
  assert.equal(filterAdminResources(L, { type: "document", status: "archived" }).length, 1);
  assert.deepEqual(countByStatus(L), { total: 3, draft: 1, published: 1, archived: 1 });
});
