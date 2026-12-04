"use client";

import { StatusScreen } from "@/components/ui/StatusScreen";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { friendlyError } from "@/lib/errors/friendly-error.mjs";
import { RESOURCE_TYPES, safeExternalUrl, typeLabel } from "@/lib/library/resources.mjs";
import {
  ALLOWED_MIME,
  STATUS_LABELS,
  actionsFor,
  buildInsertRow,
  buildStoragePath,
  countByStatus,
  filterAdminResources,
  nextVersionLabel,
  rootIdFor,
  slugify,
  validateResourceForm,
} from "@/lib/library/admin.mjs";

const BUCKET = "academic-library-resources";

type AccessState = "checking" | "allowed" | "denied" | "error";
type District = { id: string; name: string };
type Category = { id: string; name: string };
type CourseOption = { id: string; title: string };
type Resource = {
  id: string;
  title: string;
  description: string;
  resource_type: string;
  version_label: string;
  version_parent_id: string | null;
  status: "draft" | "published" | "archived";
  category_id: string;
  course_id: string | null;
  storage_path: string | null;
  external_url: string | null;
  content: string | null;
  mime_type: string | null;
  size_bytes: number | null;
  published_at: string | null;
  updated_at: string;
  category_name: string;
  course_title: string | null;
};
type FormMode =
  | { kind: "create" }
  | { kind: "edit"; resource: Resource }
  | { kind: "version"; resource: Resource };
type FormState = {
  title: string;
  description: string;
  categoryId: string;
  courseId: string;
  type: string;
  versionLabel: string;
  externalUrl: string;
  content: string;
  file: File | null;
};

const emptyForm: FormState = {
  title: "",
  description: "",
  categoryId: "",
  courseId: "",
  type: "document",
  versionLabel: "1.0",
  externalUrl: "",
  content: "",
  file: null,
};

const fieldClass =
  "mt-2 w-full rounded-xl border border-line bg-surface px-3 py-3 text-sm outline-none focus:border-decom-blue";

