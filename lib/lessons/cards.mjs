// Tarjetas de las clases de FDC-101 (Etapa 1: se leen en la pantalla, no se guardan en la base de datos).
// Cada clase es una lista de tarjetas que se recorren en orden, sin atajos:
//   - "read":   texto corto. Se avanza con «Entendido».
//   - "visual": un dibujo que explica la lectura anterior. Se avanza con «Entendido».
//   - "choice": pregunta de opción única (Completa, Caso, Resalta...). Hay que acertarla para seguir.
//   - "order":  ordenar pasos tocándolos en secuencia. Hay que acertar el orden para seguir.
// `review` es el id de la tarjeta de lectura a la que se vuelve si se falla dos veces.
// Las tarjetas se buscan por el título exacto de la clase. Si una clase no tiene tarjetas, se muestra el texto completo.
// Contenido redactado a partir del texto publicado de cada clase; pendiente de revisión doctrinal.

/** @typedef {{ id: string, type: "read", title: string, body: string }} ReadCard */
/** @typedef {{ id: string, type: "choice", label: string, prompt: string, options: string[], correct: number, why: string, review: string }} ChoiceCard */
/** @typedef {{ id: string, type: "order", label: string, prompt: string, items: string[], why: string, review: string }} OrderCard */

import { FDC_102 } from "./cards-data/fdc-102.mjs";
import { FDC_103 } from "./cards-data/fdc-103.mjs";
import { FDC_104 } from "./cards-data/fdc-104.mjs";
import { FDC_105 } from "./cards-data/fdc-105.mjs";
import { FDC_106 } from "./cards-data/fdc-106.mjs";
import { FTP_201 } from "./cards-data/ftp-201.mjs";
import { FTP_202 } from "./cards-data/ftp-202.mjs";
import { FTP_203 } from "./cards-data/ftp-203.mjs";
import { FTP_204 } from "./cards-data/ftp-204.mjs";
import { FTP_205 } from "./cards-data/ftp-205.mjs";
import { FTP_206 } from "./cards-data/ftp-206.mjs";
import { GLP_401 } from "./cards-data/glp-401.mjs";
import { GLP_402 } from "./cards-data/glp-402.mjs";
import { GLP_403 } from "./cards-data/glp-403.mjs";
import { GLP_404 } from "./cards-data/glp-404.mjs";
import { GLP_405 } from "./cards-data/glp-405.mjs";
import { POI_301 } from "./cards-data/poi-301.mjs";
import { POI_302 } from "./cards-data/poi-302.mjs";
import { POI_303 } from "./cards-data/poi-303.mjs";
import { POI_304 } from "./cards-data/poi-304.mjs";
import { POI_305 } from "./cards-data/poi-305.mjs";
import { POI_306 } from "./cards-data/poi-306.mjs";

const CLASE_1 = "Clase 1 · Dios habla: la comunicación en la perspectiva bíblica";
const CLASE_2 = "Clase 2 · Comunicar para servir: comunicación y ministerio";
const CLASE_3 = "Clase 3 · Seis principios para comunicar con propósito";
const CLASE_4 = "Clase 4 · Comunicar en la congregación: necesidades, canales y discernimiento";

