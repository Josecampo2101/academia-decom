import { redirect } from "next/navigation";

// T55: "Mi formación" es una sola pantalla, la real (cursos, módulos y lecciones de la matrícula).
// Esta ruta antigua mostraba una ruta estática sin contenido; se conserva solo para que los enlaces viejos sigan funcionando.
export default function FormacionRedirect() {
  redirect("/dashboard/estudiante/formacion");
}
