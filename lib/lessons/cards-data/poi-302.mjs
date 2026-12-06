// POI-302 · Radio y podcast.
import { C, O, R, deck } from "../card-helpers.mjs";

export const POI_302 = {
  "Clase 1 · Locución y expresión vocal": deck(
    R(
      "La voz lo es todo",
      "En radio **el oyente no ve gestos ni imágenes**. Una voz clara, cálida y natural genera confianza. Hablar en radio es hablarle a **una persona**, no a una multitud: tono cercano, como en una conversación.",
    ),
    R(
      "Respiración y articulación",
      "La **respiración diafragmática** (el abdomen se expande al inhalar) da aire suficiente y voz estable. Se respira en las pausas naturales del texto, no a mitad de una idea.\n\nArticulación: pronunciar cada sílaba sin exagerar, cuidar las eses finales y las consonantes, no «comerse» palabras. Ejercicios: trabalenguas lentos y luego rápidos.",
    ),
    C(
      "Completa",
      "Al hablar en radio se respira…",
      "en las pausas naturales del texto",
      ["a mitad de una idea", "nunca"],
      "Así la voz se mantiene estable.",
    ),
    R(
      "Ritmo, entonación y pausas",
      "Velocidad cómoda (ni lenta ni atropellada). Variar la entonación evita la monotonía. **Las pausas dan énfasis y dejan pensar al oyente.**",
    ),
    C(
      "Caso",
      "El mismo anuncio leído de corrido suena a lista. ¿Cómo lo haces sonar a invitación?",
      "Con pausas antes de la fecha y énfasis en «estamos invitados»",
      ["Leyéndolo más rápido", "Con voz monótona"],
      "Las pausas y el énfasis dan intención.",
    ),
    R(
      "Lectura expresiva y cuidado de la voz",
      "Entender el texto antes de leerlo; marcar en el guion pausas (/), énfasis (subrayado) y respiraciones; **sonreír** cuando el texto es alegre, porque la sonrisa se escucha.\n\nCalentar antes de grabar (bostezos, vibración de labios, escalas suaves), tomar agua, evitar gritar y descansar la voz.",
    ),
    C(
      "Completa",
      "Sonreír al leer un texto alegre sirve porque…",
      "la sonrisa se escucha",
      ["se ve en la grabación", "baja el volumen"],
      "Da calidez a la voz.",
    ),
    R(
      "Para llevar",
      "La voz se entrena. En la clase 2 aprenderemos a escribir para ella.\n\n**Antes de seguir:** graba un párrafo y escúchate: ¿qué mejorarías?",
    ),
  ),

  "Clase 2 · Guion y lenguaje radiofónico": deck(
    R(
      "Escribir para entenderse a la primera",
      "Lo que se lee bien no siempre se escucha bien. El oyente **no puede volver atrás**: el guion de radio se escribe para entenderse a la primera.",
    ),
    R(
      "Elementos y estructura",
      "Voz, música, efectos y silencio (FTP-203): en el guion se indica cuándo entra y sale cada uno.\n\nEstructura: **apertura** (identificación y saludo), **desarrollo** (segmentos) y **cierre** (resumen, invitación y despedida).",
    ),
    O(
      "Ordena la estructura del guion.",
      [
        "Apertura: identificación y saludo",
        "Desarrollo: segmentos",
        "Cierre: resumen, invitación y despedida",
      ],
      "Así se organiza el programa.",
    ),
    R(
      "Tipos de guion",
      "- **Literario:** solo el texto.\n- **Técnico:** texto más indicaciones de control (música, efectos, tiempos) en dos columnas.\n- **De continuidad o escaleta:** lista de segmentos con duraciones, usada en programas en vivo.",
    ),
    C(
      "Clasifica",
      "Un guion con dos columnas: control (música, efectos, tiempos) y locución, es un guion…",
      "técnico",
      ["literario", "de escaleta"],
      "El literario solo tiene el texto.",
    ),
    R(
      "Escribir para el oído",
      "**Frases cortas, una idea por frase, palabras sencillas, cifras redondeadas y repetición de los datos importantes al final.** Evitar siglas sin explicar y paréntesis.",
    ),
    C(
      "Caso",
      "¿Cuál se escribe mejor para el oído?",
      "Anota esta fecha: del 12 al 14 de marzo es la convención del distrito. Repito: del 12 al 14 de marzo",
      [
        "El Distrito 34 informa que la convención se realizará del 12 al 14 de marzo en la sede principal (ver dirección en la página)",
        "Convención distrital, fecha según el comunicado oficial anexo",
      ],
      "Frases cortas y datos repetidos.",
    ),
    R(
      "Guiones informativos",
      "Un boletín usa la **pirámide invertida** (lo más importante primero). Un programa de edificación alterna locución, música y participación.\n\n**Antes de seguir:** reescribe un anuncio de tu congregación para ser escuchado.",
    ),
  ),

  "Clase 3 · Producción de programas radiales": deck(
    R(
      "Más que una prédica grabada",
      "Un programa **no es una prédica grabada**. Es una experiencia sonora con estructura, variedad y un propósito claro.",
    ),
    R(
      "Tipos de programas",
      "- **Informativo:** noticias de la iglesia y el distrito.\n- **Educativo:** enseña un tema.\n- **De edificación:** reflexión, oración, testimonio.\n- **Evangelístico:** para quien no conoce a Cristo, con lenguaje cercano.\n- **Musical:** música con presentación y contexto.",
    ),
    C(
      "Clasifica",
      "Un programa para quien no conoce a Cristo, con lenguaje cercano, es…",
      "evangelístico",
      ["educativo", "informativo"],
      "Busca anunciar el evangelio.",
    ),
    R(
      "Entrevistas",
      "Preparar al invitado, investigar el tema, llevar **preguntas abiertas** (¿cómo?, ¿por qué?, ¿qué sintió?), **escuchar más que hablar** y cerrar con una pregunta que deje un mensaje.",
    ),
    C(
      "Caso",
      "¿Qué pregunta es abierta?",
      "¿Qué sintió cuando lo vivió?",
      ["¿Fue bonito?", "¿Estuvo presente?"],
      "Invita a contar, no a responder sí o no.",
    ),
    R(
      "Estructura de 15 minutos",
      "Cortina y saludo (1 min), versículo y reflexión (4), canción (4), testimonio o entrevista (4), anuncios e invitación (1), oración y despedida (1).",
    ),
    C(
      "Completa",
      "En el programa de 15 minutos, la reflexión con versículo dura…",
      "4 minutos",
      ["1 minuto", "10 minutos"],
      "Igual que la canción y el testimonio.",
    ),
    R(
      "Roles",
      "**Productor** (planea y coordina), **libretista** (escribe), **locutor o presentador**, **operador de audio o editor** y **musicalizador**.\n\n**Antes de seguir:** piensa qué tipo de programa necesita tu congregación o distrito.",
    ),
  ),

  "Clase 4 · Producción, edición y mezcla sonora": deck(
    R(
      "El guion cobra vida",
      "Un buen programa suena **limpio, con voces claras y transiciones suaves**.",
    ),
    R(
      "Planificar la grabación",
      "Lista de lo que se graba (locuciones, entrevista, testimonios), dónde, con qué equipo y en qué orden. Grabar en un **espacio pequeño con cortinas, cojines o ropa colgada** para reducir el eco.",
    ),
    C(
      "Caso",
      "¿Dónde conviene grabar voces en casa?",
      "En un espacio pequeño con cortinas, cojines o ropa colgada",
      ["En una sala grande vacía", "Junto a una ventana con tráfico"],
      "Reduce el eco.",
    ),
    R(
      "Voces y entrevistas",
      "Micrófono a **distancia constante** y nivel con margen (FTP-203). Para entrevistas a distancia: el invitado graba su voz en su celular mientras habla por llamada y envía el archivo (**doble grabación**), lo que da mucha mejor calidad que grabar la llamada.",
    ),
    C(
      "Caso",
      "Un testimonio grabado por llamada suena lejano. ¿Qué haces?",
      "Pedir a la persona que grabe una nota de voz en su celular cerca de la boca",
      ["Subir el volumen de la llamada", "Publicarlo así"],
      "La doble grabación mejora mucho la calidad.",
    ),
    R(
      "Música, efectos y edición",
      "Música con **derechos de uso claros** y coherente con el tono; efectos solo cuando aportan. Edición: quitar errores, muletillas excesivas y silencios largos **sin dejar la voz robotizada**. Pistas separadas: voces, música y efectos.",
    ),
    C(
      "Completa",
      "Al editar una voz, se quitan errores y silencios largos…",
      "sin dejar la voz robotizada",
      ["hasta quitar toda respiración", "sin guardar el original"],
      "La edición debe sonar natural.",
    ),
    R(
      "Mezcla y exportación",
      "Reducción de ruido suave, ecualización y compresión de voces, **música baja bajo la voz** y normalización final para un volumen parejo. Exportar **máster WAV** y versión **MP3**.\n\n**Antes de seguir:** prepara el espacio de grabación en tu casa o templo.",
    ),
  ),

  "Clase 5 · Programación y organización radial": deck(
    R(
      "Constancia y fidelidad",
      "Un programa aislado se olvida; un programa constante, **a la misma hora y con la misma identidad**, forma oyentes fieles.",
    ),
    R(
      "Programación, audiencia y objetivos",
      "Es la organización de los programas en el tiempo según la audiencia y los objetivos. ¿Quién escucha a esa hora? (Madrugada: personas que van al trabajo; noche: familias.) ¿Qué se busca: edificar, informar o evangelizar?",
    ),
    C(
      "Caso",
      "Quieres llegar a familias reunidas. ¿Cuál es una hora adecuada según la clase?",
      "En la noche",
      ["En la madrugada", "A mitad de la jornada de trabajo"],
      "Por la noche escuchan las familias.",
    ),
    R(
      "Parrilla e identidad",
      "La **parrilla** es la tabla de programas por día y hora.\n\n**Cortina:** música que identifica el programa. **Separadores:** piezas cortas entre segmentos. **Identificación:** nombre del programa y de la congregación o distrito. Todo se mantiene igual en cada episodio.",
    ),
    C(
      "Clasifica",
      "La música que identifica el programa es…",
      "la cortina",
      ["el separador", "la parrilla"],
      "Se mantiene igual en cada episodio.",
    ),
    R(
      "Evaluación",
      "Escuchas o descargas, mensajes de oyentes, cumplimiento de horarios y de objetivos.",
    ),
    C(
      "Caso",
      "Un podcast distrital sale lunes (devocional de 5 minutos), miércoles (educativo de 15) y viernes (testimonios y noticias de 10). ¿Qué es eso?",
      "La parrilla semanal",
      ["La cortina", "La identificación"],
      "Es la tabla de programas por día y hora.",
    ),
    R(
      "Para llevar",
      "El programa tiene identidad y lugar. En la clase 6 lo produciremos completo.\n\n**Antes de seguir:** define cuándo y dónde se publicaría tu programa.",
    ),
  ),

  "Clase 6 · Producción radial aplicada": deck(
    R(
      "Una clase práctica",
      "Reúnes la locución, el guion, los segmentos, la mezcla y la identidad **en un solo producto**.",
    ),
    R(
      "Lista de producción del piloto",
      "Ficha del programa → guion técnico completo → grabación de todos los segmentos → edición → mezcla con identidad sonora → escucha completa → correcciones → exportación → evaluación con oyentes.",
    ),
    O(
      "Ordena la parte central de la producción del piloto.",
      [
        "Guion técnico completo",
        "Grabación de los segmentos",
        "Edición",
        "Mezcla con identidad sonora",
        "Escucha completa",
      ],
      "Primero se escribe, luego se graba, edita y mezcla.",
    ),
    R(
      "Preparación de recursos",
      "Confirmar **invitados, permisos de testimonios, música con derechos y respaldo** de los archivos.",
    ),
    C(
      "Caso",
      "Vas a incluir un testimonio en el piloto. ¿Qué confirmas antes?",
      "El permiso del testimonio",
      ["Solo el volumen", "Nada: es un piloto"],
      "También invitados, música con derechos y respaldo.",
    ),
    R(
      "Evaluación con oyentes",
      "Pregunta a **tres personas del público:** ¿qué recuerdas?, ¿qué te gustó?, ¿en qué momento te distrajiste?, ¿lo escucharías de nuevo?",
    ),
    C(
      "Caso",
      "Un oyente dice que la música tapaba parte de la reflexión. ¿Qué haces?",
      "Bajar la música unos 3 dB en ese segmento y volver a exportar",
      ["Subir la voz sin revisar", "Quitar la reflexión"],
      "La voz debe entenderse sobre la música.",
    ),
    R(
      "Para llevar",
      "Ya sabes hablar, escribir y producir para el oído.\n\n**Antes de seguir:** revisa tu lista de producción y marca lo que falta.",
    ),
  ),
};
