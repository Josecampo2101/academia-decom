// GLP-402 · Planeación y administración del ministerio de medios.
import { C, O, R, deck, V } from "../card-helpers.mjs";

export const GLP_402 = {
  "Clase 1 · Planeación estratégica del ministerio": deck(
    R(
      "Planear el ministerio completo",
      "En POI-306 planeaste campañas. Aquí se planea **el ministerio completo**: qué es, para qué existe y qué quiere lograr en uno a tres años.",
    ),
    R(
      "Misión y visión",
      "- **Misión:** para qué existe el ministerio. *«Servir a la congregación y a la comunidad comunicando con fidelidad el evangelio y la vida de la Iglesia por medios presenciales y digitales».*\n- **Visión:** cómo se ve en dos o tres años. *«Un equipo formado de doce servidores, con transmisión estable cada domingo y presencia digital constante».*",
    ),
    C(
      "Clasifica",
      "«Un equipo de doce servidores con transmisión estable cada domingo» es una…",
      "visión",
      ["misión", "actividad del plan"],
      "Describe cómo se ve el ministerio en dos o tres años.",
    ),
    R(
      "Alineación y objetivos",
      "La misión y la visión del ministerio **se subordinan** a las del pastor y la congregación, y se articulan con los lineamientos del DECOM distrital y nacional.\n\nObjetivos anuales: de **tres a cinco**, medibles. Ejemplos: formar seis nuevos servidores, transmitir el 95 % de los cultos dominicales, organizar el archivo histórico.",
    ),
    C(
      "Completa",
      "Un plan estratégico anual tiene de…",
      "tres a cinco objetivos medibles",
      ["veinte objetivos generales", "un solo deseo"],
      "Medibles, como en POI-306.",
    ),
    R(
      "Priorización",
      "Matriz de **impacto y esfuerzo**:\n\n- Alto impacto y bajo esfuerzo: **primero**.\n- Alto impacto y alto esfuerzo: se planea **por fases**.\n- Bajo impacto: se **aplaza**.",
    ),
    C(
      "Caso",
      "El equipo quiere cámaras nuevas, un pódcast y organizar el archivo. Organizar el archivo es de alto impacto y bajo costo. ¿Qué haces?",
      "Empezar por el archivo y aplazar el pódcast",
      ["Empezar por el pódcast", "Comprar todo a la vez"],
      "Primero lo de alto impacto y bajo esfuerzo.",
    ),
    R(
      "Para llevar",
      "Ya sabes hacia dónde vas. En la clase 2 lo convertiremos en un plan de trabajo.\n\n**Antes de seguir:** pregunta al pastor cuáles son las tres prioridades de la congregación para el próximo año.",
    ),
  ),

  "Clase 2 · Plan operativo anual": deck(
    R(
      "Un objetivo sin actividades",
      "**Un objetivo sin actividades es un deseo.** El plan operativo dice qué se hará, quién, cuándo y con qué.",
    ),
    R(
      "Estructura del plan",
      "Columnas: **objetivo, actividad, responsable, fecha, recursos y meta o indicador**.\n\nEjemplo: objetivo «Formar seis servidores»; actividad «Convocatoria y taller de inducción»; responsable el líder; fecha febrero; recursos salón y proyector; meta 6 inscritos.",
    ),
    C(
      "Clasifica",
      "«6 inscritos» corresponde a la columna…",
      "meta o indicador",
      ["responsable", "recursos"],
      "Es lo que se medirá.",
    ),
    R(
      "Calendario eclesial y cargas",
      "Antes de programar lo demás se integran las fechas fijas de la congregación, del distrito y de la Iglesia nacional (convenciones, aniversarios, campañas, Semana Santa, fin de año).\n\nSe evita concentrar actividades en los mismos meses y en las mismas personas (GLP-401).",
    ),
    C(
      "Caso",
      "En noviembre hay convención distrital y aniversario de la congregación. ¿Qué hace el plan?",
      "Reserva esos meses para coberturas y no programa nuevos proyectos",
      ["Programa tres proyectos nuevos", "Ignora las fechas del distrito"],
      "Se respeta el calendario eclesial.",
    ),
    R(
      "Metas trimestrales y aprobación",
      "El plan se divide en **cuatro trimestres** con metas parciales que permiten corregir a tiempo.\n\nEl **pastor aprueba** el plan; luego se comparte con el equipo y se publica la parte que corresponde a la congregación.",
    ),
    O(
      "Ordena el camino del plan operativo.",
      [
        "Integrar el calendario eclesial",
        "Definir actividades y responsables",
        "Dividir en metas trimestrales",
        "Aprobación del pastor",
        "Socializar con el equipo",
      ],
      "Se aprueba y luego se comparte.",
    ),
    R(
      "Para llevar",
      "El año ya tiene plan. En la clase 3 aprenderemos a gestionar los proyectos más grandes.\n\n**Antes de seguir:** consigue el calendario del próximo año de la congregación y del distrito.",
    ),
  ),

  "Clase 3 · Gestión de proyectos de comunicación": deck(
    R(
      "Qué es un proyecto",
      "Montar la transmisión de una convención, renovar el sistema visual o producir un documental son **proyectos**: tienen inicio, fin, recursos y un resultado definido.",
    ),
    R(
      "Ficha del proyecto",
      "Nombre, propósito, **alcance** (qué incluye y qué no), entregables, responsable, equipo, fechas, presupuesto y aprobación.",
    ),
    C(
      "Completa",
      "El alcance de un proyecto define…",
      "qué incluye y qué no",
      ["cuánto cuesta cada cable", "quién es el pastor"],
      "Evita que el proyecto crezca sin control.",
    ),
    R(
      "Tareas y cronograma",
      "Se divide el proyecto en **fases y tareas pequeñas** con responsable y duración. El cronograma (tabla o diagrama de Gantt) tiene hitos y **dependencias**: qué tarea necesita que otra termine primero.",
    ),
    V(
      "Un cronograma de cinco semanas",
      "proyecto-cronograma",
      "Si la grabación se atrasa, se atrasa todo lo que viene después: por eso se dibujan las dependencias.",
      "Cronograma de un video: guion en la semana 1, grabación en la 2, edición en la 3 y la 4, aprobación como hito al final de la 4 y publicación en la 5. Unas flechas muestran que cada tarea espera a la anterior.",
    ),
    C(
      "Caso",
      "No se puede publicar el video hasta que se apruebe. ¿Qué es esa relación?",
      "Una dependencia",
      ["Un riesgo bajo", "Un indicador"],
      "Una tarea necesita que otra termine primero.",
    ),
    R(
      "Riesgos",
      "Se listan con **probabilidad, impacto y respuesta**:\n\n- Se enferma el editor → segundo editor formado.\n- Internet inestable en el evento → prueba previa y respaldo de datos móviles.\n- Retraso en aprobación → fechas de aprobación en el cronograma.",
    ),
    V(
      "¿Qué riesgo atiendes primero?",
      "proyecto-riesgos",
      "Este es un ejemplo: ubica tus propios riesgos y empieza por la esquina de arriba a la derecha.",
      "Matriz de probabilidad e impacto. Internet inestable: probabilidad e impacto altos, se prepara primero. Retraso en la aprobación: probabilidad alta e impacto bajo. Se enferma el editor: probabilidad baja e impacto alto. Cada uno tiene su respuesta.",
    ),
    C(
      "Caso",
      "El internet del lugar del evento es inestable. ¿Qué respuesta prevé el plan?",
      "Prueba previa y respaldo de datos móviles",
      ["Confiar en que funcione", "Cancelar la transmisión sin avisar"],
      "Alta probabilidad e impacto alto: se prepara respuesta.",
    ),
    V(
      "El tablero de tareas",
      "proyecto-tablero",
      "De un vistazo se sabe qué falta, quién lo hace y qué ya quedó listo.",
      "Tablero con tres columnas: pendiente, en curso y terminado. Cada tarjeta tiene una tarea y su responsable.",
    ),
    R(
      "Seguimiento y cierre",
      "Tablero sencillo de tareas (pendiente, en curso, terminado), revisión semanal y, al final, **entrega formal, archivo de los materiales y reunión de lecciones aprendidas**.\n\n**Antes de seguir:** elige el proyecto más importante de tu plan operativo.",
    ),
  ),

  "Clase 4 · Recursos y presupuesto": deck(
    R(
      "Solicitudes que honran",
      "Una solicitud bien justificada, priorizada y transparente tiene más posibilidades de ser aprobada y **honra a quienes ofrendan**.",
    ),
    R(
      "Tipos de gasto",
      "- **Inversión:** equipos que duran varios años (cámara, computador, consola).\n- **Funcionamiento:** internet, licencias, nube, impresiones.\n- **Mantenimiento:** cables, baterías, reparaciones.",
    ),
    C(
      "Clasifica",
      "El internet dedicado para la transmisión es un gasto de…",
      "funcionamiento",
      ["inversión", "mantenimiento"],
      "Es un costo recurrente.",
    ),
    C(
      "Clasifica",
      "Una cámara nueva es un gasto de…",
      "inversión",
      ["funcionamiento", "mantenimiento"],
      "Dura varios años.",
    ),
    R(
      "Estimar costos",
      "Mínimo **dos o tres cotizaciones** por compra importante. Se prefieren equipos adecuados a la necesidad real, no los más caros, y se consideran opciones gratuitas o de código abierto (OBS Studio, DaVinci Resolve gratuito).",
    ),
    R(
      "Solicitud y rendición",
      "Se presenta al pastor (y a la instancia administrativa) con necesidad, impacto, cotizaciones y prioridad. **El equipo no realiza compras ni recauda dinero por su cuenta.**\n\nToda compra tiene soporte (factura o recibo) que se entrega a la tesorería. Las donaciones de equipos se registran en el inventario como **bienes de la iglesia**.",
    ),
    C(
      "Caso",
      "Un hermano dona una cámara al equipo. ¿Cómo se registra?",
      "En el inventario, como bien de la iglesia",
      ["Como propiedad personal del líder", "No se registra"],
      "Las donaciones se registran.",
    ),
    C(
      "Caso",
      "El equipo quiere una cámara nueva, pero la transmisión falla por el internet. ¿Qué priorizas?",
      "El internet dedicado; la cámara pasa al siguiente año",
      ["La cámara, siempre", "Ninguna de las dos"],
      "El diagnóstico manda sobre el deseo.",
    ),
    R(
      "Para llevar",
      "Los recursos están planeados. En la clase 5 cuidaremos lo que ya tenemos.\n\n**Antes de seguir:** lista las necesidades materiales de tu equipo y clasifícalas por tipo de gasto.",
    ),
  ),

  "Clase 5 · Inventario de equipos y activos digitales": deck(
    R(
      "Problemas frecuentes y evitables",
      "Cámaras que nadie sabe dónde quedaron, cuentas creadas con el correo personal de alguien que ya no está y años de fotos en un solo disco son problemas **frecuentes y evitables**.",
    ),
    R(
      "Inventario de equipos",
      "Hoja de cálculo con: código, equipo, marca y modelo, número de serie, fecha de adquisición, **origen (compra o donación)**, estado, ubicación y responsable. Se etiqueta cada equipo con su código.\n\nPréstamos: registro de salida y devolución (quién, cuándo, para qué).",
    ),
    C(
      "Completa",
      "Cada equipo se etiqueta con…",
      "su código de inventario",
      ["el nombre del último que lo usó", "su precio"],
      "Así se identifica y se localiza.",
    ),
    R(
      "Cuentas institucionales",
      "Se registra cada cuenta: plataforma, nombre de la página, correo asociado, administradores y verificación en dos pasos.\n\nSe crean con un **correo institucional**, nunca con el correo personal de un servidor. Las contraseñas van en un **gestor de contraseñas** bajo custodia del líder con aval del pastor, **nunca en el inventario ni en documentos compartidos**.",
    ),
    C(
      "Caso",
      "Vas a crear la página de Facebook de la congregación. ¿Con qué correo?",
      "Con un correo institucional de la congregación",
      ["Con tu correo personal", "Con el de un amigo"],
      "Si la persona se va, la cuenta no se pierde.",
    ),
    C(
      "Caso",
      "¿Dónde se guardan las contraseñas del equipo?",
      "En un gestor de contraseñas, bajo custodia del líder",
      ["En la hoja de inventario", "En un documento compartido con todos"],
      "Nunca en el inventario ni en documentos compartidos.",
    ),
    R(
      "Archivo y respaldo",
      "Carpetas por año, evento y tipo; nombres con fecha (AAAA-MM-DD_evento). Se archivan los originales y las versiones finales.\n\n**Regla 3-2-1:** tres copias, en dos medios distintos, una fuera del templo. Revisión trimestral de que los respaldos funcionan.",
    ),
    C(
      "Caso",
      "Un servidor que administraba la página de Facebook se traslada de ciudad. ¿Qué evita perder la cuenta?",
      "Tener dos administradores institucionales registrados",
      ["Que él se lleve la contraseña", "Crear otra cuenta distinta"],
      "Se retira su acceso sin perder la cuenta.",
    ),
    R(
      "Para llevar",
      "Los bienes del ministerio están en orden. En la clase 6 aprenderemos a informar y articularnos con el distrito.\n\n**Antes de seguir:** haz un recorrido por los equipos de comunicaciones y anota los que no tienen registro.",
    ),
  ),

  "Clase 6 · Informes de gestión y articulación distrital": deck(
    R(
      "Informar no es un trámite",
      "Informar permite al pastor tomar decisiones, al distrito conocer la realidad de las congregaciones y al equipo ver su avance.",
    ),
    R(
      "Indicadores de gestión",
      "Porcentaje del plan operativo cumplido, cultos transmitidos sobre programados, servidores activos y en formación, avance en la Escuela, ejecución del presupuesto y equipos operativos.",
    ),
    C(
      "Clasifica",
      "«4 de 4 cultos transmitidos» es un…",
      "indicador de gestión",
      ["objetivo estratégico", "riesgo"],
      "Mide cultos transmitidos sobre programados.",
    ),
    R(
      "Informe mensual y anual",
      "**Mensual (una página):** actividades realizadas, indicadores, logros, dificultades, necesidades y próximos pasos.\n\n**Anual:** cumplimiento de objetivos, resumen de indicadores, testimonios y lecciones aprendidas, y propuesta para el siguiente año.",
    ),
    C(
      "Completa",
      "El informe mensual debe caber en…",
      "una página",
      ["diez páginas", "una frase"],
      "Con actividades, indicadores, logros, dificultades, necesidades y próximos pasos.",
    ),
    R(
      "Articulación con el DECOM distrital",
      "Envío de reportes **en las fechas que el distrito defina**, uso de sus materiales y lineamientos, participación en capacitaciones y apoyo a la cobertura de eventos distritales. La información se comparte por los **canales oficiales**.",
    ),
    C(
      "Caso",
      "¿Cómo se comparte la información de la congregación con el distrito?",
      "Por los canales oficiales y en las fechas definidas",
      ["Por cualquier chat personal", "Solo cuando alguien la pida"],
      "Así se mantiene el orden y la confidencialidad.",
    ),
    R(
      "Comunicar resultados",
      "Se presentan al pastor y se comparten con el equipo; algunos logros pueden contarse a la congregación como testimonio, **sin protagonismo**.\n\n**Antes de seguir:** pregunta al DECOM distrital qué información y en qué fechas espera de las congregaciones.",
    ),
  ),
};
