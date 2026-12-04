// Política de contraseña para crear o cambiar contraseñas (debe coincidir con la configuración de Supabase Auth:
// mínimo 10 caracteres, con minúsculas, mayúsculas, números y símbolos). Funciones puras, probadas con node:test.

export const PASSWORD_MIN_LENGTH = 10;
// bcrypt solo usa los primeros 72 bytes; se limita para que nadie crea una contraseña que se recorta en silencio.
export const PASSWORD_MAX_LENGTH = 72;

/** Texto corto para el campo (placeholder) y la ayuda del formulario. */
export const PASSWORD_HINT = `Mínimo ${PASSWORD_MIN_LENGTH} caracteres, con mayúscula, minúscula, número y símbolo`;

/**
 * Devuelve la lista de requisitos que la contraseña NO cumple (vacía si es válida).
 * Un símbolo es cualquier carácter que no sea letra ni número (incluye espacios y signos).
 */
export function getPasswordProblems(password) {
  const value = typeof password === "string" ? password : "";
  const problems = [];
  if (value.length < PASSWORD_MIN_LENGTH)
    problems.push(`al menos ${PASSWORD_MIN_LENGTH} caracteres`);
  if (value.length > PASSWORD_MAX_LENGTH) problems.push(`máximo ${PASSWORD_MAX_LENGTH} caracteres`);
  if (!/\p{Ll}/u.test(value)) problems.push("una letra minúscula");
  if (!/\p{Lu}/u.test(value)) problems.push("una letra mayúscula");
  if (!/\p{Nd}/u.test(value)) problems.push("un número");
  if (!/[^\p{L}\p{Nd}]/u.test(value)) problems.push("un símbolo (por ejemplo ! # $ % & *)");
  return problems;
}

/** Mensaje en español para mostrar al usuario, o "" si la contraseña cumple la política. */
export function describePasswordProblems(password) {
  const problems = getPasswordProblems(password);
  if (problems.length === 0) return "";
  return `La contraseña debe tener: ${problems.join(", ")}.`;
}