export const LESSON_CARDS = {
  ...FDC_102,
  ...FDC_103,
  ...FDC_104,
  ...FDC_105,
  ...FDC_106,
  ...FTP_201,
  ...FTP_202,
  ...FTP_203,
  ...FTP_204,
  ...FTP_205,
  ...FTP_206,
  ...GLP_401,
  ...GLP_402,
  ...GLP_403,
  ...GLP_404,
  ...GLP_405,
  ...POI_301,
  ...POI_302,
  ...POI_303,
  ...POI_304,
  ...POI_305,
  ...POI_306,
  [CLASE_1]: [
    {
      id: "r1",
      type: "read",
      title: "Qué vas a lograr",
      body: "Al terminar esta clase podrás:\n\n- Explicar por qué la Biblia presenta a Dios como un Dios que **habla**.\n- Distinguir **palabra**, **testimonio** y **responsabilidad**.\n- Reconocer formas de comunicación en el Antiguo y en el Nuevo Testamento.\n\nSon tarjetas cortas. Algunas traen una pregunta: hay que acertarla para seguir.",
    },
    {
      id: "r2",
      type: "read",
      title: "Todo mensaje produce efectos",
      body: "Piensa en el último mensaje del grupo de WhatsApp de tu congregación. Alguien lo escribió, decenas de personas lo leyeron y cada una reaccionó. Informó, animó, confundió o molestó a alguien.\n\n**Comunicar siempre produce efectos.** La Biblia lo toma muy en serio: desde su primera página, Dios aparece hablando.",
    },
    {
      id: "r3",
      type: "read",
      title: "Comunicar es relacionarse",
      body: "En Génesis 2:19-20, Adán pone nombre a los animales: usa el lenguaje para ordenar el mundo que Dios le confió.\n\nEn Génesis 3:8-9, Dios busca al hombre y le pregunta «¿Dónde estás tú?». **La relación con Dios se expresa en diálogo.**\n\nPor eso comunicar no es solo transmitir datos: es crear y sostener relaciones. Un mensaje correcto dicho con dureza puede dañar; uno sencillo dicho con amor puede edificar.",
    },
    {
      id: "c1",
      type: "choice",
      label: "Completa",
      prompt: "Completa la idea: comunicar no es solo transmitir datos, es…",
      options: [
        "repetir lo que ya se dijo",
        "crear y sostener relaciones",
        "hablar sin esperar respuesta",
      ],
      correct: 1,
      why: "Dios busca al hombre y le habla en Génesis 3:9. Comunicar sostiene relaciones.",
      review: "r3",
    },
    {
      id: "r4",
      type: "read",
      title: "Dios es fuente de verdad",
      body: "La creación comienza con una palabra: «Y dijo Dios» (Génesis 1:3). Lo que Dios dice, sucede (Isaías 55:10-11). Jesucristo es el Verbo, la Palabra que se hizo carne y habitó entre nosotros (Juan 1:1 y 1:14).\n\nDe aquí sale el primer principio del curso:\n\n**Quien comunica en nombre de la Iglesia comunica en nombre de un Dios que es verdad.**",
    },
    {
      id: "c2",
      type: "choice",
      label: "Caso",
      prompt:
        "Una congregación publica «gran campaña con miles de asistentes», pero asistieron unas doscientas personas. ¿Por qué es un problema, según esta clase?",
      options: [
        "Porque la imagen no tenía buen diseño",
        "Porque contradice al Dios que anuncia y afecta el testimonio",
        "Porque se publicó en la tarde",
        "No es un problema: la intención era animar",
      ],
      correct: 1,
      why: "Aunque la intención sea animar, un dato inflado no es verdadero y afecta el testimonio.",
      review: "r4",
    },
    {
      id: "r5",
      type: "read",
      title: "Palabra, testimonio y responsabilidad",
      body: "Tres conceptos van juntos en la Biblia:\n\n- **La palabra** es lo que se dice (Proverbios 18:21; Santiago 3:5).\n- **El testimonio** es lo que respalda lo que se dice. Un testigo no solo habla: da fe de lo que vio y vive (Hechos 1:8).\n- **La responsabilidad** es el deber de responder por lo dicho (Mateo 12:36-37).",
    },
    {
      id: "c3",
      type: "choice",
      label: "Resalta",
      prompt:
        "«Un testigo no solo habla: da fe de lo que vio y vive». ¿A cuál concepto corresponde?",
      options: ["La palabra", "La responsabilidad", "El testimonio"],
      correct: 2,
      why: "El testimonio es lo que respalda lo que se dice.",
      review: "r5",
    },
    {
      id: "r6",
      type: "read",
      title: "Y en comunicaciones, ¿qué significa?",
      body: "- Cada pieza que publicamos es **palabra**.\n- Nuestra conducta y la de la congregación son el **testimonio** que la respalda.\n- Siempre debemos poder **responder** por lo publicado.",
    },
    {
      id: "c4",
      type: "choice",
      label: "Caso",
      prompt:
        "Te preguntan de dónde salió una cifra que publicaste y no puedes explicarlo. ¿Qué concepto quedó sin cumplirse?",
      options: [
        "La responsabilidad: poder responder por lo publicado",
        "La palabra: no se dijo nada",
        "El Antiguo Testamento",
      ],
      correct: 0,
      why: "Responsabilidad es el deber de responder por lo dicho o publicado.",
      review: "r6",
    },
    {
      id: "r7",
      type: "read",
      title: "Antiguo Testamento: tres formas",
      body: "- **Éxodo 4:10-12.** Moisés se excusa por no ser elocuente y Dios promete estar con su boca. *La capacidad viene de Dios; la falta de experiencia no es excusa para no servir.*\n- **Nehemías 8:8.** Leen la ley, explican el sentido y el pueblo entiende. *Comunicar es lograr que el otro comprenda, no solo hablar.*\n- **Habacuc 2:2.** Escribir la visión con claridad en tablas. *La claridad y el formato importan para que el mensaje llegue.*",
    },
    {
      id: "r8",
      type: "read",
      title: "Nuevo Testamento: tres formas",
      body: "- **Hechos 2:6-8.** En Pentecostés cada uno oye el mensaje en su propia lengua. *El mensaje se hace comprensible para cada público.*\n- **Lucas 1:1-4.** Lucas investiga con diligencia y escribe en orden. *Investigar y ordenar la información antes de publicarla.*\n- **Hechos 17:22-31.** Pablo parte de lo que conocen los atenienses para anunciar a Dios. *Conocer al público y adaptar el punto de partida sin cambiar el mensaje.*",
    },
    {
      id: "o1",
      type: "order",
      label: "Ordena",
      prompt: "Ordena lo que ocurre en Nehemías 8:8. Toca los pasos en el orden correcto.",
      items: ["Leen la ley", "Explican el sentido", "El pueblo entiende"],
      why: "Se lee, se explica y el resultado es que el pueblo comprende.",
      review: "r7",
    },
    {
      id: "c5",
      type: "choice",
      label: "Caso",
      prompt:
        "En un culto, el anuncio de una actividad se lee tan rápido que nadie entiende la fecha. Según Nehemías 8:8, ¿qué faltó?",
      options: ["Un micrófono mejor", "Que el pueblo entendiera", "Más personas leyendo"],
      correct: 1,
      why: "El objetivo era que el pueblo entendiera; el anuncio falló aunque se haya leído.",
      review: "r7",
    },
    {
      id: "r9",
      type: "read",
      title: "Para llevar",
      body: "Dios se revela hablando y su palabra es verdadera. Quien comunica en la Iglesia comparte esa responsabilidad: su palabra debe estar respaldada por el testimonio.\n\n**Antes de seguir, piensa:** ¿qué dice de Dios el último mensaje que publiqué o compartí? ¿Era verdadero, claro y respaldado por mi testimonio?",
    },
  ],

  [CLASE_2]: [
    {
      id: "r1",
      type: "read",
      title: "Qué vas a lograr",
      body: "Al terminar esta clase podrás:\n\n- Explicar por qué comunicar es un **ministerio** y no solo una tarea técnica.\n- Clasificar un mensaje como evangelístico, de edificación, informativo o institucional.\n- Describir al receptor antes de escribir un mensaje.\n- Entender al comunicador como **colaborador** dentro de un equipo.",
    },
    {
      id: "r2",
      type: "read",
      title: "Más que manejar cámaras",
      body: "En muchas congregaciones el equipo de medios es «los que manejan las cámaras». Esa descripción es cierta, pero incompleta.\n\nDetrás de cada cámara y cada diseño hay un propósito: que el mensaje de Dios llegue a quien lo necesita y que la iglesia crezca en fe y en unidad.",
    },
    {
      id: "r3",
      type: "read",
      title: "Comunicar es servir",
      body: "Jesús dijo que no vino para ser servido, sino para servir (Marcos 10:45). Ese es el modelo de todo ministerio. 1 Pedro 4:10-11 pide usar el don recibido para servir a los demás.\n\nPara el equipo de comunicaciones significa tres cosas:\n\n- El protagonista no es el comunicador sino **el mensaje y las personas que lo reciben**.\n- La calidad del trabajo es una forma de honrar a Dios, no de lucirse.\n- Servir incluye las tareas que nadie ve: revisar una fecha, organizar archivos, llegar antes a probar el sonido.",
    },
    {
      id: "c1",
      type: "choice",
      label: "Caso",
      prompt:
        "El equipo edita el video de una convención y se centra en tomas del propio equipo trabajando. Según la clase, ¿qué está mal?",
      options: [
        "El video es muy largo",
        "El protagonista debería ser lo que Dios hizo en el evento",
        "Falta música",
        "Nada: el video es bonito",
      ],
      correct: 1,
      why: "El protagonista no es el comunicador sino el mensaje y las personas que lo reciben.",
      review: "r3",
    },
    {
      id: "r4",
      type: "read",
      title: "Dos grandes propósitos",
      body: "- **Evangelizar:** anunciar el evangelio a quienes no lo conocen. Jesús envió a sus discípulos a todas las naciones (Mateo 28:19-20). La fe viene por el oír la palabra de Dios (Romanos 10:14-17).\n- **Edificar:** fortalecer a quienes ya creen. Todo se haga para edificación (1 Corintios 14:26) y nuestras palabras sean buenas para edificar (Efesios 4:29).",
    },
    {
      id: "c2",
      type: "choice",
      label: "Completa",
      prompt: "Fortalecer la fe de quienes ya creen es…",
      options: ["Evangelizar", "Informar", "Edificar"],
      correct: 2,
      why: "Evangelizar es anunciar a quien no conoce el evangelio; edificar es fortalecer a quienes ya creen.",
      review: "r4",
    },
    {
      id: "r5",
      type: "read",
      title: "Cuatro tipos de mensaje",
      body: "A los dos propósitos se suman dos funciones prácticas:\n\n- **Evangelístico.** Anunciar el evangelio. *Ej.: video con un testimonio de transformación e invitación a un culto.*\n- **De edificación.** Fortalecer la fe. *Ej.: reflexión bíblica breve para la semana.*\n- **Informativo.** Dar datos prácticos. *Ej.: cambio de horario del culto de oración.*\n- **Institucional.** Comunicar decisiones u orientaciones de la Iglesia. *Ej.: comunicado oficial del distrito.*\n\nUn mensaje puede cumplir varias funciones, pero conviene saber cuál es la **principal**.",
    },
    {
      id: "c3",
      type: "choice",
      label: "Clasifica",
      prompt: "«Cambio de horario del culto de oración». ¿Qué tipo de mensaje es?",
      options: ["Evangelístico", "Informativo", "De edificación", "Institucional"],
      correct: 1,
      why: "Da a conocer un dato práctico: es informativo.",
      review: "r5",
    },
    {
      id: "c4",
      type: "choice",
      label: "Clasifica",
      prompt:
        "Un video con el testimonio de una persona transformada, que invita a un culto. ¿Qué tipo de mensaje es?",
      options: ["Evangelístico", "Institucional", "Informativo"],
      correct: 0,
      why: "Anuncia el evangelio a quien no lo conoce y lo invita: es evangelístico.",
      review: "r5",
    },
    {
      id: "r6",
      type: "read",
      title: "El mensaje no cambia; la forma sí",
      body: "Jesús enseñaba con parábolas «conforme a lo que podían oír» (Marcos 4:33). Con la mujer samaritana empezó por el agua, algo cotidiano (Juan 4:7-26). Pablo se hizo «de todo a todos» (1 Corintios 9:22).\n\n**El mensaje no cambia:** el evangelio es el mismo.\n**La forma sí se adapta** al receptor: su edad, su lenguaje, su situación y el medio.\n\nAntes de escribir, pregúntate: ¿quién lo va a leer, qué sabe ya y qué necesita?",
    },
    {
      id: "c5",
      type: "choice",
      label: "Caso",
      prompt:
        "Un afiche para invitar al barrio dice «avivamiento ungido en el poder del Espíritu». Para un vecino que nunca ha ido a una iglesia, ¿qué ajuste propone la clase?",
      options: [
        "Agregar más versículos al afiche",
        "Hacerlo más largo y detallado",
        "Reescribirlo en lenguaje sencillo que él entienda",
      ],
      correct: 2,
      why: "Una versión para ese público podría decir: «¿Necesitas esperanza? Te invitamos este sábado a las 7:00 p. m.».",
      review: "r6",
    },
    {
      id: "r7",
      type: "read",
      title: "Nadie hace solo la obra",
      body: "Pablo dice que él plantó, Apolos regó, pero **Dios dio el crecimiento**, y que todos son colaboradores de Dios (1 Corintios 3:6-9). En Éxodo 17:12, Aarón y Hur sostienen los brazos de Moisés.\n\nEl comunicador trabaja en equipo con el pastor, los líderes y los demás servidores. Su tarea es sostener y amplificar la obra de la congregación, no competir con ella ni actuar por su cuenta.",
    },
    {
      id: "o1",
      type: "order",
      label: "Ordena",
      prompt: "Ordena según 1 Corintios 3:6-9. Toca los pasos en el orden correcto.",
      items: ["Pablo plantó", "Apolos regó", "Dios dio el crecimiento"],
      why: "Todos colaboran, pero el crecimiento lo da Dios.",
      review: "r7",
    },
    {
      id: "r8",
      type: "read",
      title: "Para llevar",
      body: "Comunicar en la Iglesia es servir: el mensaje no cambia, pero se adapta a quien lo recibe, y el comunicador trabaja como colaborador.\n\n**Antes de seguir, piensa:** en las tres últimas publicaciones de tu congregación, ¿cuál era su propósito principal, para quién estaban escritas y quién era el protagonista?",
    },
  ],

  [CLASE_3]: [
    {
      id: "r1",
      type: "read",
      title: "Un filtro para todo lo que se publica",
      body: "En la clase 1 vimos por qué comunicar es una responsabilidad y en la clase 2 para qué comunicamos. Ahora pasamos al **cómo**.\n\nLos seis principios funcionan como un filtro: todo lo que publique un equipo de comunicaciones debería pasar por ellos antes de salir. Los verás uno por uno, cada uno con un caso.",
    },
    {
      id: "r2",
      type: "read",
      title: "1. Verdad",
      body: "Dios es verdad, y su pueblo debe hablar verdad (Éxodo 20:16; Efesios 4:25; 2 Corintios 4:2).\n\nEn la práctica: no inventar ni inflar cifras, no presentar como confirmado lo que no lo está, citar bien la Biblia y no atribuir frases a quien no las dijo.",
    },
    {
      id: "c1",
      type: "choice",
      label: "Caso",
      prompt:
        "«¡Más de 500 personas recibieron a Cristo!», cuando nadie hizo el conteo. ¿Qué principio incumple?",
      options: ["Pertinencia", "Amor y respeto", "Verdad"],
      correct: 2,
      why: "No se deben inventar ni inflar cifras. Una corrección: «Damos gracias a Dios por las personas que entregaron su vida a Cristo».",
      review: "r2",
    },
    {
      id: "r3",
      type: "read",
      title: "2. Claridad",
      body: "Si la trompeta da un sonido incierto, nadie se prepara para la batalla; si no se habla de forma comprensible, las palabras se las lleva el viento (1 Corintios 14:8-9).\n\nEn la práctica: un anuncio claro responde **qué, cuándo, dónde, para quién y qué debo hacer**. Usa frases cortas y evita palabras que tu público no conoce.",
    },
    {
      id: "c2",
      type: "choice",
      label: "Caso",
      prompt: "«Vigilia el viernes, no falten». ¿Qué le falta a este anuncio?",
      options: [
        "Un versículo bíblico",
        "La hora, el lugar y para quién es",
        "Más emojis",
        "Un título más largo",
      ],
      correct: 1,
      why: "Un anuncio claro responde qué, cuándo, dónde, para quién y qué debo hacer.",
      review: "r3",
    },
    {
      id: "r4",
      type: "read",
      title: "3. Pertinencia",
      body: "La palabra dicha a su tiempo es buena (Proverbios 15:23). **Pertinente** es lo que corresponde al momento, al lugar y al público.\n\nEn la práctica: no publicar un anuncio festivo el día de un duelo en la congregación, no saturar el grupo con mensajes que no le interesan a la mayoría y elegir el canal adecuado para cada mensaje.",
    },
    {
      id: "c3",
      type: "choice",
      label: "Caso",
      prompt:
        "Se publica un anuncio festivo el día de un duelo en la congregación. ¿Qué principio incumple?",
      options: ["Pertinencia", "Verdad", "Claridad"],
      correct: 0,
      why: "No corresponde al momento: falta pertinencia.",
      review: "r4",
    },
    {
      id: "r5",
      type: "read",
      title: "4. Amor y respeto",
      body: "Hay que seguir la verdad **en amor** (Efesios 4:15). La palabra sea siempre con gracia (Colosenses 4:6). La regla de oro aplica también a lo que publicamos (Mateo 7:12).\n\nEn la práctica: no burlarse ni exponer a nadie, no usar indirectas en público, hablar con respeto de otras iglesias y personas, y cuidar la dignidad de quienes aparecen en fotos o testimonios.",
    },
    {
      id: "c4",
      type: "choice",
      label: "Caso",
      prompt:
        "Alguien publica: «Algunos que no vinieron al aseo ya saben quiénes son». ¿Qué debió hacer?",
      options: [
        "Repetirlo en cada grupo para que se entere todo el mundo",
        "Dejarlo así: no menciona nombres",
        "Ignorar el problema para siempre",
        "Hablar en privado con cada persona",
      ],
      correct: 3,
      why: "Es una indirecta pública. Jesús manda hablar primero en privado (Mateo 18:15).",
      review: "r5",
    },
    {
      id: "r6",
      type: "read",
      title: "5. Prudencia y responsabilidad",
      body: "Sé pronto para oír y tardo para hablar (Santiago 1:19). Responder antes de oír es necedad (Proverbios 18:13).\n\nEn la práctica: no publicar con rabia ni con prisa, **verificar antes de compartir**, consultar al pastor o al responsable cuando el tema es delicado y nunca resolver conflictos en público.",
    },
    {
      id: "c5",
      type: "choice",
      label: "Caso",
      prompt:
        "Compartes en el grupo la noticia de un accidente de un hermano antes de confirmarla con la familia. ¿Qué principio incumples?",
      options: ["Coherencia", "Prudencia", "Claridad"],
      correct: 1,
      why: "Prudencia: verificar antes de compartir y no publicar con prisa.",
      review: "r6",
    },
    {
      id: "r7",
      type: "read",
      title: "6. Coherencia",
      body: "Jesús pidió que el sí sea sí y el no sea no (Mateo 5:37). Pablo pidió a Timoteo ser ejemplo en palabra y conducta (1 Timoteo 4:12).\n\nEn la práctica: **lo que la congregación anuncia debe cumplirse** (si se dice «empezamos puntual», se empieza puntual), y la vida digital del comunicador debe estar de acuerdo con lo que publica en nombre de la Iglesia.",
    },
    {
      id: "c6",
      type: "choice",
      label: "Caso",
      prompt:
        "El anuncio dice «empezamos puntual», pero el culto empieza 40 minutos tarde. ¿Qué principio falla?",
      options: ["La claridad", "La pertinencia", "La coherencia"],
      correct: 2,
      why: "Lo que se anuncia debe cumplirse.",
      review: "r7",
    },
    {
      id: "r8",
      type: "read",
      title: "El filtro de los seis principios",
      body: "- **Verdad:** ¿todo lo que dice es cierto y está verificado?\n- **Claridad:** ¿cualquiera entiende qué, cuándo, dónde y qué hacer?\n- **Pertinencia:** ¿es el momento, el canal y el público adecuados?\n- **Amor y respeto:** ¿edifica y respeta a todas las personas mencionadas?\n- **Prudencia:** ¿lo pensé con calma y consulté si era necesario?\n- **Coherencia:** ¿lo que anunciamos se va a cumplir y concuerda con nuestro testimonio?",
    },
    {
      id: "o1",
      type: "order",
      label: "Ordena",
      prompt: "Ordena los seis principios como los viste en la clase. Toca en el orden correcto.",
      items: ["Verdad", "Claridad", "Pertinencia", "Amor y respeto", "Prudencia", "Coherencia"],
      why: "El orden de la clase: verdad, claridad, pertinencia, amor y respeto, prudencia y coherencia.",
      review: "r8",
    },
    {
      id: "r9",
      type: "read",
      title: "Para llevar",
      body: "Los seis principios son un filtro que protege el mensaje, a las personas y el testimonio de la Iglesia. En la clase 4 los aplicaremos a la realidad de una congregación.\n\n**Antes de seguir, piensa:** toma el último anuncio que escribiste o compartiste y pásalo por las seis preguntas. ¿Cuántas cumple?",
    },
  ],

  [CLASE_4]: [
    {
      id: "r1",
      type: "read",
      title: "Mira tu congregación como comunicador",
      body: "Una congregación comunica todo el tiempo: en los anuncios del culto, en la cartelera, en el grupo de WhatsApp, en sus redes, en la forma en que recibe a un visitante. Algunas cosas funcionan y otras no.\n\nEn esta clase aprenderás a mirar tu congregación con ojos de comunicador y a decidir con discernimiento.",
    },
    {
      id: "r2",
      type: "read",
      title: "Un problema de atención que también era de comunicación",
      body: "En Hechos 6:1-4 la iglesia de Jerusalén crecía y surgió una murmuración: las viudas de los griegos eran desatendidas. Los apóstoles convocaron a la multitud, explicaron el problema y propusieron una solución que agradó a todos.\n\nSe resolvió **hablando con claridad y organizando el servicio**.",
    },
    {
      id: "r3",
      type: "read",
      title: "Cinco necesidades de comunicación",
      body: "- **Informar:** que todos sepan horarios, actividades y cambios.\n- **Integrar:** que los nuevos se sientan parte y sepan cómo participar.\n- **Edificar:** que los creyentes reciban ánimo y enseñanza durante la semana.\n- **Alcanzar:** que la comunidad que rodea al templo conozca el evangelio.\n- **Coordinar:** que los líderes y equipos trabajen alineados.",
    },
    {
      id: "c1",
      type: "choice",
      label: "Caso",
      prompt:
        "Una congregación quiere que quienes llegan por primera vez se sientan parte y sepan cómo participar. ¿Qué necesidad atiende?",
      options: ["Informar", "Integrar", "Coordinar", "Alcanzar"],
      correct: 1,
      why: "Integrar: que los nuevos se sientan parte y sepan cómo participar.",
      review: "r3",
    },
    {
      id: "r4",
      type: "read",
      title: "Comunicación interna y externa",
      body: "- **Interna** (miembros, líderes y equipos): anuncios en el culto, grupos de WhatsApp, cartelera. Puede usar términos que la iglesia conoce. *Riesgo: saturar o desinformar a la congregación.*\n- **Externa** (vecinos, visitantes, público en redes): redes públicas, afiches en el barrio, invitaciones personales. Usa **lenguaje sencillo**, sin palabras que un visitante no entienda. *Riesgo: dar una imagen confusa de la Iglesia.*",
    },
    {
      id: "c2",
      type: "choice",
      label: "Caso",
      prompt: "Vas a diseñar un afiche para el barrio. ¿Qué lenguaje conviene?",
      options: [
        "Lenguaje sencillo que un visitante entienda",
        "Términos que solo conoce la iglesia",
        "El mismo lenguaje de las reuniones de líderes",
      ],
      correct: 0,
      why: "En la comunicación externa se usa lenguaje sencillo, sin palabras que un visitante no entienda.",
      review: "r4",
    },
    {
      id: "r5",
      type: "read",
      title: "La carta de Jerusalén (Hechos 15:22-31)",
      body: "Hubo una discusión importante en la iglesia. Los apóstoles y ancianos se reunieron, deliberaron y llegaron a una decisión. Así la comunicaron:\n\n1. La decisión se tomó con los líderes y la iglesia: el mensaje estaba **autorizado**.\n2. Se escribió una **carta clara**, con el contexto y lo que se pedía.\n3. Se envió con **mensajeros de confianza** (Judas y Silas).\n4. Se **leyó a la congregación** reunida.\n5. **Resultado:** la iglesia se gozó por la consolación que recibió.",
    },
    {
      id: "o1",
      type: "order",
      label: "Ordena",
      prompt: "Ordena cómo se comunicó la decisión de Jerusalén. Toca en el orden correcto.",
      items: [
        "Decisión autorizada por líderes e iglesia",
        "Carta clara con el contexto",
        "Envío con mensajeros de confianza",
        "Lectura a la congregación reunida",
        "La iglesia se goza por la consolación",
      ],
      why: "Autorizada, clara, bien entregada y orientada a edificar: un modelo de comunicación institucional.",
      review: "r5",
    },
    {
      id: "r6",
      type: "read",
      title: "Cinco preguntas antes de publicar",
      body: "Pablo enseña que todo es lícito, pero no todo conviene ni todo edifica (1 Corintios 10:23). Antes de publicar, hazte estas cinco preguntas:\n\n1. **¿Para qué?** ¿Evangelizar, edificar, informar o algo institucional?\n2. **¿Para quién?** ¿Qué necesita saber o sentir?\n3. **¿Pasa el filtro?** ¿Cumple los seis principios?\n4. **¿Está autorizado?** ¿Lo aprobó quien corresponde?\n5. **¿Por dónde y cuándo?** ¿Canal y momento adecuados?\n\nSi alguna respuesta es «no» o «no sé», la publicación se ajusta o se espera.",
    },
    {
      id: "c3",
      type: "choice",
      label: "Caso",
      prompt:
        "Un joven quiere responder en los comentarios a alguien que criticó a la iglesia. ¿Qué pregunta de discernimiento debe hacerse?",
      options: [
        "¿Para quién es?",
        "¿Pasa el filtro?",
        "¿Está autorizado para hablar por la congregación?",
      ],
      correct: 2,
      why: "No está autorizado para hablar en nombre de la congregación; consulta primero con el responsable.",
      review: "r6",
    },
    {
      id: "c4",
      type: "choice",
      label: "Caso",
      prompt:
        "Un líder quiere publicar en la página pública de la congregación la lista de hermanos enfermos para que oren por ellos. ¿Qué dice la clase?",
      options: [
        "Nada falla: orar siempre es bueno",
        "Falla la claridad: mejor poner más detalles",
        "Falla la coherencia: mejor borrarla",
        "Falla la prudencia y la privacidad: mejor un canal interno, sin detalles médicos y con permiso de cada persona",
      ],
      correct: 3,
      why: "Compartir la petición en un canal interno, sin detalles médicos y con el permiso de cada persona.",
      review: "r6",
    },
    {
      id: "r7",
      type: "read",
      title: "Para llevar",
      body: "Viste que Dios se revela hablando, que comunicar es servir, que seis principios guían cada mensaje y que el discernimiento decide qué publicar.\n\nDespués de las preguntas de la clase, el curso continúa con el proyecto y la evaluación final.\n\n**Antes de seguir, piensa:** en tu congregación, ¿cuál de las cinco necesidades (informar, integrar, edificar, alcanzar, coordinar) está mejor atendida y cuál está más descuidada?",
    },
  ],
};

/** Devuelve las tarjetas de una clase por su título exacto, o null si la clase no tiene. */
export function getLessonCards(title) {
  const cards = LESSON_CARDS[String(title ?? "")];
  return Array.isArray(cards) && cards.length ? cards : null;
}

/**
 * Orden barajado y estable para una tarjeta "order": nunca queda igual al orden correcto.
 * Devuelve índices de `items` en el orden en que se muestran.
 */
export function shuffledOrder(card) {
  const n = card.items.length;
  let seed = 0;
  for (const ch of card.id + card.prompt) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const indexes = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i -= 1) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [indexes[i], indexes[j]] = [indexes[j], indexes[i]];
  }
  const sorted = indexes.every((value, i) => value === i);
  if (sorted) indexes.push(indexes.shift());
  return indexes;
}
