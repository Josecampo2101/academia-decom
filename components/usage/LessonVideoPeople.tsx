"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/lib/supabase/database.types";
import { filterPeople, relativeTime } from "@/lib/usage/presentation.mjs";
import { personVideos, videoCount } from "@/lib/usage/lesson-videos.mjs";

// Quién empezó y terminó los videos de las clases. La base de datos limita a las personas del alcance de quien consulta.
type Person = Database["public"]["Functions"]["get_lesson_video_people"]["Returns"][number];

const dateFormat = new Intl.DateTimeFormat("es-CO", {
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "America/Bogota",
});

export function LessonVideoPeople() {
  const [people, setPeople] = useState<Person[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      const { data, error } = await createClient().rpc("get_lesson_video_people");
      if (!active) return;
      if (error) {
        console.error("Error cargando los videos de las clases:", error);
        setState("error");
        return;
      }
      setPeople(data ?? []);
      setState("ready");
    }
    void load();
    return () => {
      active = false;
    };
  }, []);

  const visible = filterPeople(
    people.map((person) => ({ ...person, role_names: null })),
    query,
  );

  return (
    <section
      className="rounded-3xl border border-line bg-surface p-5"
      aria-labelledby="videos-clases"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id="videos-clases" className="text-base font-bold">
          Videos de las clases
        </h2>
        <label className="block w-full text-sm font-semibold sm:w-72">
          Buscar estudiante
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="mt-2 w-full rounded-xl border border-line bg-surface px-3 py-3 text-sm outline-none focus:border-decom-blue"
          />
        </label>
      </div>

      {state === "loading" ? (
        <p role="status" className="mt-3 text-sm text-muted-fg">
          Cargando...
        </p>
      ) : null}
      {state === "error" ? (
        <p role="alert" className="mt-3 text-sm text-muted-fg">
          No fue posible cargar los videos. Recarga la página para intentarlo de nuevo.
        </p>
      ) : null}
      {state === "ready" && !visible.length ? (
        <p className="mt-3 text-sm text-muted-fg">
          {people.length
            ? "Nadie coincide con la búsqueda."
            : "Aún no hay estudiantes matriculados."}
        </p>
      ) : null}

      <ul className="mt-3">
        {visible.map((person) => {
          const videos = personVideos(person.videos);
          return (
            <li key={person.person_id} className="border-t border-line py-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="text-sm font-semibold">{person.full_name}</p>
                <p className="text-xs text-muted-fg">
                  Empezó {videoCount(person.videos_started, person.videos_available)} · Terminó{" "}
                  {videoCount(person.videos_finished, person.videos_available)}
                  {person.last_activity ? ` · ${relativeTime(person.last_activity)}` : ""}
                </p>
              </div>
              {videos.length ? (
                <details className="mt-2">
                  <summary className="cursor-pointer py-1 text-xs font-semibold text-decom-teal-text">
                    Ver cuáles
                  </summary>
                  <ul className="mt-2 space-y-2">
                    {videos.map((video) => (
                      <li key={video.id} className="rounded-xl bg-surface-muted p-3 text-sm">
                        <p className="font-semibold">{video.lesson}</p>
                        <p className="mt-1 text-xs text-muted-fg">{video.course}</p>
                        <p className="mt-1 text-xs text-muted-fg">
                          Empezó {dateFormat.format(new Date(video.startedAt))} ·{" "}
                          {video.finishedAt
                            ? `Terminó ${dateFormat.format(new Date(video.finishedAt))}`
                            : "No lo ha terminado"}
                        </p>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : null}
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-muted-fg">
        Cuenta desde que se activó este registro, sin importar el periodo elegido arriba. «Terminó»
        significa que el video llegó al final; no garantiza que lo hayan visto completo. Los videos
        abiertos directamente en YouTube no se registran.
      </p>
    </section>
  );
}