export default function LibraryAdministrationPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient() as unknown as SupabaseClient, []);
  const [access, setAccess] = useState<AccessState>("checking");
  const [userId, setUserId] = useState("");
  const [districts, setDistricts] = useState<District[]>([]);
  const [districtId, setDistrictId] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [courses, setCourses] = useState<CourseOption[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [noticeError, setNoticeError] = useState(false);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [mode, setMode] = useState<FormMode | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [formKey, setFormKey] = useState(0);
  const [formError, setFormError] = useState("");
  const [newCategory, setNewCategory] = useState("");

  const say = useCallback((text: string, isError = false) => {
    setNotice(text);
    setNoticeError(isError);
  }, []);

  // 1. Acceso: administración nacional o editor académico; distritos según su asignación.
  useEffect(() => {
    let active = true;
    async function verifyAccess() {
      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();
        if (!active) return;
        if (authError || !user) {
          router.replace("/conexion");
          return;
        }
        setUserId(user.id);
        const { data: assignments, error: assignmentError } = await supabase
          .from("user_role_assignments")
          .select("role_id, district_id")
          .eq("user_id", user.id);
        if (assignmentError) throw assignmentError;
        const ids = [...new Set((assignments ?? []).map((item) => item.role_id))];
        if (!ids.length) {
          if (active) setAccess("denied");
          return;
        }
        const { data: roles, error: rolesError } = await supabase
          .from("roles")
          .select("id, role_key")
          .in("id", ids);
        if (rolesError) throw rolesError;
        const keyById = new Map((roles ?? []).map((r) => [r.id, r.role_key]));
        const national = (assignments ?? []).some(
          (a) => keyById.get(a.role_id) === "national_admin",
        );
        const editorDistricts = [
          ...new Set(
            (assignments ?? [])
              .filter((a) => keyById.get(a.role_id) === "academic_editor" && a.district_id)
              .map((a) => a.district_id as string),
          ),
        ];
        if (!national && !editorDistricts.length) {
          if (active) setAccess("denied");
          return;
        }
        let districtQuery = supabase
          .from("districts")
          .select("id, name")
          .eq("status", "active")
          .order("name");
        if (!national) districtQuery = districtQuery.in("id", editorDistricts);
        const { data: districtRows, error: districtError } = await districtQuery;
        if (districtError) throw districtError;
        if (!active) return;
        const list = (districtRows ?? []) as District[];
        setDistricts(list);
        setDistrictId(list[0]?.id ?? "");
        setAccess("allowed");
      } catch (error) {
        console.error("Error verificando acceso a la biblioteca:", error);
        if (active) setAccess("error");
      }
    }
    void Promise.resolve().then(verifyAccess);
    return () => {
      active = false;
    };
  }, [router, supabase]);

  // 2. Datos del distrito elegido.
  const loadData = useCallback(
    async (id: string) => {
      if (!id) return;
      setLoadingData(true);
      try {
        const [catRes, courseRes, resRes] = await Promise.all([
          supabase
            .from("academic_library_categories")
            .select("id, name")
            .eq("district_id", id)
            .order("name"),
          supabase.from("courses").select("id, title").eq("district_id", id).order("title"),
          supabase
            .from("academic_library_resources")
            .select(
              "id, title, description, resource_type, version_label, version_parent_id, status, category_id, course_id, storage_path, external_url, content, mime_type, size_bytes, published_at, updated_at",
            )
            .eq("district_id", id)
            .order("updated_at", { ascending: false })
            .limit(500),
        ]);
        if (catRes.error) throw catRes.error;
        if (courseRes.error) throw courseRes.error;
        if (resRes.error) throw resRes.error;
        const cats = (catRes.data ?? []) as Category[];
        const crs = (courseRes.data ?? []) as CourseOption[];
        const catName = new Map(cats.map((c) => [c.id, c.name]));
        const courseName = new Map(crs.map((c) => [c.id, c.title]));
        setCategories(cats);
        setCourses(crs);
        setResources(
          ((resRes.data ?? []) as Omit<Resource, "category_name" | "course_title">[]).map((r) => ({
            ...r,
            category_name: catName.get(r.category_id) ?? "Sin categoría",
            course_title: r.course_id ? (courseName.get(r.course_id) ?? "Curso") : null,
          })),
        );
      } catch (error) {
        console.error("Error cargando la biblioteca:", error);
        say(friendlyError(error, "No fue posible cargar la biblioteca."), true);
      } finally {
        setLoadingData(false);
      }
    },
    [supabase, say],
  );

  useEffect(() => {
    if (access === "allowed" && districtId) void Promise.resolve().then(() => loadData(districtId));
  }, [access, districtId, loadData]);

  const counts = useMemo(() => countByStatus(resources), [resources]);
  const visible = useMemo(
    () => filterAdminResources(resources, { query, status: statusFilter, type: typeFilter }),
    [resources, query, statusFilter, typeFilter],
  );

  function openCreate() {
    setMode({ kind: "create" });
    setForm({ ...emptyForm, categoryId: categories[0]?.id ?? "" });
    setFormKey((k) => k + 1);
    setFormError("");
    setNotice("");
  }
  function openEdit(resource: Resource) {
    setMode({ kind: "edit", resource });
    setForm({
      title: resource.title,
      description: resource.description,
      categoryId: resource.category_id,
      courseId: resource.course_id ?? "",
      type: resource.resource_type,
      versionLabel: resource.version_label,
      externalUrl: resource.external_url ?? "",
      content: resource.content ?? "",
      file: null,
    });
    setFormKey((k) => k + 1);
    setFormError("");
    setNotice("");
  }
  function openVersion(resource: Resource) {
    const root = rootIdFor(resource);
    const labels = resources
      .filter((r) => r.id === root || r.version_parent_id === root)
      .map((r) => r.version_label);
    setMode({ kind: "version", resource });
    setForm({
      title: resource.title,
      description: resource.description,
      categoryId: resource.category_id,
      courseId: resource.course_id ?? "",
      type: resource.resource_type,
      versionLabel: nextVersionLabel(labels),
      externalUrl: resource.external_url ?? "",
      content: resource.resource_type === "link" ? "" : (resource.content ?? ""),
      file: null,
    });
    setFormKey((k) => k + 1);
    setFormError("");
    setNotice("");
  }
  function closeForm() {
    setMode(null);
    setFormError("");
  }

  async function createCategory() {
    const name = newCategory.trim();
    const slug = slugify(name);
    if (name.length < 2 || name.length > 100 || !slug) {
      setFormError("El nombre de la categoría debe tener entre 2 y 100 caracteres.");
      return;
    }
    setBusy(true);
    setFormError("");
    try {
      const { data, error } = await supabase
        .from("academic_library_categories")
        .insert({ district_id: districtId, name, slug, created_by: userId })
        .select("id")
        .single();
      if (error) throw error;
      setNewCategory("");
      await loadData(districtId);
      setForm((f) => ({ ...f, categoryId: data.id }));
    } catch (error) {
      setFormError(friendlyError(error, "No fue posible crear la categoría."));
    } finally {
      setBusy(false);
    }
  }

  async function submitForm() {
    if (!mode) return;
    const hasExistingPayload =
      mode.kind === "edit" && Boolean(mode.resource.storage_path || mode.resource.content);
    const problem = validateResourceForm(form, { hasExistingPayload });
    if (problem) {
      setFormError(problem);
      return;
    }
    setBusy(true);
    setFormError("");
    let uploadedPath = "";
    try {
      if (mode.kind === "edit") {
        const r = mode.resource;
        const isLink = r.resource_type === "link";
        const patch: Record<string, unknown> = {
          title: form.title.trim(),
          description: form.description.trim(),
          category_id: form.categoryId,
          course_id: form.courseId || null,
          version_label: form.versionLabel.trim(),
        };
        if (isLink) patch.external_url = safeExternalUrl(form.externalUrl);
        else patch.content = form.content.trim() || null;
        if (!isLink && form.file) {
          uploadedPath = buildStoragePath(districtId, r.id, form.file.name);
          const { error: upError } = await supabase.storage
            .from(BUCKET)
            .upload(uploadedPath, form.file, { contentType: form.file.type, upsert: true });
          if (upError) throw upError;
          patch.storage_path = uploadedPath;
          patch.mime_type = form.file.type;
          patch.size_bytes = form.file.size;
          patch.uploaded_by = userId;
        }
        const { error } = await supabase
          .from("academic_library_resources")
          .update(patch)
          .eq("id", r.id)
          .eq("status", "draft");
        if (error) throw error;
        if (uploadedPath && r.storage_path && r.storage_path !== uploadedPath)
          await supabase.storage.from(BUCKET).remove([r.storage_path]);
        say("Borrador actualizado.");
      } else {
        const id = crypto.randomUUID();
        const storagePath =
          form.type !== "link" && form.file
            ? buildStoragePath(districtId, id, form.file.name)
            : null;
        const parent = mode.kind === "version" ? mode.resource : null;
        const row = buildInsertRow({
          id,
          districtId,
          userId,
          form: { ...form, versionParentId: parent ? rootIdFor(parent) : "" } as never,
          storagePath,
        });
        const { error } = await supabase.from("academic_library_resources").insert(row);
        if (error) throw error;
        if (storagePath && form.file) {
          const { error: upError } = await supabase.storage
            .from(BUCKET)
            .upload(storagePath, form.file, { contentType: form.file.type, upsert: false });
          if (upError) {
            // Sin archivo el borrador no sirve: se retira para no dejar registros vacíos.
            await supabase
              .from("academic_library_resources")
              .delete()
              .eq("id", id)
              .eq("status", "draft");
            throw upError;
          }
        }
        say(
          mode.kind === "version"
            ? "Versión nueva creada como borrador. Publícala cuando esté lista."
            : "Recurso guardado como borrador. Publícalo cuando esté listo.",
        );
      }
      setMode(null);
      await loadData(districtId);
    } catch (error) {
      console.error("Error guardando el recurso:", error);
      setFormError(friendlyError(error, "No fue posible guardar el recurso."));
    } finally {
      setBusy(false);
    }
  }

  async function setStatus(resource: Resource, status: "published" | "archived") {
    const question =
      status === "published"
        ? `¿Publicar "${resource.title}"? Una vez publicado ya no se podrá modificar; los cambios se harán con una versión nueva.`
        : `¿Archivar "${resource.title}"? Dejará de verse en la biblioteca de los estudiantes.`;
    if (!window.confirm(question)) return;
    setBusy(true);
    setNotice("");
    try {
      const { error } = await supabase
        .from("academic_library_resources")
        .update({ status })
        .eq("id", resource.id)
        .eq("status", status === "published" ? "draft" : "published");
      if (error) throw error;
      say(status === "published" ? "Recurso publicado." : "Recurso archivado.");
      await loadData(districtId);
    } catch (error) {
      say(friendlyError(error, "No fue posible cambiar el estado del recurso."), true);
    } finally {
      setBusy(false);
    }
  }

  async function removeDraft(resource: Resource) {
    if (
      !window.confirm(
        `¿Eliminar el borrador "${resource.title}"? Esta acción no se puede deshacer.`,
      )
    )
      return;
    setBusy(true);
    setNotice("");
    try {
      // El archivo se retira primero: su permiso depende de que el borrador aún exista.
      if (resource.storage_path) {
        const { error: rmError } = await supabase.storage
          .from(BUCKET)
          .remove([resource.storage_path]);
        if (rmError) throw rmError;
      }
      const { error } = await supabase
        .from("academic_library_resources")
        .delete()
        .eq("id", resource.id)
        .eq("status", "draft");
      if (error) throw error;
      say("Borrador eliminado.");
      await loadData(districtId);
    } catch (error) {
      say(friendlyError(error, "No fue posible eliminar el borrador."), true);
    } finally {
      setBusy(false);
    }
  }

  async function openResource(resource: Resource) {
    setNotice("");
    if (resource.resource_type === "link") {
      const url = safeExternalUrl(resource.external_url ?? "");
      if (url) window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    if (!resource.storage_path) return;
    try {
      const { data, error } = await supabase.storage
        .from(BUCKET)
        .createSignedUrl(resource.storage_path, 300);
      if (error) throw error;
      window.open(data.signedUrl, "_blank", "noopener,noreferrer");
    } catch (error) {
      say(friendlyError(error, "No fue posible abrir el archivo."), true);
    }
  }

  if (access === "checking")
    return (
      <main id="contenido" className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-fg">Verificando permisos editoriales...</p>
      </main>
    );
  if (access !== "allowed")
    return (
      <StatusScreen
        title={access === "error" ? "No pudimos validar tus permisos" : "Acceso restringido"}
        message="La administración de la Biblioteca está disponible para Administración nacional y Editores académicos."
        actionLabel="Volver al panel"
        onAction={() => router.push("/dashboard")}
      />
    );

  const isLinkType = form.type === "link";

  return (
    <main id="contenido" className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-7xl space-y-7 px-5 py-7 md:px-8 md:py-9">
        <button
          type="button"
          onClick={() => router.push("/dashboard")}
          className="rounded-xl border border-line px-4 py-2.5 text-xs font-semibold text-muted-fg"
        >
          ← Panel principal
        </button>
        <section className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-decom-teal-text">
              Gestión de contenidos
            </p>
            <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">Biblioteca académica</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-fg">
              Crea recursos como borrador, publícalos para los estudiantes y, si hay que
              corregirlos, sube una versión nueva: lo publicado no se modifica.
            </p>
          </div>
          <div className="flex flex-wrap items-end gap-3">
            {districts.length > 1 && (
              <label className="text-xs font-semibold text-muted-fg">
                Distrito
                <select
                  value={districtId}
                  onChange={(e) => {
                    setDistrictId(e.target.value);
                    setMode(null);
                  }}
                  className="mt-1 block rounded-xl border border-line bg-surface px-3 py-2.5 text-sm"
                >
                  {districts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <button
              type="button"
              onClick={openCreate}
              disabled={busy || !districtId}
              className="rounded-xl bg-decom-blue px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-decom-blue-hover disabled:opacity-50"
            >
              ＋ Nuevo recurso
            </button>
          </div>
        </section>
        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Recursos en catálogo", counts.total, ""],
            ["Publicados", counts.published, "text-teal-700"],
            ["Borradores", counts.draft, "text-amber-700"],
            ["Archivados", counts.archived, "text-muted-fg"],
          ].map(([label, value, tone]) => (
            <article key={String(label)} className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-xs font-semibold text-muted-fg">{label}</p>
              <p className={`mt-2 text-3xl font-extrabold ${tone}`}>{value}</p>
            </article>
          ))}
        </section>
        {notice && (
          <div
            role={noticeError ? "alert" : "status"}
            className={`rounded-xl border px-4 py-3 text-sm ${noticeError ? "border-red-200 bg-red-50 text-red-700" : "border-teal-200 bg-teal-50 text-teal-800"}`}
          >
            {notice}
          </div>
        )}

        {mode && (
          <section
            aria-label="Formulario de recurso"
            className="rounded-3xl border border-line bg-surface p-5 shadow-sm md:p-6"
          >
            <h2 className="text-lg font-bold">
              {mode.kind === "create" && "Nuevo recurso"}
              {mode.kind === "edit" && "Editar borrador"}
              {mode.kind === "version" && `Nueva versión de “${mode.resource.title}”`}
            </h2>
            {mode.kind === "version" && (
              <p className="mt-1 text-xs text-muted-fg">
                La versión nueva conserva la categoría del original. Sube el archivo o texto
                actualizado.
              </p>
            )}
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-semibold md:col-span-2">
                Título
                <input
                  value={form.title}
                  maxLength={180}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className={fieldClass}
                />
              </label>
              <label className="block text-sm font-semibold md:col-span-2">
                Descripción
                <textarea
                  value={form.description}
                  maxLength={2000}
                  rows={3}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className={fieldClass}
                />
              </label>
              <div className="block text-sm font-semibold">
                <label htmlFor="res-category">Categoría</label>
                <select
                  id="res-category"
                  value={form.categoryId}
                  disabled={mode.kind === "version"}
                  onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  className={fieldClass}
                >
                  <option value="">Elige una categoría</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                {mode.kind !== "version" && (
                  <div className="mt-2 flex gap-2">
                    <input
                      aria-label="Nueva categoría"
                      value={newCategory}
                      maxLength={100}
                      placeholder="¿No está? Crea una categoría"
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full rounded-xl border border-line bg-surface px-3 py-2 text-xs font-normal"
                    />
                    <button
                      type="button"
                      disabled={busy || !newCategory.trim()}
                      onClick={() => void createCategory()}
                      className="shrink-0 rounded-xl border border-line px-3 py-2 text-xs font-semibold disabled:opacity-50"
                    >
                      Crear
                    </button>
                  </div>
                )}
              </div>
              <label className="block text-sm font-semibold">
                Curso (opcional)
                <select
                  value={form.courseId}
                  onChange={(e) => setForm({ ...form, courseId: e.target.value })}
                  className={fieldClass}
                >
                  <option value="">General (todos los estudiantes del distrito)</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      Solo matriculados en: {c.title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-semibold">
                Tipo
                <select
                  value={form.type}
                  disabled={mode.kind !== "create"}
                  onChange={(e) => setForm({ ...form, type: e.target.value, file: null })}
                  className={fieldClass}
                >
                  {Object.entries(RESOURCE_TYPES).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label as string}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-semibold">
                Versión
                <input
                  value={form.versionLabel}
                  maxLength={24}
                  onChange={(e) => setForm({ ...form, versionLabel: e.target.value })}
                  className={fieldClass}
                />
              </label>
              {isLinkType ? (
                <label className="block text-sm font-semibold md:col-span-2">
                  Dirección del enlace
                  <input
                    value={form.externalUrl}
                    placeholder="https://..."
                    onChange={(e) => setForm({ ...form, externalUrl: e.target.value })}
                    className={fieldClass}
                  />
                  <span className="mt-1 block text-xs font-normal text-muted-fg">
                    Para un video, pega el enlace de YouTube (publícalo como «No listado»): el
                    estudiante lo reproduce dentro de la plataforma.
                  </span>
                </label>
              ) : (
                <>
                  <label className="block text-sm font-semibold md:col-span-2">
                    Archivo (hasta 50 MB){" "}
                    {mode.kind === "edit" && mode.resource.storage_path && (
                      <span className="font-normal text-muted-fg">
                        — ya tiene uno; sube otro solo para reemplazarlo
                      </span>
                    )}
                    <input
                      key={formKey}
                      type="file"
                      accept={ALLOWED_MIME.join(",")}
                      onChange={(e) => setForm({ ...form, file: e.target.files?.[0] ?? null })}
                      className={fieldClass}
                    />
                  </label>
                  <label className="block text-sm font-semibold md:col-span-2">
                    …o texto del recurso (si no subes archivo)
                    <textarea
                      value={form.content}
                      rows={5}
                      onChange={(e) => setForm({ ...form, content: e.target.value })}
                      className={fieldClass}
                    />
                  </label>
                </>
              )}
            </div>
            {formError && (
              <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
                {formError}
              </p>
            )}
            <div className="mt-5 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={closeForm}
                disabled={busy}
                className="rounded-xl border border-line px-4 py-2.5 text-sm font-semibold"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => void submitForm()}
                disabled={busy}
                className="rounded-xl bg-decom-blue px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50"
              >
                {busy
                  ? "Guardando…"
                  : mode.kind === "edit"
                    ? "Guardar cambios"
                    : "Guardar como borrador"}
              </button>
            </div>
          </section>
        )}

        <section className="rounded-3xl border border-line bg-surface p-5 shadow-sm md:p-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <label className="min-w-0 flex-1">
              <span className="sr-only">Buscar recursos</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por título, descripción, categoría o curso"
                className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm"
              />
            </label>
            <select
              aria-label="Filtrar por estado"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-line bg-surface px-3 py-3 text-sm"
            >
              <option value="all">Todos los estados</option>
              {Object.entries(STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label as string}
                </option>
              ))}
            </select>
            <select
              aria-label="Filtrar por tipo"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-xl border border-line bg-surface px-3 py-3 text-sm"
            >
              <option value="all">Todos los tipos</option>
              {Object.entries(RESOURCE_TYPES).map(([value, label]) => (
                <option key={value} value={value}>
                  {label as string}
                </option>
              ))}
            </select>
          </div>

          {loadingData ? (
            <p className="mt-6 text-sm text-muted-fg">Cargando recursos…</p>
          ) : visible.length === 0 ? (
            <p className="mt-6 rounded-xl border border-dashed border-line px-5 py-10 text-center text-sm text-muted-fg">
              {resources.length === 0
                ? "Todavía no hay recursos en este distrito. Crea el primero con “Nuevo recurso”."
                : "Ningún recurso coincide con los filtros."}
            </p>
          ) : (
            <ul className="mt-5 space-y-3">
              {visible.map((r) => {
                const actions = actionsFor(r) as string[];
                return (
                  <li key={r.id} className="rounded-2xl border border-line p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-bold">{r.title}</h3>
                        <p className="mt-1 text-sm text-muted-fg">{r.description}</p>
                        <p className="mt-2 text-xs text-muted-fg">
                          {typeLabel(r.resource_type)} · {r.category_name} ·{" "}
                          {r.course_title ? `Curso: ${r.course_title}` : "General"} · v
                          {r.version_label}
                          {r.version_parent_id ? " (versión nueva)" : ""}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          r.status === "published"
                            ? "bg-teal-50 text-teal-800"
                            : r.status === "draft"
                              ? "bg-amber-50 text-amber-800"
                              : "bg-surface-muted text-muted-fg"
                        }`}
                      >
                        {STATUS_LABELS[r.status]}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {actions.includes("open") && (r.storage_path || r.external_url) && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void openResource(r)}
                          className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold disabled:opacity-50"
                        >
                          {r.resource_type === "link" ? "Abrir enlace" : "Abrir archivo"}
                        </button>
                      )}
                      {actions.includes("edit") && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => openEdit(r)}
                          className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold disabled:opacity-50"
                        >
                          Editar
                        </button>
                      )}
                      {actions.includes("publish") && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void setStatus(r, "published")}
                          className="rounded-lg bg-decom-blue px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50"
                        >
                          Publicar
                        </button>
                      )}
                      {actions.includes("new_version") && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => openVersion(r)}
                          className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold disabled:opacity-50"
                        >
                          Nueva versión
                        </button>
                      )}
                      {actions.includes("archive") && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void setStatus(r, "archived")}
                          className="rounded-lg border border-amber-200 px-3 py-1.5 text-xs font-semibold text-amber-800 disabled:opacity-50"
                        >
                          Archivar
                        </button>
                      )}
                      {actions.includes("delete") && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void removeDraft(r)}
                          className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 disabled:opacity-50"
                        >
                          Eliminar borrador
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
