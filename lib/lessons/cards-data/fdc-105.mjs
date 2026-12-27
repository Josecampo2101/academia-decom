// FDC-105 · Escritura, redacción y expresión comunicativa.
import { C, O, R, deck, V } from "../card-helpers.mjs";

export const FDC_105 = {
  "Clase 1 · Antes de escribir: fundamentos de la escritura": deck(
    R(
      "Escribir bien empieza antes de la primera palabra",
      "La mayoría de los textos confusos no fallan por la ortografía, sino porque **quien escribió no tenía claro qué quería decir**.",
    ),
    R(
      "El proceso de escritura",
      "1. **Planear:** definir propósito, audiencia y la idea principal en una frase.\n2. **Escribir el borrador:** sacar las ideas sin detenerse a corregir.\n3. **Revisar:** ¿se entiende?, ¿sobra algo?, ¿falta algo?, ¿el orden es lógico?\n4. **Corregir y publicar:** ortografía, tildes, puntuación y formato.",
    ),
    V(
      "Así cambia un texto en cada paso",
      "escritura-proceso",
      "Primero la idea, luego las palabras y al final la ortografía. Corregir mientras escribes te frena.",
      "Cuatro hojas en orden. Planear: una sola idea. Borrador: muchas líneas sin corregir. Revisar: líneas tachadas y movidas. Corregir y publicar: texto corto, con título y aprobado.",
    ),
    O(
      "Ordena el proceso de escritura.",
      ["Planear", "Escribir el borrador", "Revisar", "Corregir y publicar"],
      "Se planea, se escribe, se revisa y se corrige antes de publicar.",
    ),
    R(
      "Propósito, audiencia y contexto",
      "Antes de escribir responde: ¿para qué escribo (informar, invitar, explicar, edificar)?, ¿quién lo va a leer?, ¿dónde y cuándo lo leerá?",
    ),
    R(
      "Idea principal y secundarias",
      "La **idea principal** es lo que el lector debe recordar aunque olvide todo lo demás. Las **secundarias** la explican, la apoyan o dan detalles.\n\n**Truco:** si no puedes decir tu idea principal en una sola frase, todavía no estás listo para escribir.",
    ),
    C(
      "Caso",
      "No logras decir tu idea principal en una sola frase. ¿Qué dice la clase?",
      "Todavía no estás listo para escribir",
      ["Empieza a escribir y ya aparecerá", "Agrega más ideas secundarias"],
      "Escribir bien empieza por pensar bien.",
    ),
    R(
      "Párrafo y estructura",
      "Un párrafo desarrolla **una sola idea**: empieza con la oración principal y sigue con dos o tres de apoyo.\n\nUn texto completo tiene **inicio** (qué y por qué), **desarrollo** (detalles) y **cierre** (qué debe hacer el lector). En textos digitales, párrafos cortos.",
    ),
    V(
      "Un párrafo por dentro",
      "escritura-parrafo",
      "La primera oración dice lo importante; las demás la sostienen.",
      "La oración principal, El retiro será el 15 de marzo, arriba y resaltada. De ella cuelgan tres oraciones de apoyo con el lugar, el propósito y los invitados.",
    ),
    C(
      "Completa",
      "Un párrafo desarrolla…",
      "una sola idea",
      ["todas las ideas del texto", "una idea y su contraria"],
      "Empieza con la oración principal y sigue con apoyo.",
    ),
    R(
      "Borrador y versión planeada",
      "**Borrador:** «Queridos hermanos, como saben, el año pasado hicimos un retiro muy bonito y muchos fueron bendecidos, por eso este año el pastor decidió que lo volvamos a hacer…»\n\n**Planeada:** «Retiro de la iglesia: 15 de marzo. Volvemos a la finca El Paraíso para un día de oración y comunión. Valor: $80.000. Inscríbete con el hermano Pedro antes del 1 de marzo.»",
    ),
    V(
      "El mismo anuncio, antes y después",
      "escritura-antes-despues",
      "Si el lector tiene que preguntar cuándo o dónde, el anuncio todavía no está listo.",
      "Arriba, el borrador: un texto largo que no dice cuándo es, dónde ni cuánto vale. Abajo, la versión planeada: qué, cuándo, dónde, valor y cómo inscribirse.",
    ),
    C(
      "Caso",
      "¿Qué tiene la versión planeada que no tenía el borrador?",
      "La idea principal desde la primera línea y los datos ordenados",
      ["Más adornos y más historia", "Un tono más emocional"],
      "Va directo a lo que el lector necesita.",
    ),
    R(
      "Para llevar",
      "Escribir bien empieza por pensar bien. En la clase 2 nos ocuparemos de la corrección.\n\n**Antes de seguir:** escribe en una frase la idea principal del próximo anuncio de tu congregación.",
    ),
  ),

  "Clase 2 · Escribir correctamente: corrección lingüística": deck(
    R(
      "Un error se ve cientos de veces",
      "Un error de ortografía en un afiche impreso se ve cientos de veces. Las normas que siguen son las de la **Real Academia Española (RAE)** y la Asociación de Academias de la Lengua Española.",
    ),
    R(
      "Acentuación",
      "- **Aguda** (fuerza en la última sílaba): lleva tilde si termina en vocal, *n* o *s*. *canción, café, después.*\n- **Llana o grave** (penúltima): lleva tilde si **no** termina en vocal, *n* o *s*. *árbol, fácil, lápiz.*\n- **Esdrújula** (antepenúltima): **siempre** lleva tilde. *página, música, último.*",
    ),
    V(
      "¿Dónde suena más fuerte?",
      "escritura-acentuacion",
      "Di la palabra en voz alta, busca la sílaba fuerte y aplica la regla.",
      "Can-ción: la fuerza está en la última, es aguda. Ár-bol: la fuerza está en la penúltima, es llana. Pá-gi-na: la fuerza está en la antepenúltima, es esdrújula y siempre lleva tilde.",
    ),
    C(
      "Clasifica",
      "«Página» es una palabra…",
      "esdrújula: siempre lleva tilde",
      [
        "aguda: lleva tilde si termina en vocal",
        "llana: lleva tilde si no termina en vocal, n o s",
      ],
      "La fuerza cae en la antepenúltima sílaba.",
    ),
    C(
      "Clasifica",
      "«Canción» es una palabra aguda que lleva tilde porque…",
      "termina en n",
      ["es esdrújula", "termina en consonante distinta de n o s"],
      "Las agudas llevan tilde si terminan en vocal, n o s.",
    ),
    R(
      "Casos especiales",
      "Los monosílabos no llevan tilde (*fue, dio, vio, fe*), salvo la **tilde diacrítica**: *tú/tu, él/el, mí/mi, sí/si, sé/se, dé/de, más/mas*.\n\nLos interrogativos y exclamativos llevan tilde: *qué, cómo, cuándo, dónde, quién*. Según la norma vigente, «solo» y «guion» se escriben **sin tilde**.",
    ),
    C(
      "Completa",
      "Según la norma vigente de la RAE, «solo» y «guion» se escriben…",
      "sin tilde",
      ["con tilde siempre", "con tilde solo en redes"],
      "Así lo indica la norma vigente.",
    ),
    R(
      "Puntuación",
      "- Preguntas y exclamaciones llevan signo de apertura y de cierre: *¿Vienes? ¡Bienvenidos!*\n- **No** se pone coma entre el sujeto y el verbo.\n- El vocativo va separado por coma: *«Hermanos, los esperamos»*.\n- Los dos puntos anuncian una enumeración o explicación.\n- Las horas: *7:00 p. m.* (con espacio y puntos).",
    ),
    V(
      "Un signo cambia el mensaje",
      "escritura-puntuacion",
      "Son los cuatro errores que más se ven en los anuncios.",
      "Cuatro frases corregidas: pregunta con signo de apertura; coma después de «Hermanos»; sin coma entre «El pastor» e «invita»; y la hora escrita como 7:00 p. m., con espacio y puntos.",
    ),
    C(
      "Caso",
      "¿Cuál es la forma correcta de escribir la hora?",
      "7:00 p. m.",
      ["7:00pm", "7:00 PM."],
      "Con espacio y puntos: 7:00 p. m.",
    ),
    R(
      "Concordancia",
      "El verbo concuerda con el sujeto en número y persona; el adjetivo, con el sustantivo en género y número.\n\nErrores comunes:\n\n- ✗ «habían muchas personas» → ✓ «**había** muchas personas».\n- ✗ «hubieron problemas» → ✓ «**hubo** problemas».\n- ✗ «se necesita voluntarios» → ✓ «se **necesitan** voluntarios».",
    ),
    C(
      "Caso",
      "¿Cuál oración es correcta?",
      "Había muchas personas en el culto",
      ["Habían muchas personas en el culto", "Hubieron muchas personas en el culto"],
      "El verbo haber, en este sentido, va en singular.",
    ),
    R(
      "Errores frecuentes",
      "- **haber / a ver:** «Va a haber culto» · «Vamos a ver la transmisión».\n- **hay / ahí / ay:** «Hay culto» · «Nos vemos ahí» · «¡Ay, qué dolor!»\n- **porque / por qué:** «Vengo porque quiero» · «¿Por qué vienes?»\n- **sino / si no:** «No es el sábado sino el domingo» · «Si no llueve, salimos».\n- **hecho / echo:** «El hecho fue…» · «Yo echo la basura».",
    ),
    V(
      "Suenan parecido, dicen otra cosa",
      "escritura-hay-ahi",
      "Piensa en la idea antes de escribir la palabra.",
      "Tres palabras con su significado. Hay: existe, como en «hay culto el viernes». Ahí: un lugar, como en «nos vemos ahí». Ay: un quejido, como en «¡ay, qué dolor!».",
    ),
    C(
      "Completa",
      "«No es el sábado ___ el domingo»",
      "sino",
      ["si no", "sino que no"],
      "«Sino» contrapone dos ideas.",
    ),
    R(
      "Mayúsculas",
      "Los **días y los meses** van en minúscula («el domingo 15 de marzo»). **Dios** y **Biblia** van con mayúscula. **Iglesia** va con mayúscula cuando se refiere a la institución y con minúscula cuando es un edificio o un sentido genérico.",
    ),
    C(
      "Caso",
      "¿Cuál se escribe correctamente?",
      "El domingo 15 de marzo",
      ["El Domingo 15 de Marzo", "el DOMINGO 15 de marzo"],
      "Días y meses van en minúscula.",
    ),
    R(
      "Para llevar",
      "Escribir correctamente es una forma de respeto al lector. En la clase 3 veremos los distintos tipos de textos.\n\n**Antes de seguir:** revisa el último texto que escribiste para la iglesia y cuenta los errores con esta tabla.",
    ),
  ),

  "Clase 3 · Tipos de textos": deck(
    R(
      "Cada texto tiene su forma",
      "Un comunicado del distrito no se escribe igual que una invitación para jóvenes. Cada tipo de texto tiene un **propósito** y una **estructura** que el lector espera.",
    ),
    V(
      "Los cuatro tipos, de un vistazo",
      "escritura-cuatro-textos",
      "Pregúntate para qué escribes y copia la estructura.",
      "Cuatro hojas. Informativo: qué, cuándo y dónde, quién y cómo. Explicativo: tema, partes y conclusión. Institucional: quién y fecha, asunto y mensaje, firma. Persuasivo: gancho, razón y datos, llamado a la acción.",
    ),
    R(
      "Informativo",
      "**Propósito:** dar a conocer datos. **Estructura:** qué, cuándo, dónde, quién, cómo.\n\nVa directo al grano, sin adornos. Responde las preguntas básicas **en las primeras líneas**. *Ej.: cambio de horario del culto.*",
    ),
    C(
      "Clasifica",
      "¿Qué estructura básica tiene un texto informativo?",
      "Qué, cuándo, dónde, quién y cómo",
      ["Gancho, razón y llamado a la acción", "Encabezado, asunto, mensaje y firma"],
      "Responde las preguntas básicas en las primeras líneas.",
    ),
    R(
      "Explicativo",
      "**Propósito:** hacer comprender un tema. **Estructura:** tema o pregunta, explicación por partes, conclusión.\n\nDivide el tema en partes, usa ejemplos y evita palabras técnicas sin explicarlas. Sirve para edificación y para orientar a nuevos creyentes. *Ej.: «¿Qué es una vigilia?»*",
    ),
    R(
      "Institucional",
      "**Propósito:** comunicar una decisión u orientación oficial. **Estructura:** encabezado (quién emite y fecha), asunto, mensaje, firma.\n\nTono **formal y respetuoso**, sin emojis ni expresiones coloquiales. Siempre dice quién habla, a quién y sobre qué. Lo aprueba quien tiene la vocería.",
    ),
    C(
      "Caso",
      "«La Presidencia del Distrito 34 informa a las congregaciones que…». ¿Qué tipo de texto es?",
      "Institucional",
      ["Persuasivo", "Explicativo", "De invitación"],
      "Comunica una decisión u orientación oficial.",
    ),
    C(
      "Caso",
      "¿Qué NO lleva un texto institucional?",
      "Emojis y expresiones coloquiales",
      ["Quién lo emite y la fecha", "El asunto y la firma"],
      "Su tono es formal y respetuoso.",
    ),
    R(
      "Persuasivo y de invitación",
      "**Propósito:** motivar a una acción. **Estructura:** gancho, razón o beneficio, datos y llamado a la acción («ven», «inscríbete», «comparte»).\n\nEmpieza con algo que capte la atención (una pregunta, una necesidad). **Persuadir no es manipular:** no se exagera ni se presiona con culpa.",
    ),
    V(
      "Una invitación por partes",
      "escritura-persuasivo",
      "Primero la persona, después los datos y al final qué hacer.",
      "Cuatro pasos en orden: gancho, ¿necesitas un nuevo comienzo?; razón, hay un lugar para ti; datos, sábado 7:00 p. m.; llamado, ven y trae a un amigo. Sin exagerar ni presionar.",
    ),
    C(
      "Caso",
      "«¿Sientes que necesitas un nuevo comienzo? Este sábado a las 7:00 p. m. te esperamos… Trae a tu familia». ¿Qué tipo de texto es?",
      "Persuasivo y de invitación",
      ["Informativo", "Institucional"],
      "Tiene gancho, razón, datos y llamado a la acción.",
    ),
    O(
      "Ordena la estructura de un texto persuasivo.",
      ["Gancho", "Razón o beneficio", "Datos", "Llamado a la acción"],
      "Se capta la atención, se da una razón, los datos y se pide actuar.",
    ),
    R(
      "Para llevar",
      "Cada tipo de texto tiene su forma. En la clase 4 practicaremos los textos cortos de redes: titulares, copys, anuncios y resúmenes.\n\n**Antes de seguir:** clasifica las últimas cinco publicaciones de tu congregación según su tipo.",
    ),
  ),

  "Clase 4 · Escritura aplicada": deck(
    R(
      "Escribir corto es más difícil",
      "En redes, la mayoría de las personas solo lee el titular y las primeras líneas. **Escribir corto es más difícil que escribir largo:** hay que elegir lo esencial.",
    ),
    R(
      "Titulares y copys",
      "Un buen **titular** es breve (menos de 10 palabras), concreto y verdadero; despierta interés sin engañar.\n\nUn **copy** es el texto que acompaña una imagen o video: gancho en la primera línea, mensaje en dos o tres líneas y llamado a la acción. Emojis con moderación y **nunca** en textos institucionales.",
    ),
    V(
      "Una publicación por dentro",
      "escritura-publicacion",
      "Muchos leen solo el titular y la primera línea: ahí va lo importante.",
      "Publicación de un retiro de jóvenes con sus partes señaladas: titular en la imagen, gancho en la primera línea, mensaje de dos o tres líneas y llamado a inscribirse.",
    ),
    C(
      "Caso",
      "¿Cuál es el mejor titular?",
      "Noche de alabanza para jóvenes este viernes",
      [
        "Actividad especial",
        "Gran, enorme y maravillosa actividad para toda la comunidad de la iglesia",
      ],
      "Es breve, concreto y verdadero.",
    ),
    R(
      "Descripciones y anuncios",
      "La descripción de un evento incluye: **nombre, fecha y hora, lugar con dirección, para quién es, si tiene costo y cómo inscribirse**.\n\nUn anuncio oral se escribe **para ser escuchado**: frases cortas, datos repetidos al final y nada de abreviaturas.",
    ),
    V(
      "No se escribe igual para el oído",
      "escritura-leer-escuchar",
      "Quien escucha no puede volver atrás: repítele el dato.",
      "El mismo anuncio de una vigilia en dos versiones. Para leer: datos cortos con abreviaturas. Para escuchar: frases cortas, la hora en palabras y el dato repetido al final.",
    ),
    C(
      "Completa",
      "Un anuncio oral para el culto debe…",
      "tener frases cortas y repetir los datos al final",
      ["usar muchas abreviaturas", "ser largo para no olvidar nada"],
      "Se escribe para ser escuchado.",
    ),
    R(
      "Síntesis y resúmenes",
      "Resumir es quedarse con lo esencial **con palabras propias**. Método: leer o escuchar todo, subrayar las ideas principales, escribir una frase por idea y unirlas.\n\nUn resumen de una prédica **no inventa frases ni cambia el sentido** de lo dicho.",
    ),
    C(
      "Caso",
      "Al resumir una prédica, ¿qué NO se debe hacer?",
      "Inventar frases o cambiar el sentido de lo dicho",
      ["Usar palabras propias", "Quedarse con las ideas principales"],
      "El resumen respeta el sentido original.",
    ),
    R(
      "Lista de revisión",
      "Antes de publicar:\n\n- ¿La idea principal se entiende en la primera línea?\n- ¿Están completos los datos (fecha, hora, lugar, contacto)?\n- ¿Revisé tildes, mayúsculas y puntuación?\n- ¿Lo leí en voz alta?\n- ¿Cumple los seis principios?\n- ¿Lo revisó otra persona o quien debe aprobarlo?",
    ),
    C(
      "Caso",
      "Vas a publicar un texto. ¿Cuál es la última comprobación de la lista?",
      "Que lo haya revisado otra persona o quien debe aprobarlo",
      ["Que tenga muchos emojis", "Que sea lo más largo posible"],
      "Siempre se pide una segunda mirada.",
    ),
    R(
      "Para llevar",
      "Ahora sabes planear, corregir y escribir los textos de un equipo de comunicaciones.\n\n**Antes de seguir:** reescribe el titular de la última publicación de tu congregación con menos de 10 palabras.",
    ),
  ),
};
