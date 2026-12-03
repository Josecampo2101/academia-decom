import { redirect } from "next/navigation";

// T55: la biblioteca del estudiante es una sola, la real (recursos publicados). Esta ruta antigua era una maqueta;
// se conserva solo para que los enlaces viejos sigan funcionando. La administración está en /dashboard/administracion/biblioteca.
export default function BibliotecaRedirect() {
  redirect("/dashboard/estudiante/biblioteca");
}
