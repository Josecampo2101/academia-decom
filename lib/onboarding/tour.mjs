// Recorrido guiado de primer ingreso (funciones puras, probadas con node:test).
// Cada paso apunta a un elemento del menú marcado con data-tour="<clave>".

/** Marca en los datos de la cuenta que indica que la persona ya vio (u omitió) el recorrido. */
export const TOUR_SEEN_KEY = "tour_seen_v1";
/** Evento de ventana que reinicia el recorrido (lo dispara el botón de Ayuda). */
export const TOUR_START_EVENT = "academia:start-tour";

/** Pasos en el orden en que se muestran. Solo se muestran los que existen en el menú de esa persona. */
export const TOUR_STEPS = [
  {
    key: "inicio",
    title: "Inicio",
    text: "Tu panel principal: un resumen de tus cursos, lo que tienes pendiente y tu avance.",
  },
  {
    key: "formacion",
    title: "Mi formación",
    text: "Aquí están tus cursos. Empiezas con el primero y, al aprobar cada uno, se abren los siguientes.",
  },
  {
    key: "biblioteca",
    title: "Biblioteca",
    text: "Documentos y materiales de estudio de los cursos en los que estás matriculado.",
  },
  {
    key: "evaluaciones",
    title: "Evaluaciones",
    text: "Tus actividades, tareas y exámenes. Aquí entregas lo que te pide cada curso.",
  },
  {
    key: "seguimiento",
    title: "Seguimiento",
    text: "Tu progreso, tus notas y los comentarios de tu coordinación.",
  },
  {
    key: "reconocimientos",
    title: "Reconocimientos",
    text: "Los certificados y logros que vas obteniendo al terminar tu formación.",
  },
  {
    key: "admin-pending",
    title: "Entregas sin revisar",
    text: "Trabajos de los estudiantes que están esperando tu calificación.",
  },
  {
    key: "admin-activities",
    title: "Actividades y evaluaciones",
    text: "Crea y publica las actividades y los exámenes de cada curso.",
  },
  {
    key: "admin-catalog",
    title: "Catálogo académico",
    text: "Programas, cursos y sus prerrequisitos.",
  },
  {
    key: "admin-library",
    title: "Administrar biblioteca",
    text: "Sube y organiza los documentos y materiales de los cursos.",
  },
  {
    key: "admin-onboarding",
    title: "Inducción en video",
    text: "Los videos de bienvenida que ven las personas al entrar por primera vez.",
  },
  {
    key: "admin-invitations",
    title: "Invitaciones",
    text: "Crea enlaces de invitación y aprueba o rechaza las solicitudes de ingreso.",
  },
  {
    key: "admin-enrollments",
    title: "Matrículas",
    text: "La lista de estudiantes matriculados y el curso en el que va cada uno.",
  },
  {
    key: "admin-reports",
    title: "Reportes",
    text: "Cifras de participación y avance por congregación.",
  },
  {
    key: "admin-usage",
    title: "Uso de la plataforma",
    text: "Cuántas personas entran y usan la plataforma.",
  },
  {
    key: "admin-certificates",
    title: "Certificados",
    text: "Quiénes han alcanzado un certificado, cuál y cuándo, con descarga de la lista.",
  },
  {
    key: "admin-audit",
    title: "Registro de acciones",
    text: "Historial de las acciones importantes realizadas en la plataforma.",
  },
  {
    key: "ayuda",
    title: "Ayuda",
    text: "Preguntas frecuentes y el aviso de privacidad. Desde aquí puedes volver a ver este recorrido cuando quieras.",
  },
];

/** Pasos que se pueden mostrar, según las claves de menú que hay disponibles (conserva el orden de TOUR_STEPS). */
export function selectTourSteps(availableKeys) {
  const available = new Set(availableKeys ?? []);
  return TOUR_STEPS.filter((step) => available.has(step.key));
}

/** ¿Hay que iniciar el recorrido automáticamente? Solo si nunca se vio, hay pasos y no está en la bienvenida. */
export function shouldAutoStartTour({ seen, pathname, stepCount }) {
  if (seen) return false;
  if (!stepCount || stepCount < 1) return false;
  const path = String(pathname ?? "").replace(/\/+$/, "");
  if (path !== "/dashboard" && !path.startsWith("/dashboard/")) return false;
  if (path === "/dashboard/bienvenida" || path.startsWith("/dashboard/bienvenida/")) return false;
  return true;
}
