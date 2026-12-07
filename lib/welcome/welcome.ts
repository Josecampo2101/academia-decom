// T65: bienvenida del primer ingreso. Lógica pura (sin React ni Supabase) para probarla con node:test.
//
// Mensaje acordado:
//   ¡Bienvenido/Bienvenida, (primer nombre)!
//   De IPUC (nombre de la iglesia), estamos muy contentos de que estés aquí
//   y hagas parte de este mundo de las comunicaciones.
//   Que Dios bendiga tu aprendizaje.

export type Gender = "male" | "female";

export type WelcomeData = {
  needs_welcome: boolean;
  first_name: string | null;
  gender: Gender | null;
  congregation: string | null;
};

export type WelcomeMessage = {
  /** "¡Bienvenida, María!" (o sin nombre si no se conoce). */
  title: string;
  /** "De IPUC Aracataca Central, estamos muy contentos..." */
  body: string;
  blessing: string;
};

/** Palabras que van en minúscula dentro de un nombre ("Villa de la Paz"). */
const SMALL_WORDS = new Set(["de", "del", "la", "las", "los", "el", "y", "e", "en"]);

/** Sufijos de departamento que se quitan del nombre de la congregación (", MAGD", " MAGDALENA"). */
const DEPARTMENT_SUFFIX = /[\s,]+(magd\.?|magdalena|mag\.?)\s*$/i;

/** Números romanos y ordinales que se dejan en mayúsculas ("Sector II"). */
const ROMAN = /^(i{1,3}|iv|v|vi{0,3}|ix|x)$/i;

function capitalize(word: string): string {
  if (!word) return word;
  return word.charAt(0).toLocaleUpperCase("es-CO") + word.slice(1).toLocaleLowerCase("es-CO");
}

/**
 * Pone un texto en formato de nombre propio: "ARACATACA CENTRAL" → "Aracataca Central",
 * respetando palabras cortas ("de", "la") y números romanos.
 */
export function toTitleCase(value: string): string {
  return value
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word, index) => {
      if (ROMAN.test(word)) return word.toUpperCase();
      const lower = word.toLocaleLowerCase("es-CO");
      if (index > 0 && SMALL_WORDS.has(lower)) return lower;
      // Nombres con guion: "Santa-Ana" → cada parte con mayúscula.
      return word.split("-").map(capitalize).join("-");
    })
    .join(" ");
}

/**
 * Nombre de la congregación para el saludo: sin el departamento al final, sin "IPUC" repetido
 * y en formato de nombre propio. "ARACATACA CENTRAL, MAGD" → "Aracataca Central".
 * Devuelve null si no queda nada útil.
 */
export function formatCongregation(name: string | null | undefined): string | null {
  if (!name) return null;
  let clean = name.trim();
  // Se repite por si viene "..., MAGD MAGDALENA".
  for (let i = 0; i < 2; i += 1) clean = clean.replace(DEPARTMENT_SUFFIX, "");
  clean = clean.replace(/^ipuc[\s,.-]+/i, "").replace(/[\s,.-]+$/, "");
  if (!clean) return null;
  return toTitleCase(clean);
}

/** Primer nombre con formato: "MARÍA josé" → "María". */
export function formatFirstName(name: string | null | undefined): string | null {
  if (!name) return null;
  const first = name.trim().split(/\s+/)[0] ?? "";
  if (!first) return null;
  return toTitleCase(first);
}

/** "Bienvenido" o "Bienvenida"; null si todavía no se sabe. */
export function greetingWord(gender: Gender | null | undefined): string | null {
  if (gender === "male") return "Bienvenido";
  if (gender === "female") return "Bienvenida";
  return null;
}

/** Arma el mensaje completo. Necesita el sexo; si falta, la ventana pide elegirlo primero. */
export function buildWelcomeMessage(data: {
  first_name: string | null;
  gender: Gender;
  congregation: string | null;
}): WelcomeMessage {
  const word = greetingWord(data.gender) ?? "Bienvenido";
  const name = formatFirstName(data.first_name);
  const church = formatCongregation(data.congregation);
  const intro =
    "estamos muy contentos de que estés aquí y hagas parte de este mundo de las comunicaciones.";
  return {
    title: name ? `¡${word}, ${name}!` : `¡${word}!`,
    body: church ? `De IPUC ${church}, ${intro}` : capitalize(intro.charAt(0)) + intro.slice(1),
    blessing: "Que Dios bendiga tu aprendizaje.",
  };
}

/** Convierte la respuesta de get_my_welcome en datos seguros (nunca lanza error). */
export function parseWelcome(raw: unknown): WelcomeData | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const value = raw as Record<string, unknown>;
  const gender = value.gender === "male" || value.gender === "female" ? value.gender : null;
  return {
    needs_welcome: value.needs_welcome === true,
    first_name: typeof value.first_name === "string" ? value.first_name : null,
    gender,
    congregation: typeof value.congregation === "string" ? value.congregation : null,
  };
}
