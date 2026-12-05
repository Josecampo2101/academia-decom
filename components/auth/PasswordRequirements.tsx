import { PASSWORD_MIN_LENGTH, getPasswordProblems } from "@/lib/auth/password-policy.mjs";

// Requisitos visibles de la contraseña: se marcan solos mientras la persona escribe.
// La validación real sigue en getPasswordProblems (misma política que Supabase Auth).
const REQUIREMENTS = [
  {
    problem: `al menos ${PASSWORD_MIN_LENGTH} caracteres`,
    label: `Mínimo ${PASSWORD_MIN_LENGTH} caracteres`,
  },
  { problem: "una letra mayúscula", label: "Una letra mayúscula (A-Z)" },
  { problem: "una letra minúscula", label: "Una letra minúscula (a-z)" },
  { problem: "un número", label: "Un número (0-9)" },
  { problem: "un símbolo (por ejemplo ! # $ % & *)", label: "Un símbolo, por ejemplo ! # $ % & *" },
];

export function PasswordRequirements({ password }: { password: string }) {
  const pending = getPasswordProblems(password);
  const started = password.length > 0;

  return (
    <div className="rounded-xl bg-surface-muted px-4 py-3 text-sm" aria-live="polite">
      <p className="font-semibold">Tu contraseña debe tener:</p>
      <ul className="mt-2 space-y-1">
        {REQUIREMENTS.map(({ problem, label }) => {
          const met = started && !pending.includes(problem);
          return (
            <li
              key={problem}
              className={met ? "text-emerald-700 dark:text-emerald-300" : "text-muted-fg"}
            >
              <span aria-hidden="true">{met ? "✓" : "•"}</span> {label}
              <span className="sr-only">{met ? " (cumplido)" : " (pendiente)"}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
