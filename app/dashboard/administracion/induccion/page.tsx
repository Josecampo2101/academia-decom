"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { StatusScreen } from "@/components/ui/StatusScreen";
import { createClient } from "@/lib/supabase/client";
import { friendlyError } from "@/lib/errors/friendly-error.mjs";
import { youtubeEmbedUrl } from "@/lib/library/resources.mjs";
import {
  AUDIENCES,
  VIDEO_STATUS_LABELS,
  buildVideoRow,
  nextPosition,
  validateVideoForm,
} from "@/lib/onboarding/series.mjs";

type AccessState = "checking" | "allowed" | "denied" | "error";
type District = { id: string; name: string };
type Video = {
  id: string;
  audience: string;
  position: number;
  title: string;
  description: string | null;
  youtube_url: string;
  status: string;
};
type Form = {
  id: string | null;
  title: string;
  description: string;
  audience: string;
  position: number;
  youtubeUrl: string;
  status: string;
};

const fieldClass =
  "mt-2 w-full rounded-xl border border-line bg-surface px-3 py-3 text-sm outline-none focus:border-decom-blue";

const emptyForm = (audience: string, position: number): Form => ({
  id: null,
  title: "",
  description: "",
  audience,
  position,
  youtubeUrl: "",
  status: "draft",
});

