// Guías de ayuda por rol (texto puro, sin React). Describen solo lo que la plataforma ya permite hoy.

const STUDENT = {
  id: "student",
  title: "Estudiante",
  intro: "Para quien toma los cursos de la Escuela.",
  topics: [
    {
      q: "¿Cómo continúo mi curso?",
      a: "En el menú entra a «Mi formación». Verás tus cursos y lecciones; abre la lección que sigue y ve marcando tu avance.",
    },
    {
      q: "¿Cómo entrego una actividad?",
      a: "Entra a «Seguimiento» y abre «Mis actividades». Elige la actividad, escribe tu respuesta o pega el enlace y pulsa enviar. Tu coordinación la revisará.",
    },
    {
      q: "¿Qué pasa si me piden cambios?",
      a: "La actividad aparece con la nota de quien la revisó. Léela, corrige y vuelve a enviarla desde la misma actividad.",
    },
    {
      q: "¿Dónde encuentro documentos y recursos?",
      a: "En «Biblioteca» están los recursos publicados para tu curso. Los archivos se abren con un enlace temporal.",
    },
    {
      q: "Mis datos están mal o falta mi teléfono",
      a: "Abre tu nombre en la parte baja del menú (Mi perfil) y corrige tu nombre y teléfono. Son necesarios para usar la plataforma.",
    },
  ],
};

const TUTOR = {
  id: "tutor",
  title: "Tutor",
  intro: "Para quien acompaña y califica a los estudiantes de un curso.",
  topics: [
    {
      q: "¿Dónde veo a mis estudiantes?",
      a: "En «Seguimiento» entras a tu panel de tutor: cursos asignados, estudiantes y entregas. Solo ves lo que la administración te asignó.",
    },
    {
      q: "¿Cómo califico una entrega?",
      a: "Abre la entrega pendiente, puntúa cada criterio de la rúbrica y escribe una retroalimentación. Puedes aprobar o pedir cambios.",
    },
    {
      q: "Pedí cambios y el estudiante no responde",
      a: "La entrega queda en «cambios pedidos». El estudiante la ve con tu nota y puede reenviarla; vuelve a aparecer en tu bandeja cuando lo haga.",
    },
    {
      q: "No veo un curso o un estudiante que debería ver",
      a: "Pide a la coordinación que revise tu asignación como tutor del curso (Administración → Asignación de tutores).",
    },
  ],
};

const COORDINATOR = {
  id: "coordinator",
  title: "Coordinación (distrito o área)",
  intro: "Para quien organiza personas y seguimiento en el distrito.",
  topics: [
    {
      q: "¿Cómo invito o matriculo personas?",
      a: "En Administración → «Invitaciones» envías invitaciones y revisas solicitudes de ingreso. En «Matrículas» puedes matricular a varias personas a la vez eligiendo curso y congregación.",
    },
    {
      q: "¿Cómo asigno tutores?",
      a: "Administración → «Asignación de tutores»: elige el curso y el tutor. Revisa también «Entregas sin revisar» para ver cuáles llevan más de 7 días.",
    },
    {
      q: "¿Dónde veo el avance de mi distrito?",
      a: "Administración → «Reportes»: tabla por congregación, totales, actividad semanal y descarga a Excel/CSV.",
    },
  ],
};

const ADMIN = {
  id: "admin",
  title: "Administración nacional y editores académicos",
  intro: "Para quien prepara y publica el contenido de la Escuela.",
  topics: [
    {
      q: "¿Cómo publico un curso nuevo?",
      a: "En «Catálogo académico» crea programa, curso, módulo y lección (todo queda en borrador). Publica de abajo hacia arriba: lección, módulo, curso y programa. El botón «Publicar» del curso te dice qué falta.",
    },
    {
      q: "Publiqué algo con un error",
      a: "Lo publicado no se puede editar. Archívalo y crea una nueva versión; por eso conviene revisar bien antes de publicar.",
    },
    {
      q: "¿Cómo creo una actividad con rúbrica?",
      a: "En «Actividades y evaluaciones» elige la lección, escribe las instrucciones y define los criterios: los puntos deben sumar exactamente el total. Al publicarla se asigna a quienes ya están matriculados.",
    },
    {
      q: "¿Cómo subo recursos a la biblioteca?",
      a: "Administración → «Administrar biblioteca»: crea el recurso (enlace, texto o archivo de hasta 50 MB), revísalo y publícalo. Para cambiar uno publicado, crea una nueva versión.",
    },
  ],
};

const GENERAL = {
  id: "general",
  title: "Para todos",
  intro: "Dudas comunes de acceso y cuenta.",
  topics: [
    {
      q: "No puedo entrar o olvidé mi contraseña",
      a: "En la pantalla de ingreso usa «¿Olvidaste tu contraseña?» y sigue el enlace que llega a tu correo.",
    },
    {
      q: "Veo un mensaje de error que no entiendo",
      a: "Recarga la página. Si sigue igual, escribe al correo de soporte que aparece al inicio de esta página contando qué estabas haciendo, qué mensaje salió y, si lo hay, el código de referencia.",
    },
    {
      q: "¿A quién le escribo si tengo una duda?",
      a: "Todas las dudas de la plataforma se atienden por el correo de soporte del Distrito 34 (está al inicio de esta página). Escribe desde el correo con el que te registraste y cuenta tu nombre y tu congregación.",
    },
  ],
};

/** Guías que corresponden a los roles de la persona, en orden de relevancia; siempre incluye «Para todos». */
export function guidesFor(roleKeys) {
  const keys = roleKeys ?? [];
  const has = (...r) => r.some((x) => keys.includes(x));
  const out = [];
  if (has("member")) out.push(STUDENT);
  if (has("tutor")) out.push(TUTOR);
  if (has("district_coordinator", "area_coordinator", "local_responsible", "national_admin"))
    out.push(COORDINATOR);
  if (has("national_admin", "academic_editor")) out.push(ADMIN);
  out.push(GENERAL);
  return out;
}

export const ALL_GUIDES = [STUDENT, TUTOR, COORDINATOR, ADMIN, GENERAL];
