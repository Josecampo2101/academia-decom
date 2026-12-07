"use client";

// T66: devuelve una función que cambia los códigos de curso (FDC-101…) por el nombre del curso.
// El catálogo se carga una sola vez por pestaña y se comparte entre todas las pantallas del estudiante.

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { buildCourseNameMap, humanizeCourseCodes } from "@/lib/academic/course-codes";

let cache: Promise<Map<string, string>> | null = null;
let loaded: Map<string, string> = new Map();

function loadCourseNames(): Promise<Map<string, string>> {
  if (!cache) {
    cache = Promise.resolve(
      createClient().from("courses").select("code,title").eq("status", "published"),
    )
      .then(({ data, error }) => {
        if (error) throw error;
        loaded = buildCourseNameMap(data);
        return loaded;
      })
      .catch(() => {
        // Si falla, se reintenta la próxima vez; mientras tanto se usa el texto genérico.
        cache = null;
        return new Map<string, string>();
      });
  }
  return cache;
}

export function useCourseNames(): (text: string) => string {
  const [names, setNames] = useState<Map<string, string>>(loaded);

  useEffect(() => {
    let active = true;
    void loadCourseNames().then((map) => {
      if (active && map.size > 0) setNames(map);
    });
    return () => {
      active = false;
    };
  }, []);

  return useCallback((text: string) => humanizeCourseCodes(text, names), [names]);
}
