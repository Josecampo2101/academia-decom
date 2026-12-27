// FDC-104 · Fundamentos de comunicación y lenguaje.
import { C, R, deck, V } from "../card-helpers.mjs";

export const FDC_104 = {
  "Clase 1 · ¿Qué pasa cuando comunicamos? Conceptos fundamentales": deck(
    R(
      "¿Qué falló?",
      "El pastor anuncia: «el sábado nos vemos para la actividad». El sábado llegan diez personas a las 8:00 a. m. y otras veinte a las 3:00 p. m.\n\n¿Qué falló? Para responder hay que entender qué pasa cuando comunicamos.",
    ),
    V(
      "Un anuncio, dos horarios",
      "lenguaje-que-fallo",
      "Lo que el mensaje no dice, cada persona lo completa como puede.",
      "El anuncio «El sábado nos vemos para la actividad» se divide en dos: diez personas llegan a las 8:00 a. m. y veinte a las 3:00 p. m. Faltaba decir qué actividad y a qué hora.",
    ),
    R(
      "Qué es comunicar",
      "Comunicar viene del latín *communicare*: **poner en común**.\n\nNo es solo enviar un mensaje: es lograr que otra persona **comparta un significado**. Si el mensaje salió pero no se entendió, la comunicación no se completó.",
    ),
    C(
      "Completa",
      "Si el mensaje salió pero no se entendió…",
      "la comunicación no se completó",
      ["la comunicación fue exitosa", "el receptor tiene toda la culpa"],
      "Comunicar es lograr que otro comparta un significado.",
    ),
    R(
      "Los seis elementos",
      "- **Emisor:** quien produce el mensaje (el pastor, el equipo de medios).\n- **Receptor:** quien lo recibe e interpreta (la congregación, un visitante).\n- **Mensaje:** lo que se quiere comunicar.\n- **Código:** el sistema de signos (español, imágenes, señas).\n- **Canal:** el medio por donde viaja (la voz, WhatsApp, un afiche).\n- **Contexto:** la situación en que ocurre (un culto, un velorio, una celebración).",
    ),
    V(
      "Los seis elementos en un anuncio",
      "lenguaje-seis-elementos",
      "Si falla uno solo, el mensaje puede no llegar.",
      "El pastor, emisor, envía el mensaje «sábado: jornada de aseo» a la congregación, receptor. El código es el español, el canal es WhatsApp y todo ocurre en un contexto, el anuncio del culto.",
    ),
    C(
      "Clasifica",
      "En «el sábado hay jornada de aseo» enviado por WhatsApp, ¿qué elemento es WhatsApp?",
      "El canal",
      ["El código", "El emisor", "El contexto"],
      "El canal es el medio por donde viaja el mensaje.",
    ),
    R(
      "Retroalimentación y ruido",
      "La **retroalimentación** es la respuesta del receptor que permite saber si el mensaje llegó: una pregunta, una confirmación, un «me interesa».\n\nEl **ruido** es todo lo que interfiere:\n\n- **Físico:** un micrófono que falla, una imagen borrosa.\n- **Semántico:** palabras que el receptor no entiende o entiende distinto.\n- **Psicológico:** prejuicios, cansancio o emociones que bloquean la escucha.\n- **Técnico o de canal:** un grupo de WhatsApp saturado.",
    ),
    V(
      "Lo que se atraviesa en el camino",
      "lenguaje-ruido",
      "La retroalimentación te avisa que hubo ruido: por eso conviene preguntar.",
      "Un mensaje va del emisor al receptor y el ruido lo interrumpe; de regreso va la retroalimentación. Ruido físico: micrófono que falla. Semántico: palabra confusa. Psicológico: cansancio. De canal: grupo saturado.",
    ),
    C(
      "Clasifica",
      "«La actividad» no decía cuál actividad era. ¿Qué tipo de ruido es?",
      "Semántico",
      ["Físico", "Psicológico", "Técnico"],
      "Las palabras no se entendieron con claridad.",
    ),
    C(
      "Clasifica",
      "Un micrófono que falla durante el anuncio es ruido…",
      "físico",
      ["semántico", "psicológico", "de retroalimentación"],
      "El ruido físico es un fallo del equipo o la imagen.",
    ),
    R(
      "Para llevar",
      "Comunicar es poner en común un significado, y el ruido siempre está presente. En la clase 2 veremos modelos que ayudan a analizar la comunicación.\n\n**Antes de seguir:** recuerda un malentendido reciente en tu congregación. ¿Qué elemento falló?",
    ),
  ),

  "Clase 2 · Modelos y funciones de la comunicación": deck(
    R(
      "Un modelo es un mapa",
      "Un modelo simplifica la realidad para entenderla. Los comunicadores los usan para **planear y revisar** sus mensajes.",
    ),
    R(
      "Tres modelos básicos",
      "- **Lineal (Shannon y Weaver, 1949):** fuente → transmisor → canal con ruido → receptor → destino. Sirve para lo técnico: ¿se oyó?, ¿se vio?\n- **Lasswell (1948):** ¿quién dice qué, por qué canal, a quién y con qué efecto? Muy útil para planear cualquier publicación.\n- **Circular:** emisor y receptor intercambian roles; la retroalimentación cierra el ciclo. Describe mejor una conversación o una comunidad en redes.",
    ),
    V(
      "Tres mapas de lo mismo",
      "lenguaje-tres-modelos",
      "Escoge el modelo según lo que necesites: revisar, planear o conversar.",
      "Lineal: fuente, canal con ruido y destino, en una sola dirección. Lasswell: quién, qué, canal, a quién y efecto. Circular: dos personas que hablan, responden y cambian de papel.",
    ),
    C(
      "Clasifica",
      "Quieres planear un afiche respondiendo «quién, qué, por qué canal, a quién y con qué efecto». ¿Qué modelo usas?",
      "El de Lasswell",
      ["El modelo lineal", "El modelo circular"],
      "Lasswell responde cinco preguntas útiles para planear.",
    ),
    C(
      "Caso",
      "En un afiche no puedes responder a quién va dirigido. ¿Qué dice la clase?",
      "El afiche no está listo",
      ["Está listo: lo importante es el diseño", "Se publica y se ve qué pasa"],
      "Si no puedes responder alguna de las preguntas, no está listo.",
    ),
    R(
      "Niveles de comunicación",
      "- **Interpersonal:** dos personas (una consejería).\n- **Grupal:** un grupo pequeño (la reunión del equipo).\n- **Institucional:** una organización hacia sus públicos (un comunicado del distrito).",
    ),
    V(
      "Las cinco preguntas en un afiche",
      "lenguaje-lasswell",
      "Si no puedes responder alguna, al afiche le falta algo.",
      "Afiche de una noche de jóvenes con cinco notas: quién, la congregación; qué dice, que hay noche de jóvenes; a quién, jóvenes del barrio; por qué canal, afiche y redes; con qué efecto, que se inscriban.",
    ),
    R(
      "Funciones del lenguaje (Jakobson)",
      "- **Informativa:** datos. *«El culto es a las 7:00 p. m.»*\n- **Expresiva:** lo que siente el emisor. *«¡Qué bendición fue la vigilia!»*\n- **Apelativa:** que el receptor actúe. *«Inscríbete hoy.»*\n- **Fática:** abrir o mantener el contacto. *«¿Me escuchan bien?»*\n- **Metalingüística:** explicar el propio código. *«Vigilia significa reunión de oración en la noche.»*\n- **Poética:** la forma bella. *Un eslogan con rima.*",
    ),
    C(
      "Clasifica",
      "«Inscríbete hoy». ¿Qué función del lenguaje predomina?",
      "Apelativa",
      ["Informativa", "Expresiva", "Poética"],
      "Busca que el receptor actúe.",
    ),
    C(
      "Clasifica",
      "«¿Me escuchan bien en la transmisión?». ¿Qué función es?",
      "Fática",
      ["Referencial", "Metalingüística", "Apelativa"],
      "Abre o mantiene el contacto.",
    ),
    R(
      "Verbal y no verbal",
      "La comunicación **verbal** usa palabras, orales o escritas. La **no verbal** usa gestos, tono de voz, postura, imágenes, colores y hasta el silencio.\n\nEn un video, si las palabras dicen «estamos felices» pero los rostros se ven aburridos, **el público cree a lo no verbal**.",
    ),
    V(
      "¿A quién le crees?",
      "lenguaje-no-verbal",
      "Las mismas palabras cambian según el rostro que las dice.",
      "Dos personas dicen «¡Estamos felices!». La primera tiene cara de aburrimiento y el público no le cree. La segunda sonríe y el público sí le cree.",
    ),
    C(
      "Caso",
      "En un video las palabras dicen «estamos felices», pero los rostros se ven aburridos. ¿Qué cree el público?",
      "Lo no verbal",
      ["Las palabras", "Nada de lo anterior"],
      "Se cree a los gestos y rostros.",
    ),
    R(
      "Para llevar",
      "Los modelos sirven para planear y revisar. En la clase 3 nos centraremos en la pieza clave de Lasswell: ¿a quién le hablamos?\n\n**Antes de seguir:** toma la última publicación de tu congregación y responde las cinco preguntas de Lasswell.",
    ),
  ),

  "Clase 3 · Público, contexto y mensaje": deck(
    R(
      "«Todo el mundo» no es un público",
      "Un mensaje pensado para todos suele no llegarle a nadie. El buen comunicador sabe **exactamente a quién le habla**.\n\nUn público es un grupo de personas con características y necesidades parecidas frente a un mensaje: niños, jóvenes, adultos, adultos mayores, nuevos creyentes, líderes, visitantes, vecinos.",
    ),
    C(
      "Completa",
      "Un mensaje pensado para «todo el mundo» suele…",
      "no llegarle a nadie",
      ["llegarle a todos por igual", "ser el más eficaz"],
      "Hay que saber exactamente a quién se le habla.",
    ),
    R(
      "La ficha de público",
      "Antes de escribir, responde:\n\n1. ¿Quiénes son?\n2. ¿Qué saben ya del tema?\n3. ¿Qué les interesa o preocupa?\n4. ¿Dónde se informan?\n5. ¿Qué lenguaje usan?\n6. ¿Qué queremos que hagan?",
    ),
    V(
      "Una ficha ya llena",
      "lenguaje-ficha",
      "Con esta ficha al lado, escribir el mensaje es mucho más fácil.",
      "Ficha de ejemplo para los jóvenes: tienen de 14 a 20 años, saben del culto del viernes, les interesan los amigos y la música, se informan por Instagram y WhatsApp, hablan corto y se quiere que traigan a un amigo.",
    ),
    C(
      "Clasifica",
      "¿A qué pregunta de la ficha responde «Instagram, TikTok o WhatsApp»?",
      "¿Dónde se informan?",
      ["¿Qué saben ya del tema?", "¿Qué queremos que hagan?"],
      "Esa pregunta ayuda a elegir el canal.",
    ),
    R(
      "Adecuar el lenguaje",
      "Pablo se hizo de todo a todos para ganar a algunos (1 Corintios 9:22), **sin cambiar el evangelio**.\n\nAdaptar es elegir palabras, tono, ejemplos y formato que el público entienda. **No** significa usar vulgaridades ni modas que contradigan el testimonio.",
    ),
    C(
      "Caso",
      "¿Qué NO significa adaptar el lenguaje al público, según la clase?",
      "Usar vulgaridades o modas que contradigan el testimonio",
      ["Elegir palabras que el público entienda", "Usar ejemplos cercanos a su vida"],
      "Se adapta sin cambiar el evangelio ni el testimonio.",
    ),
    R(
      "Claridad, coherencia y pertinencia",
      "Un mensaje es:\n\n- **Claro** si se entiende a la primera.\n- **Coherente** si todas sus partes apuntan a la misma idea y no se contradicen.\n- **Pertinente** si responde a lo que el público necesita en ese momento.",
    ),
    V(
      "Mensajes que sí y que no",
      "lenguaje-claro",
      "Revisa tu mensaje con estas tres palabras antes de enviarlo.",
      "Tres comparaciones. Claro: «actividad el sábado» frente a «aseo del templo, sábado 8:00 a. m.». Coherente: entrada libre con valor frente a entrada libre e invitar a un amigo. Pertinente: historia larga frente a «hoy no hay culto por la lluvia».",
    ),
    C(
      "Clasifica",
      "Un mensaje que se entiende a la primera es…",
      "claro",
      ["coherente", "pertinente"],
      "La claridad es entenderse a la primera.",
    ),
    R(
      "Un mismo mensaje, dos públicos",
      "Mensaje: «hay consejería familiar gratuita los martes».\n\n- **Parejas jóvenes:** «¿Discusiones en casa? Los martes hay consejería familiar gratuita. Escríbenos.»\n- **Adultos mayores** (en el culto, con voz pausada): «Los martes a las 4 de la tarde, el pastor atiende a las familias que necesiten consejo. Es gratuito y pueden acercarse sin cita.»",
    ),
    V(
      "Cambia la forma, no el mensaje",
      "lenguaje-dos-publicos",
      "Los datos son los mismos; cambian las palabras, el tono y el canal.",
      "El mensaje de la consejería familiar gratuita se adapta. Para parejas jóvenes: texto corto en redes que empieza con una pregunta. Para adultos mayores: anuncio de viva voz en el culto con todos los datos.",
    ),
    R(
      "Para llevar",
      "Conocer al público es la mitad del mensaje. En la clase 4 elegiremos el medio por el cual llegarle.\n\n**Antes de seguir:** elige un público de tu congregación que casi nunca recibe mensajes pensados para él.",
    ),
  ),

  "Clase 4 · Comunicación en medios": deck(
    R(
      "El medio también comunica",
      "No es lo mismo invitar a un culto con un mensaje de voz del pastor que con un afiche o con un video. **Cada medio tiene fortalezas y límites.**",
    ),
    R(
      "Cuatro tipos de comunicación",
      "- **Escrita:** permanece y se puede releer; exige saber leer y atención.\n- **Oral:** cercana, transmite emoción; se olvida rápido.\n- **Visual:** atrae a primera vista; poco espacio para detalles.\n- **Audiovisual:** combina imagen, voz y música; requiere más tiempo y recursos.",
    ),
    V(
      "Fuerte en algo, débil en algo",
      "lenguaje-cuatro-medios",
      "Ningún medio lo hace todo: por eso se combinan.",
      "Escrita: se puede releer, pero pide atención. Oral: cercana, pero se olvida rápido. Visual: atrae a primera vista, pero con pocos detalles. Audiovisual: une imagen, voz y música, pero exige más recursos.",
    ),
    C(
      "Clasifica",
      "¿Cuál es el límite de la comunicación oral, según la clase?",
      "Se olvida rápido",
      ["Exige saber leer", "Tiene poco espacio para detalles"],
      "La oral es cercana pero se olvida rápido.",
    ),
    C(
      "Clasifica",
      "Un medio que permanece y se puede releer es…",
      "la comunicación escrita",
      ["la comunicación oral", "la comunicación visual"],
      "La escrita permanece.",
    ),
    R(
      "Medios digitales e internos",
      "- **WhatsApp:** llega rápido pero se satura.\n- **Redes públicas:** alcanzan a personas de afuera.\n- **Anuncio en el culto:** llega a quienes asisten.\n- **Cartelera:** sirve para información que dura varias semanas.",
    ),
    V(
      "¿Por dónde lo digo?",
      "lenguaje-elegir-canal",
      "Primero la necesidad, después el canal.",
      "Cuatro preguntas con su canal. Si es urgente, WhatsApp. Si es para gente de afuera, redes públicas. Si es para quienes asisten, anuncio en el culto. Si dura varias semanas, cartelera.",
    ),
    R(
      "Cómo elegir el canal",
      "Pregúntate: ¿dónde está mi público?, ¿qué tan urgente es?, ¿cuánto detalle necesita?, ¿qué recursos tengo?\n\nMuchas veces lo mejor es **combinar**: anunciar en el culto, recordar por WhatsApp y publicar en redes.",
    ),
    V(
      "Una campaña, varios canales",
      "lenguaje-combinar",
      "Cada canal hace una parte del trabajo, a su tiempo.",
      "Línea de tiempo: dos semanas antes, redes para que el barrio se entere; el domingo, anuncio en el culto; un día antes, WhatsApp para recordar; después, preguntar cómo se enteraron.",
    ),
    C(
      "Caso",
      "Hay que avisar un cambio de horario de último momento. ¿Qué canal conviene?",
      "WhatsApp",
      ["Un afiche en la cartelera", "Un video para redes"],
      "Es urgente y llega rápido.",
    ),
    C(
      "Caso",
      "Quieres invitar al barrio a una campaña con dos semanas de anticipación. ¿Qué sirve?",
      "Afiches, redes e invitación personal",
      ["Solo un mensaje de último momento", "Únicamente el grupo interno de WhatsApp"],
      "Hay tiempo y el público está fuera de la congregación.",
    ),
    R(
      "Observar la recepción",
      "Después de comunicar se observa: ¿cuántos llegaron?, ¿qué preguntas hicieron?, ¿qué comentaron?\n\nEsa retroalimentación **mejora el siguiente mensaje**.",
    ),
    R(
      "Para llevar",
      "Ya sabes qué pasa cuando comunicamos, cómo analizar un mensaje, a quién hablarle y por dónde.\n\n**Antes de seguir:** ¿qué medio usa más tu congregación? ¿Es el que mejor llega a sus públicos?",
    ),
  ),
};