export default function OnboardingAdministrationPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [access, setAccess] = useState<AccessState>("checking");
  const [userId, setUserId] = useState("");
  const [districts, setDistricts] = useState<District[]>([]);
  const [districtId, setDistrictId] = useState("");
  const [videos, setVideos] = useState<Video[]>([]);
  const [audience, setAudience] = useState("student");
  const [form, setForm] = useState<Form | null>(null);
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");
  const [noticeError, setNoticeError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loadingData, setLoadingData] = useState(false);

  const say = useCallback((text: string, isError = false) => {
    setNotice(text);
    setNoticeError(isError);
  }, []);

  // 1. Acceso: administración nacional (todos los distritos) o coordinación de distrito (el suyo).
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
        const coordinatorDistricts = [
          ...new Set(
            (assignments ?? [])
              .filter((a) => keyById.get(a.role_id) === "district_coordinator" && a.district_id)
              .map((a) => a.district_id as string),
          ),
        ];
        if (!national && !coordinatorDistricts.length) {
          if (active) setAccess("denied");
          return;
        }
        let districtQuery = supabase
          .from("districts")
          .select("id, name")
          .eq("status", "active")
          .order("name");
        if (!national) districtQuery = districtQuery.in("id", coordinatorDistricts);
        const { data: districtRows, error: districtError } = await districtQuery;
        if (districtError) throw districtError;
        if (!active) return;
        const list = (districtRows ?? []) as District[];
        setDistricts(list);
        setDistrictId(list[0]?.id ?? "");
        setAccess("allowed");
      } catch (error) {
        console.error("Error verificando acceso a la inducción:", error);
        if (active) setAccess("error");
      }
    }
    void Promise.resolve().then(verifyAccess);
    return () => {
      active = false;
    };
  }, [router, supabase]);

  // 2. Videos del distrito elegido (RLS solo deja ver los de los distritos que gestiona).
  const loadVideos = useCallback(
    async (id: string) => {
      if (!id) return;
      setLoadingData(true);
      try {
        const { data, error } = await supabase
          .from("onboarding_videos")
          .select("id, audience, position, title, description, youtube_url, status")
          .eq("district_id", id)
          .order("position")
          .limit(500);
        if (error) throw error;
        setVideos((data ?? []) as Video[]);
      } catch (error) {
        console.error("Error cargando la inducción:", error);
        say(friendlyError(error, "No fue posible cargar la inducción."), true);
      } finally {
        setLoadingData(false);
      }
    },
    [supabase, say],
  );

  useEffect(() => {
    if (access === "allowed" && districtId)
      void Promise.resolve().then(() => loadVideos(districtId));
  }, [access, districtId, loadVideos]);

  const series = useMemo(
    () => videos.filter((video) => video.audience === audience),
    [videos, audience],
  );

  function openCreate() {
    setFormError("");
    setForm(emptyForm(audience, nextPosition(videos, audience)));
  }

  function openEdit(video: Video) {
    setFormError("");
    setForm({
      id: video.id,
      title: video.title,
      description: video.description ?? "",
      audience: video.audience,
      position: video.position,
      youtubeUrl: video.youtube_url,
      status: video.status,
    });
  }

  async function handleSave() {
    if (!form) return;
    const problem = validateVideoForm(form);
    if (problem) {
      setFormError(problem);
      return;
    }
    setBusy(true);
    setFormError("");
    try {
      const row = buildVideoRow(form, { districtId, userId });
      if (form.id) {
        // Al editar no se cambia quién lo creó ni el distrito.
        const patch = {
          audience: row.audience,
          position: row.position,
          title: row.title,
          description: row.description,
          youtube_url: row.youtube_url,
          status: row.status,
        };
        const { error } = await supabase.from("onboarding_videos").update(patch).eq("id", form.id);
        if (error) throw error;
        say("Video actualizado.");
      } else {
        const { error } = await supabase.from("onboarding_videos").insert(row);
        if (error) throw error;
        say("Video agregado a la serie.");
      }
      setForm(null);
      await loadVideos(districtId);
    } catch (error) {
      console.error("Error guardando el video de inducción:", error);
      setFormError(friendlyError(error, "No fue posible guardar el video."));
    } finally {
      setBusy(false);
    }
  }

  async function handleToggle(video: Video) {
    setBusy(true);
    try {
      const status = video.status === "published" ? "draft" : "published";
      const { error } = await supabase
        .from("onboarding_videos")
        .update({ status })
        .eq("id", video.id);
      if (error) throw error;
      say(
        status === "published"
          ? "Video publicado: desde ahora lo verán quienes entren por primera vez."
          : "Video devuelto a borrador: ya no se exige.",
      );
      await loadVideos(districtId);
    } catch (error) {
      console.error("Error cambiando el estado del video:", error);
      say(friendlyError(error, "No fue posible cambiar el estado."), true);
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(video: Video) {
    if (
      !window.confirm(`¿Eliminar «${video.title}»? Se borra también el registro de quién lo vio.`)
    )
      return;
    setBusy(true);
    try {
      const { error } = await supabase.from("onboarding_videos").delete().eq("id", video.id);
      if (error) throw error;
      say("Video eliminado.");
      await loadVideos(districtId);
    } catch (error) {
      console.error("Error eliminando el video de inducción:", error);
      say(friendlyError(error, "No fue posible eliminar el video."), true);
    } finally {
      setBusy(false);
    }
  }

  if (access === "checking")
    return (
      <main id="contenido" className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-fg">Verificando tu acceso...</p>
      </main>
    );
  if (access !== "allowed")
    return (
      <StatusScreen
        title={access === "error" ? "No pudimos validar tu acceso" : "Acceso restringido"}
        message="La inducción en video la administran la coordinación de distrito y la administración nacional."
        actionLabel="Volver al panel"
        onAction={() => router.push("/dashboard")}
      />
    );

  const publishedCount = series.filter((video) => video.status === "published").length;

  return (
    <main id="contenido" className="min-h-screen bg-background text-foreground">
      <header>
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 pt-6 md:px-8">
          <p className="text-xs text-muted-fg">Administración · Inducción en video</p>
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="rounded-xl border border-line px-4 py-2.5 text-xs font-semibold text-muted-fg"
          >
            ← Panel
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-5xl space-y-6 px-5 py-7 pb-12 md:px-8 md:py-9">
        <section>
          <p className="text-xs font-bold tracking-[0.16em] text-decom-teal-text uppercase">
            Bienvenida
          </p>
          <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">Inducción en video</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-fg">
            Serie de videos que cada persona ve al entrar por primera vez: la bienvenida y la
            explicación de los paneles. Publica los videos de YouTube como «No listado». Mientras no
            haya ningún video publicado para una audiencia, no se le exige nada.
          </p>
        </section>

        <section className="flex flex-wrap items-end gap-4">
          {districts.length > 1 && (
            <label className="block text-sm font-semibold">
              Distrito
              <select
                value={districtId}
                onChange={(event) => setDistrictId(event.target.value)}
                className={fieldClass}
              >
                {districts.map((district) => (
                  <option key={district.id} value={district.id}>
                    {district.name}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label className="block text-sm font-semibold">
            Serie para
            <select
              value={audience}
              onChange={(event) => setAudience(event.target.value)}
              className={fieldClass}
            >
              {Object.entries(AUDIENCES).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={openCreate}
            disabled={busy || !districtId}
            className="rounded-xl bg-decom-blue px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-decom-blue-hover disabled:opacity-50"
          >
            ＋ Agregar video
          </button>
        </section>

        {notice && (
          <div
            role={noticeError ? "alert" : "status"}
            className={`rounded-xl border px-4 py-3 text-sm ${noticeError ? "border-red-200 bg-red-50 text-red-700" : "border-teal-200 bg-teal-50 text-teal-800"}`}
          >
            {notice}
          </div>
        )}

        {form && (
          <section
            aria-label="Formulario de video"
            className="rounded-3xl border border-line bg-surface p-5 shadow-sm md:p-6"
          >
            <h2 className="text-lg font-bold">{form.id ? "Editar video" : "Nuevo video"}</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <label className="block text-sm font-semibold md:col-span-2">
                Título
                <input
                  value={form.title}
                  onChange={(event) => setForm({ ...form, title: event.target.value })}
                  className={fieldClass}
                />
              </label>
              <label className="block text-sm font-semibold md:col-span-2">
                Descripción (opcional)
                <textarea
                  value={form.description}
                  onChange={(event) => setForm({ ...form, description: event.target.value })}
                  rows={3}
                  className={fieldClass}
                />
              </label>
              <label className="block text-sm font-semibold md:col-span-2">
                Enlace de YouTube
                <input
                  value={form.youtubeUrl}
                  placeholder="https://youtu.be/..."
                  onChange={(event) => setForm({ ...form, youtubeUrl: event.target.value })}
                  className={fieldClass}
                />
                {form.youtubeUrl && !youtubeEmbedUrl(form.youtubeUrl) && (
                  <span className="mt-1 block text-xs font-normal text-red-700">
                    No parece un enlace de YouTube con https.
                  </span>
                )}
              </label>
              <label className="block text-sm font-semibold">
                Dirigido a
                <select
                  value={form.audience}
                  onChange={(event) => setForm({ ...form, audience: event.target.value })}
                  className={fieldClass}
                >
                  {Object.entries(AUDIENCES).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-semibold">
                Orden en la serie
                <input
                  type="number"
                  min={1}
                  max={200}
                  value={form.position}
                  onChange={(event) => setForm({ ...form, position: Number(event.target.value) })}
                  className={fieldClass}
                />
              </label>
              <label className="block text-sm font-semibold">
                Estado
                <select
                  value={form.status}
                  onChange={(event) => setForm({ ...form, status: event.target.value })}
                  className={fieldClass}
                >
                  {Object.entries(VIDEO_STATUS_LABELS).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            {formError && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
              >
                {formError}
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => void handleSave()}
                disabled={busy}
                className="rounded-xl bg-decom-blue px-5 py-3 text-sm font-bold text-white hover:bg-decom-blue-hover disabled:opacity-50"
              >
                {busy ? "Guardando..." : "Guardar"}
              </button>
              <button
                type="button"
                onClick={() => setForm(null)}
                disabled={busy}
                className="rounded-xl border border-line px-5 py-3 text-sm font-semibold text-muted-fg"
              >
                Cancelar
              </button>
            </div>
          </section>
        )}

        <section aria-label="Serie de videos">
          <p className="text-xs text-muted-fg">
            {AUDIENCES[audience]} · {series.length} video{series.length === 1 ? "" : "s"} ·{" "}
            {publishedCount} publicado{publishedCount === 1 ? "" : "s"}
            {publishedCount === 0 && series.length > 0 ? " (todavía no se exige a nadie)" : ""}
          </p>
          {loadingData ? (
            <p className="mt-4 text-sm text-muted-fg">Cargando...</p>
          ) : series.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-line p-6 text-sm text-muted-fg">
              Esta serie aún no tiene videos. Agrega el primero con «Agregar video».
            </p>
          ) : (
            <ol className="mt-4 space-y-3">
              {series.map((video) => (
                <li
                  key={video.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold">
                      {video.position}. {video.title}
                    </p>
                    <p className="mt-1 text-xs text-muted-fg">
                      {VIDEO_STATUS_LABELS[video.status] ?? video.status}
                      {video.description ? ` · ${video.description}` : ""}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(video)}
                      disabled={busy}
                      className="rounded-xl border border-line px-3 py-2 text-xs font-semibold"
                    >
                      Editar<span className="sr-only"> {video.title}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleToggle(video)}
                      disabled={busy}
                      className="rounded-xl border border-line px-3 py-2 text-xs font-semibold"
                    >
                      {video.status === "published" ? "Pasar a borrador" : "Publicar"}
                      <span className="sr-only"> {video.title}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(video)}
                      disabled={busy}
                      className="rounded-xl border border-red-200 px-3 py-2 text-xs font-semibold text-red-700"
                    >
                      Eliminar<span className="sr-only"> {video.title}</span>
                    </button>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>
    </main>
  );
}
