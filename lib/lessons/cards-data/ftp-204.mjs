// FTP-204 · Video.
import { C, O, R, deck, V } from "../card-helpers.mjs";

export const FTP_204 = {
  "Clase 1 · Lenguaje audiovisual": deck(
    R(
      "El idioma del video",
      "Un primer plano dice «mira lo que siente»; un plano general dice «mira dónde estamos». Quien conoce ese idioma cuenta historias que **se entienden sin explicación**.",
    ),
    R(
      "Plano, escena e historia",
      "El video es una secuencia de planos. Un **plano** es lo que se graba entre que se enciende y se apaga la grabación. Varios planos forman una **escena**, y varias escenas forman la **historia**.",
    ),
    R(
      "Escala de planos",
      "- **Gran plano general:** el lugar completo; ubica.\n- **Plano general:** persona de cuerpo entero; muestra la acción.\n- **Plano medio:** de la cintura hacia arriba; conversación.\n- **Primer plano:** rostro y hombros; emoción.\n- **Primerísimo primer plano:** parte del rostro; intensidad.\n- **Plano detalle:** un objeto (manos, Biblia); destaca algo.",
    ),
    V(
      "La misma persona, seis planos",
      "video-escala",
      "Entre más cerca, más emoción; entre más lejos, más contexto.",
      "Seis recuadros de la misma persona: gran plano general con el templo, plano general de cuerpo entero, plano medio, primer plano, primerísimo primer plano y detalle de la Biblia en sus manos.",
    ),
    C(
      "Clasifica",
      "Para mostrar la emoción de una persona, el plano ideal es…",
      "el primer plano",
      ["el gran plano general", "el plano medio"],
      "Rostro y hombros transmiten emoción.",
    ),
    C(
      "Caso",
      "Quieres destacar las manos de alguien sobre la Biblia. ¿Qué plano usas?",
      "Plano detalle",
      ["Plano general", "Gran plano general"],
      "Destaca un objeto o una parte.",
    ),
    R(
      "Ángulos",
      "**Normal:** a la altura de los ojos, neutral. **Picado:** desde arriba, hace ver pequeño o vulnerable. **Contrapicado:** desde abajo, engrandece. **Cenital:** vertical desde arriba, muestra la disposición del espacio.\n\nAl grabar al predicador, el ángulo normal o ligeramente bajo es más respetuoso.",
    ),
    V(
      "Dónde poner la cámara",
      "video-angulos",
      "Para el predicador, a la altura de los ojos o apenas más abajo.",
      "Una persona vista de lado con tres cámaras: picado desde arriba, normal a los ojos y contrapicado desde abajo. Aparte, el cenital mira el salón directo desde el techo.",
    ),
    C(
      "Completa",
      "Un ángulo desde arriba que hace ver a la persona pequeña o vulnerable se llama…",
      "picado",
      ["contrapicado", "normal"],
      "El contrapicado, en cambio, engrandece.",
    ),
    R(
      "Movimientos y continuidad",
      "**Paneo** (giro horizontal), **tilt** (vertical), **travelling** (desplazar la cámara), **zoom**. Cada movimiento debe tener un motivo.\n\nLa **continuidad** hace que los cortes no se noten. El **eje de acción** (regla de los 180°) es una línea imaginaria entre dos personas que hablan: la cámara se queda de un solo lado.",
    ),
    V(
      "Cuatro movimientos",
      "video-movimientos",
      "Si no sabes para qué te mueves, deja la cámara quieta.",
      "Paneo: la cámara gira de lado a lado. Tilt: sube o baja la mirada. Travelling: la cámara se desplaza. Zoom: acerca la imagen sin moverse.",
    ),
    V(
      "La línea que no se cruza",
      "video-eje",
      "Escoge un lado al empezar y quédate ahí toda la entrevista.",
      "Dos personas frente a frente vistas desde arriba y una línea que las une. Tres cámaras están del mismo lado, correcto. Una cámara al otro lado cruza el eje, incorrecto.",
    ),
    C(
      "Caso",
      "En una entrevista, la cámara cambia al otro lado de la línea entre los dos y parece que cambian de lugar. ¿Qué se rompió?",
      "El eje de acción (regla de los 180°)",
      ["La escala de planos", "La temperatura de color"],
      "La cámara debe quedarse de un solo lado del eje.",
    ),
    R(
      "Para llevar",
      "Los planos son las palabras del video. En la clase 2 veremos los parámetros técnicos.\n\n**Antes de seguir:** mira un video corto cristiano bien hecho y anota los planos que usa.",
    ),
  ),

  "Clase 2 · Fundamentos técnicos de video": deck(
    R(
      "Errores que se evitan antes",
      "Un video vertical para una pantalla horizontal, o con imágenes que parpadean bajo las luces, son errores técnicos que se **evitan antes de presionar grabar**.",
    ),
    R(
      "Resolución y relación de aspecto",
      "Resoluciones: HD 1280 × 720, Full HD 1920 × 1080, 4K 3840 × 2160.\n\n- **16:9** horizontal: YouTube, pantallas, transmisiones.\n- **9:16** vertical: historias, Reels, Shorts, TikTok.\n- **1:1** cuadrado y **4:5** vertical para el feed.\n\nSe decide **antes de grabar** dónde se publicará.",
    ),
    V(
      "El mismo lugar en tres formatos",
      "video-aspecto",
      "Si es para historias, gira el celular antes de grabar.",
      "El mismo templo en 16:9 para YouTube y pantallas, en 9:16 para historias y Reels, y en 1:1 para el feed. En los formatos angostos se pierden los lados.",
    ),
    C(
      "Caso",
      "El video irá a un Reel. ¿Qué relación de aspecto grabas?",
      "9:16 vertical",
      ["16:9 horizontal", "4:3"],
      "Los Reels son verticales.",
    ),
    R(
      "Cuadros por segundo",
      "- **24 fps:** aspecto cinematográfico.\n- **30 fps:** estándar en Colombia y redes.\n- **60 fps:** movimientos rápidos o cámara lenta.\n\nTodo un proyecto debe grabarse **con los mismos fps**.",
    ),
    V(
      "Un segundo de video",
      "video-fps",
      "Ante la duda, 30 fps para todo el proyecto.",
      "Un segundo dividido en 24, 30 y 60 cuadros. 24 da aspecto de cine, 30 es lo normal en redes y 60 sirve para acción o cámara lenta. No se mezclan en un proyecto.",
    ),
    C(
      "Completa",
      "Dentro de un mismo proyecto, los fps deben…",
      "ser los mismos en todas las tomas",
      ["variar según el ánimo", "ser siempre 60"],
      "Mezclar fps genera problemas de edición.",
    ),
    R(
      "Obturación en video",
      "Regla práctica: velocidad cercana al **doble de los fps** (1/60 s para 30 fps) para un movimiento natural.\n\nBajo algunas luces eléctricas aparece parpadeo; en Colombia, con red de **60 Hz**, usar 1/60 o 1/120 s suele reducirlo.",
    ),
    C(
      "Caso",
      "Grabas a 30 fps. ¿Qué velocidad de obturación usas como referencia?",
      "1/60 s",
      ["1/1000 s", "1/8 s"],
      "El doble de los fps.",
    ),
    R(
      "Códec, contenedor y bitrate",
      "El **códec** comprime: H.264 es el más compatible; H.265 (HEVC) comprime más pero algunos equipos no lo leen. El **contenedor** guarda video y audio: MP4 (el más compatible) o MOV.\n\nEl **bitrate** son los datos por segundo: más bitrate, más calidad y más peso.",
    ),
    V(
      "Qué hay dentro de un MP4",
      "video-codec",
      "La extensión te dice la caja, no lo que trae adentro.",
      "Una caja llamada video.mp4 es el contenedor. Adentro van la imagen comprimida con H.264 y el sonido con AAC. H.264 abre en casi todo; H.265 pesa menos, pero algunos equipos no lo leen.",
    ),
    C(
      "Clasifica",
      "El formato más compatible para publicar es…",
      "MP4 con H.264",
      ["MOV con HEVC", "ZIP"],
      "Es el más compatible entre equipos.",
    ),
    R(
      "Para llevar",
      "Configurar bien evita problemas que la edición no arregla. En la clase 3 veremos la luz y el sonido.\n\n**Antes de seguir:** revisa en la cámara de tu celular la resolución, los fps y si graba en H.264 o HEVC.",
    ),
  ),

  "Clase 3 · Iluminación y audio para video": deck(
    R(
      "La mitad del video",
      "El público perdona una imagen regular, pero **abandona un video que no se oye bien**. Luz y sonido son la mitad del video.",
    ),
    R(
      "Esquema de tres puntos",
      "- **Luz principal:** la más fuerte, a unos 45° del rostro.\n- **Luz de relleno:** del otro lado, más suave, aclara sombras.\n- **Contraluz:** detrás de la persona, separa la figura del fondo.\n\nCon pocos recursos: una ventana como principal, una cartulina blanca de relleno y una lámpara detrás.",
    ),
    V(
      "Tres luces, con lo que hay en casa",
      "video-tres-puntos",
      "Si solo tienes una, usa la ventana.",
      "Plano desde arriba: la persona frente a la cámara, la luz principal a 45 grados, el relleno al otro lado y el contraluz detrás. En casa: una ventana, una cartulina blanca y una lámpara.",
    ),
    C(
      "Clasifica",
      "La luz que separa la figura del fondo es…",
      "el contraluz",
      ["la luz principal", "la luz de relleno"],
      "Va detrás de la persona.",
    ),
    R(
      "Temperatura de color",
      "**No se mezclan luces de colores distintos** en el rostro (luz de ventana azulada con bombillo amarillo). Se elige una y se ajusta el balance de blancos (FTP-201).",
    ),
    C(
      "Caso",
      "Hay luz azulada de ventana y un bombillo amarillo sobre la cara. ¿Qué haces?",
      "Elegir una sola luz y ajustar el balance de blancos",
      ["Dejar ambas encendidas", "Subir el ISO"],
      "No se mezclan luces de distinto color en el rostro.",
    ),
    R(
      "Captura de audio",
      "El micrófono del celular capta mucho ambiente. Mejor: un **lavalier** conectado al celular, a unos **20 cm** de la boca, o grabar el audio aparte con otro celular cerca de la persona. Lugar silencioso, lejos de ventiladores y de la calle.",
    ),
    V(
      "Acerca el micrófono, no la cámara",
      "video-audio-cerca",
      "Un micrófono de solapa sencillo cambia más que una cámara nueva.",
      "Con el micrófono del celular a dos metros entran el ventilador, la calle y el eco. Con uno de solapa a 20 centímetros de la boca entra la voz.",
    ),
    C(
      "Caso",
      "Una entrevista en el patio del templo tiene ruido de calle. ¿Qué conviene?",
      "Trasladarse a un salón cerrado y usar un lavalier",
      ["Subir el volumen al editar", "Grabar más lejos de la persona"],
      "El ambiente se controla antes de grabar.",
    ),
    R(
      "Sincronización y tono de sala",
      "Si el audio va aparte, se da una **palmada frente a la cámara** al inicio; en la edición se alinean el pico del audio y el momento de la palmada. Muchos editores sincronizan por forma de onda.\n\nSe graban **10 segundos de silencio** del lugar (tono de sala) y se revisa con audífonos durante la grabación.",
    ),
    V(
      "Para qué sirve la palmada",
      "video-palmada",
      "Una palmada fuerte, frente a la cámara y con los dos grabando.",
      "Dos pistas de audio, cámara y micrófono, aparecen corridas en el editor. Al juntar el pico de la palmada en las dos, quedan sincronizadas.",
    ),
    C(
      "Completa",
      "La palmada al inicio sirve para…",
      "sincronizar el audio con la imagen",
      ["subir el volumen", "corregir el color"],
      "Se alinean el pico del audio y la palmada.",
    ),
    R(
      "Para llevar",
      "Buena luz y buen sonido hacen profesional un video sencillo. En la clase 4 planearemos antes de grabar.\n\n**Antes de seguir:** busca en tu casa o templo el mejor lugar para grabar una entrevista: luz suave y poco ruido.",
    ),
  ),

  "Clase 4 · Narrativa y planificación": deck(
    R(
      "Una hora ahorra tres",
      "El error más común es grabar sin plan y descubrir en la edición que faltan tomas. **Una hora de planeación ahorra tres de edición.**",
    ),
    R(
      "La ficha de idea",
      "Resume el video en cinco preguntas: ¿qué quiero contar?, ¿para qué?, ¿para quién?, ¿en qué plataforma? y ¿qué debe hacer el espectador al final?",
    ),
    R(
      "Estructura narrativa",
      "**Inicio:** gancho en los primeros 3 segundos. **Desarrollo:** la historia o la información. **Cierre:** mensaje y llamado a la acción.\n\nEn testimonios: antes, encuentro con Dios, después.",
    ),
    V(
      "Un testimonio de un minuto",
      "video-estructura",
      "Empieza por la frase más fuerte, no por el saludo.",
      "Línea de un minuto con tres partes: gancho en los primeros tres segundos, desarrollo con lo que pasó y cierre con una invitación. Cada parte tiene una frase de ejemplo.",
    ),
    O(
      "Ordena la estructura de un testimonio.",
      ["Antes", "Encuentro con Dios", "Después"],
      "Es la estructura que propone la clase para testimonios.",
    ),
    C(
      "Completa",
      "El gancho de un video debe aparecer en…",
      "los primeros 3 segundos",
      ["los últimos 3 segundos", "el minuto 2"],
      "Ahí se decide si la persona sigue mirando.",
    ),
    R(
      "Guion literario y técnico",
      "El **literario** cuenta lo que pasa y lo que se dice. El **técnico** agrega, por cada plano: número, escala, ángulo, movimiento, audio y duración.\n\nEl **storyboard** dibuja cada plano en recuadros; el **plan de rodaje** agrupa los planos por lugar y hora, y lista equipos, personas y permisos.",
    ),
    V(
      "Un guion dibujado",
      "video-storyboard",
      "No tienes que dibujar bien: basta con que el equipo lo entienda.",
      "Tres recuadros con su plano, su audio y su duración: general del templo, 3 segundos; medio de una persona que habla, 12 segundos; detalle cenital de una Biblia, 4 segundos.",
    ),
    C(
      "Clasifica",
      "¿Qué documento agrega escala, ángulo, movimiento, audio y duración por plano?",
      "El guion técnico",
      ["El guion literario", "La ficha de idea"],
      "El literario solo cuenta qué pasa y qué se dice.",
    ),
    R(
      "Roles",
      "Incluso en equipos pequeños conviene repartir: **dirección, cámara, sonido y producción** (permisos, horarios, logística).",
    ),
    V(
      "Quién hace qué",
      "video-roles",
      "Acuerden las tareas antes de llegar al lugar.",
      "Cuatro tareas: dirección cuida la historia; cámara, el encuadre, el foco y la luz; sonido escucha con audífonos; producción ve permisos, horario y personas. Si son dos, cada uno toma dos.",
    ),
    C(
      "Caso",
      "Video invitación de 30 segundos. ¿Cómo cierra?",
      "Con la fecha y la hora en pantalla",
      ["Sin información de fecha", "Con una oración de 2 minutos"],
      "Cierra con mensaje y llamado a la acción.",
    ),
    R(
      "Para llevar",
      "Un buen plan es la mitad del video. En la clase 5 lo editaremos y publicaremos.\n\n**Antes de seguir:** escribe la idea del video de tu proyecto en la ficha.",
    ),
  ),

  "Clase 5 · Edición y publicación básica": deck(
    R(
      "Donde la historia toma forma",
      "La edición es donde la historia toma forma. También es donde más tiempo se pierde **si no hay orden**.",
    ),
    R(
      "Flujo de edición",
      "1. Organizar el material en carpetas.\n2. Revisar y marcar las mejores tomas.\n3. Armar el corte bruto siguiendo el guion.\n4. Ajustar el ritmo.\n5. Agregar música, títulos y subtítulos.\n6. Corregir color y nivel de audio.\n7. Revisar y exportar.",
    ),
    V(
      "Siete pasos, cuatro momentos",
      "video-flujo",
      "No pongas música ni efectos antes de terminar el corte bruto.",
      "Siete pasos agrupados. Ordenar: carpetas y mejores tomas. Contar: corte bruto y ritmo. Pulir: música, títulos, subtítulos, color y audio. Entregar: revisar y exportar.",
    ),
    O(
      "Ordena el flujo de edición.",
      [
        "Organizar el material",
        "Marcar las mejores tomas",
        "Armar el corte bruto",
        "Ajustar el ritmo",
        "Agregar música y subtítulos",
        "Exportar",
      ],
      "Así lo propone la clase.",
    ),
    R(
      "Selección y ritmo",
      "Se descartan las tomas desenfocadas, movidas o con mal audio. Se elige **la que mejor cuenta, no la más bonita**.\n\nPlanos cortos dan energía; largos, reflexión. En redes, los primeros 3 segundos deciden si la persona sigue mirando.",
    ),
    V(
      "Así se ve la línea de tiempo",
      "video-linea-tiempo",
      "Primero la voz y las tomas; la música y el texto van después.",
      "Línea de tiempo de un editor con cuatro pistas: texto, video con cuatro tomas, voz de la entrevista y música suave. Una línea roja marca el instante que se ve.",
    ),
    C(
      "Caso",
      "Dos tomas: una muy bonita pero que no cuenta lo que dice el guion, y otra sencilla que sí. ¿Cuál eliges?",
      "La que mejor cuenta la historia",
      ["La más bonita", "La más larga"],
      "Se elige la toma que mejor cuenta.",
    ),
    R(
      "Títulos y subtítulos",
      "Muchas personas ven videos **sin sonido**: los subtítulos son indispensables. Deben ser legibles, cortos (máximo dos líneas), sin errores de ortografía y sincronizados. Los títulos siguen la identidad visual (FTP-202).",
    ),
    V(
      "Subtítulos que se leen",
      "video-subtitulos",
      "Revísalos en un celular, no en el computador.",
      "El mismo video con dos subtítulos. El primero tiene cuatro líneas, sin tildes y tapa el rostro. El segundo tiene dos líneas, fondo oscuro y buena ortografía.",
    ),
    C(
      "Completa",
      "Los subtítulos deben tener como máximo…",
      "dos líneas",
      ["cinco líneas", "una página"],
      "Cortos y legibles.",
    ),
    R(
      "Exportación y publicación",
      "MP4 con H.264, con la resolución y los fps del proyecto. Para cada plataforma, la relación de aspecto correspondiente. **Antes de publicar:** ver el video completo en un celular y pedir la aprobación necesaria.",
    ),
    C(
      "Caso",
      "Tienes un testimonio de 4 minutos y quieres un Reel. ¿Qué haces?",
      "Una versión de 60 segundos con los momentos más fuertes, subtítulos grandes y formato vertical",
      ["Subir los 4 minutos en horizontal", "Subir solo el audio"],
      "Se adapta a cada plataforma.",
    ),
    R(
      "Para llevar",
      "Ya conoces el lenguaje del video, su técnica, la luz y el sonido, la planeación y la edición.\n\n**Antes de seguir:** instala un editor gratuito y explora la línea de tiempo, los cortes y los subtítulos.",
    ),
  ),
};
