import { ProgressBar } from "@/components/ui/ProgressBar";
import {
  formatGrade,
  gradeMessage,
  gradeState,
  gradedCount,
  type CourseGrade,
} from "@/lib/academic/course-grade.mjs";

type CourseGradeCardProps = {
  grade: CourseGrade | null;
  loading?: boolean;
  /** Mensaje amable si no se pudo consultar la nota. */
  error?: string;
  /** Cambia el texto de apoyo: el estudiante se lee en segunda persona. */
  audience?: "student" | "tutor";
  title?: string;
};

const stateStyle = {
  pending: { label: "En proceso", badge: "bg-amber-50 text-amber-800" },
  passing: { label: "Por encima del mínimo", badge: "bg-teal-50 text-teal-800" },
  failing: { label: "Por debajo del mínimo", badge: "bg-red-50 text-red-700" },
} as const;

/** Nota final del curso sobre 5.0 con el desglose por componente. La calcula la base de datos. */
export function CourseGradeCard({
  grade,
  loading = false,
  error = "",
  audience = "student",
  title = "Nota del curso",
}: CourseGradeCardProps) {
  if (loading)
    return (
      <section
        aria-busy="true"
        className="mt-5 rounded-2xl border border-line bg-surface p-5 text-sm text-muted-fg"
      >
        Consultando la nota...
      </section>
    );
  if (error)
    return (
      <section className="mt-5 rounded-2xl border border-line bg-surface p-5 text-sm text-muted-fg">
        {error}
      </section>
    );
  if (!grade || !grade.items.length) return null;

  const state = gradeState(grade);
  const { graded, total } = gradedCount(grade);
  const style = stateStyle[state];
  return (
    <section
      aria-label={title}
      className="mt-5 rounded-2xl border border-line bg-surface p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-decom-blue-text">{title}</p>
          <p className="mt-1 text-3xl font-bold">
            {formatGrade(grade.finalGrade)}
            <span className="ml-1 text-base font-semibold text-muted-fg">/ 5.0</span>
          </p>
        </div>
        <span className={"rounded-full px-3 py-1.5 text-xs font-semibold " + style.badge}>
          {style.label}
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted-fg">{gradeMessage(grade, audience)}</p>
      <div className="mt-3">
        <ProgressBar
          percent={total ? (graded / total) * 100 : 0}
          label={`Componentes calificados: ${graded} de ${total}`}
          tone="teal"
        />
        <p className="mt-1 text-xs text-muted-fg">
          {graded} de {total} componentes calificados · nota mínima {formatGrade(grade.minGrade)}
        </p>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Desglose de la nota por componente</caption>
          <thead>
            <tr className="border-b border-line text-xs uppercase tracking-wide text-muted-fg">
              <th scope="col" className="py-2 pr-3 font-semibold">
                Componente
              </th>
              <th scope="col" className="px-3 py-2 text-right font-semibold">
                Peso
              </th>
              <th scope="col" className="py-2 pl-3 text-right font-semibold">
                Nota
              </th>
            </tr>
          </thead>
          <tbody>
            {grade.items.map((item, index) => (
              <tr key={index} className="border-b border-line-soft last:border-0">
                <th scope="row" className="py-2 pr-3 font-medium">
                  {item.title}
                  {item.kind === "exam" && (
                    <span className="ml-2 rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-decom-blue-text">
                      Examen
                    </span>
                  )}
                </th>
                <td className="whitespace-nowrap px-3 py-2 text-right text-muted-fg">
                  {Number(item.weight.toFixed(1))} %
                </td>
                <td className="whitespace-nowrap py-2 pl-3 text-right font-semibold">
                  {item.grade === null ? (
                    <span className="font-normal text-muted-fg">Sin calificar</span>
                  ) : (
                    formatGrade(item.grade)
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
