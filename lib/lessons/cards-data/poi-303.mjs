// POI-303 · Periodismo y escritura institucional.
import { C, O, R, deck, V } from "../card-helpers.mjs";

export const POI_303 = {
  "Clase 1 · Fundamentos de periodismo": deck(
    R(
      "Informar en nombre de una institución",
      "Un comunicador de la Iglesia **no es un periodista independiente**: informa en nombre de una institución. Pero usa las herramientas del periodismo para informar con verdad y orden.",
    ),
    R(
      "Función y valores",
      "Buscar, verificar y contar hechos de interés para una comunidad. Valores: **veracidad, precisión, oportunidad y servicio al público.**\n\nLa comunicación institucional informa desde la institución y con su aprobación; no se presenta como prensa independiente y respeta la vocería (FDC-102).",
    ),
    C(
      "Caso",
      "Publicas una nota sobre la congregación. ¿Cómo te presentas?",
      "Como comunicación institucional, con aprobación y respetando la vocería",
      ["Como prensa independiente", "Sin identificar quién informa"],
      "Informas en nombre de la institución.",
    ),
    R(
      "Información y opinión",
      "La **información** cuenta hechos comprobables; la **opinión** valora o interpreta. En un texto informativo no se mezclan: «300 personas asistieron» es información; «fue la mejor convención de la historia» es opinión.",
    ),
    V(
      "Píntalo de dos colores",
      "nota-hecho-opinion",
      "Hazlo con tu próximo texto antes de enviarlo.",
      "Borrador de una nota con cinco frases. Tres están en azul porque se pueden comprobar: 300 personas, la hora y 14 bautismos. Dos están en amarillo y tachadas porque son opinión.",
    ),
    C(
      "Clasifica",
      "«La congregación pasó de 80 a 120 asistentes, según el registro» es…",
      "información con fuente",
      ["opinión", "rumor"],
      "Es un hecho comprobable.",
    ),
    R(
      "Géneros",
      "- **Noticia:** hecho actual, breve y objetivo.\n- **Reportaje:** investigación más amplia.\n- **Entrevista:** conversación con una persona de interés.\n- **Crónica:** relato narrativo con detalles y ambiente.",
    ),
    V(
      "Mira cómo arranca cada uno",
      "nota-generos",
      "Casi siempre lo que necesitas es una noticia.",
      "Un mismo bautismo contado de cuatro formas: noticia con el dato, reportaje con una pregunta de fondo, entrevista con pregunta y respuesta, y crónica con el ambiente del río.",
    ),
    C(
      "Clasifica",
      "«Un día en la campaña evangelística rural», contado con detalles y ambiente, es una…",
      "crónica",
      ["noticia", "entrevista"],
      "Relata narrativamente un hecho.",
    ),
    R(
      "Fuentes y responsabilidad",
      "Una fuente es quien proporciona información: personas, documentos o registros. El comunicador **cita con exactitud, protege a quien pidió no ser nombrado y no publica información confidencial.**\n\n**Antes de seguir:** busca un texto de una página cristiana y marca qué es información y qué es opinión.",
    ),
  ),

  "Clase 2 · Investigación y verificación": deck(
    R(
      "Publicar bien, no primero",
      "El buen comunicador no es el que publica primero, sino **el que publica bien**. Verificar protege la credibilidad de la Iglesia.",
    ),
    R(
      "Las seis preguntas",
      "**Qué, quién, cuándo, dónde, cómo y por qué.** Cada respuesta debe poder respaldarse.",
    ),
    V(
      "Llena la tabla antes de escribir",
      "nota-seis",
      "Si no tienes quién lo respalde, todavía no lo sabes.",
      "Tabla con las seis preguntas, lo que se sabe y quién lo dice. Cinco están llenas con su fuente. La casilla de por qué está vacía, en rojo: falta preguntar.",
    ),
    C(
      "Completa",
      "Las seis preguntas del hecho son…",
      "qué, quién, cuándo, dónde, cómo y por qué",
      ["quién, quién, quién, quién, quién y quién", "cuánto, cuándo y cuántos"],
      "Cada respuesta debe poder respaldarse.",
    ),
    R(
      "Fuentes primarias y secundarias",
      "**Primarias:** quien vivió o registró el hecho (el pastor que organizó, el acta, el registro de bautismos). **Secundarias:** quien lo cuenta de segunda mano. Siempre que se pueda, ir a la primaria.",
    ),
    V(
      "Cómo crece una cifra",
      "nota-cadena",
      "Pide ver el registro; toma dos minutos.",
      "El registro dice 14 bautismos. De boca en boca la cifra crece: Luis dice como 15, Ana unos 20 y Marta casi 30. El registro es la fuente primaria; los demás, secundarias.",
    ),
    C(
      "Clasifica",
      "El registro de bautismos es una fuente…",
      "primaria",
      ["secundaria", "falsa"],
      "Registró el hecho directamente.",
    ),
    R(
      "Verificar datos e imágenes",
      "Confirmar cifras con el registro, nombres con la persona y fechas con el calendario oficial. Para imágenes, la **búsqueda inversa** (por ejemplo, con Google Lens) muestra si una foto ya circuló antes en otro contexto.",
    ),
    V(
      "De dónde salió esa foto",
      "nota-inversa",
      "Si no puedes confirmarla, no la reenvíes.",
      "Una foto reenviada dice «así estuvo la vigilia anoche». Al buscar la imagen aparece publicada desde 2023 en una página de otro país. No se comparte.",
    ),
    C(
      "Caso",
      "Circula una foto de un templo lleno: «así estuvo la vigilia anoche». La búsqueda inversa muestra que es de otro país, de hace tres años. ¿Qué haces?",
      "No compartirla",
      ["Compartirla porque es edificante", "Compartirla con otra leyenda"],
      "No se comparte lo que no se puede confirmar.",
    ),
    R(
      "Rumores y ficha de fuentes",
      "Regla del periodista: **si no se puede confirmar con una fuente confiable, no se publica.**\n\nUna ficha con: dato, fuente, cómo se verificó y fecha. Sirve para responder si alguien cuestiona la información.\n\n**Antes de seguir:** haz una búsqueda inversa de una imagen que hayas recibido por WhatsApp.",
    ),
  ),

  "Clase 3 · Redacción periodística": deck(
    R(
      "Lo esencial primero",
      "El lector decide en el titular y la primera frase si sigue leyendo. **Por eso lo esencial va primero.**",
    ),
    R(
      "Estructura de la noticia",
      "- **Titular:** corto, con verbo, verdadero.\n- **Entradilla:** primer párrafo que responde qué, quién, cuándo y dónde.\n- **Cuerpo:** detalles en orden de importancia.",
    ),
    V(
      "Una noticia por dentro",
      "nota-partes",
      "Escribe el titular de últimas, cuando ya sepas todo.",
      "Noticia de un campamento con sus partes numeradas: titular corto con verbo, entradilla con quién, qué, cuándo y dónde, y cuerpo con los detalles.",
    ),
    O(
      "Ordena la estructura de la noticia.",
      ["Titular", "Entradilla", "Cuerpo"],
      "Del más importante al menos importante.",
    ),
    C(
      "Caso",
      "¿Cuál es mejor titular?",
      "120 jóvenes participaron en el campamento distrital",
      [
        "Actividad especial en la finca",
        "Una gran, enorme y maravillosa noticia sobre los jóvenes",
      ],
      "Corto, con verbo y verdadero.",
    ),
    R(
      "Pirámide invertida",
      "**Lo más importante arriba y lo menos importante abajo.** Si hay que recortar, se corta desde el final sin perder lo esencial.",
    ),
    V(
      "Por dónde se corta",
      "nota-piramide",
      "Nunca guardes lo importante para el final.",
      "Pirámide al revés. Arriba, ancho, lo esencial: 120 jóvenes, campamento y fecha. En medio los detalles. Abajo lo extra, como el menú, que se corta primero.",
    ),
    C(
      "Completa",
      "Si hay que recortar una noticia, se corta…",
      "desde el final",
      ["desde el titular", "la entradilla"],
      "Es la ventaja de la pirámide invertida.",
    ),
    R(
      "Géneros y citas",
      "El **reportaje** combina datos, varias fuentes y contexto. La **entrevista** se publica como pregunta y respuesta o como texto narrado con citas. La **crónica** cuenta en orden de tiempo.\n\nCita directa entre comillas, con las palabras exactas; indirecta con verbos como «explicó», «afirmó», «señaló». Siempre se dice quién lo dijo. **Cifras, nombres y cargos se revisan dos veces.**",
    ),
    V(
      "Tres citas, una es inventada",
      "nota-citas",
      "Si no grabaste, lee la cita a la persona antes de publicar.",
      "Marta dijo: aquí empezamos cuatro familias y hoy somos treinta. La cita directa usa sus palabras exactas, la indirecta las cuenta y la tercera, incorrecta, pone entre comillas algo que no dijo.",
    ),
    C(
      "Caso",
      "Escribes una cita directa. ¿Cómo debe ser?",
      "Entre comillas, con las palabras exactas y diciendo quién la dijo",
      ["Resumida pero entre comillas", "Sin decir quién la dijo"],
      "Precisión y atribución.",
    ),
    R(
      "Para llevar",
      "Ya escribes como periodista.\n\n**Antes de seguir:** escribe la entradilla de un hecho reciente de tu congregación.",
    ),
  ),

  "Clase 4 · Medios escritos e institucionales": deck(
    R(
      "La voz escrita de la Iglesia",
      "Los textos institucionales dejan registro y orientan. Un comunicado mal escrito genera confusión; una memoria bien hecha **preserva la historia de la obra**.",
    ),
    R(
      "Comunicado, boletín e informe",
      "- **Comunicado:** decisión u orientación oficial. Encabezado (quién emite, lugar y fecha), asunto, cuerpo, firma.\n- **Boletín:** periódico; portada con noticia principal, secciones fijas, agenda.\n- **Informe:** rinde cuentas; objetivo, actividades, resultados con cifras, dificultades, recomendaciones.",
    ),
    V(
      "Un comunicado por dentro",
      "nota-comunicado",
      "Revisa si el último de tu congregación tiene las cuatro.",
      "Comunicado de ejemplo de la supervisión del distrito con sus partes numeradas: encabezado con quién, lugar y fecha; asunto en una línea; cuerpo y firma de quien lo autoriza.",
    ),
    C(
      "Clasifica",
      "Encabezado, asunto, cuerpo y firma corresponden a un…",
      "comunicado",
      ["informe", "artículo"],
      "Es la estructura del comunicado oficial.",
    ),
    R(
      "Editorial, artículo y memoria",
      "- **Editorial:** posición de la publicación; firmada por quien tiene la vocería.\n- **Artículo:** desarrolla un tema de edificación o formación.\n- **Memoria:** documenta una actividad para el archivo; participantes **sin datos sensibles**, fotos y aprendizajes.",
    ),
    V(
      "Dime qué necesitas",
      "nota-cual",
      "Elige el texto antes de empezar a escribir.",
      "Seis necesidades y su texto. Avisar una decisión: comunicado. Contar el mes: boletín. Rendir cuentas: informe. Fijar una posición: editorial. Enseñar un tema: artículo. Guardar la historia: memoria.",
    ),
    C(
      "Caso",
      "¿Quién debe aprobar un comunicado o una editorial antes de publicarse?",
      "Quien tiene la vocería",
      ["Cualquier integrante del equipo", "Nadie, se publica y ya"],
      "Se publican solo con su aprobación.",
    ),
    R(
      "Tono y boletín",
      "Tono **formal, respetuoso y claro**; se evita el lenguaje coloquial, los emojis y las abreviaturas.\n\nBoletín: periodicidad realista (mensual o trimestral), secciones fijas, diseño con la identidad institucional y versión digital en PDF para compartir.",
    ),
    V(
      "Del chat al comunicado",
      "nota-tono",
      "Léelo pensando en el hermano más mayor de la iglesia.",
      "El mismo aviso en dos tonos. El primero, de chat, con letras repetidas, abreviaturas y emojis. El segundo, de comunicado, con saludo, fecha completa, hora y lugar.",
    ),
    V(
      "Un boletín de cuatro páginas",
      "nota-boletin",
      "Mejor uno cada tres meses que uno solo en el año.",
      "Cuatro páginas de un boletín: portada, noticias, edificación y agenda. Se mantienen las secciones y el orden, sale mensual o trimestral y se comparte en PDF.",
    ),
    C(
      "Completa",
      "La periodicidad del boletín debe ser…",
      "realista, mensual o trimestral",
      ["diaria, aunque no haya contenido", "cada vez que se acuerde alguien"],
      "Lo importante es sostenerla.",
    ),
    R(
      "Para llevar",
      "Los textos institucionales son la voz escrita de la Iglesia.\n\n**Antes de seguir:** revisa el último comunicado de tu congregación o distrito con la estructura de la tabla.",
    ),
  ),

  "Clase 5 · Edición y publicación": deck(
    R(
      "Un segundo par de ojos",
      "Todo texto mejora con un segundo par de ojos. El editor **no reescribe por gusto**: mejora la claridad y protege de errores.",
    ),
    R(
      "Revisar el contenido",
      "¿El texto cumple su propósito? ¿Está completo? ¿Sobra algo? ¿El orden es lógico?",
    ),
    R(
      "Estilo, coherencia y estructura",
      "Frases claras, sin repeticiones ni muletillas, con las normas de FDC-105. **Se respeta la voz del autor.** Cada párrafo con una idea, transiciones lógicas, títulos y subtítulos que reflejen el contenido.",
    ),
    V(
      "Qué toca un editor",
      "nota-editor",
      "Muéstrale los cambios al autor antes de publicar.",
      "Texto de Luis antes y después de editar. Se quitó lo repetido y se corrigió «habían» por «había», pero se respetó que él lo cuenta en primera persona.",
    ),
    C(
      "Caso",
      "Editas el texto de un compañero. ¿Qué haces con su voz?",
      "La respetas, mejorando claridad y corrigiendo errores",
      ["Lo reescribes todo a tu estilo", "No corriges nada"],
      "El editor mejora, no reescribe por gusto.",
    ),
    R(
      "Verificación final",
      "**Nombres, cargos, cifras, fechas, citas bíblicas y direcciones** se revisan contra la fuente. Se confirma que no haya información confidencial.",
    ),
    V(
      "Dato por dato, contra la fuente",
      "nota-verificar",
      "Que lo revise alguien que no lo escribió.",
      "Cinco datos comparados con su fuente. El nombre, la fecha y la cita Juan 3:61 están mal. La cifra y la dirección están bien.",
    ),
    C(
      "Caso",
      "Un texto dice «Juan 3:61». ¿Qué haces?",
      "Verificar el contexto y corregirlo, por ejemplo a Juan 3:16",
      ["Dejarlo así", "Borrar la cita"],
      "No existe ese versículo; se verifica contra la fuente.",
    ),
    C(
      "Clasifica",
      "¿Qué se revisa contra la fuente en la verificación final?",
      "Nombres, cargos, cifras, fechas, citas bíblicas y direcciones",
      ["Solo el color del boletín", "Solo la tipografía"],
      "Y se confirma que no haya información confidencial.",
    ),
    R(
      "Adaptación y publicación digital",
      "Un artículo largo se adapta para redes con **un titular, un resumen de tres líneas y un enlace** al PDF o a la página; o se divide en un carrusel. Se publica con la aprobación correspondiente.\n\n**Antes de seguir:** intercambia un texto con un compañero y edítalo.",
    ),
  ),
};
