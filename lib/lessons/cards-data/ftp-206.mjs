// FTP-206 · Tecnología y equipos.
import { C, O, R, deck, V } from "../card-helpers.mjs";

export const FTP_206 = {
  "Clase 1 · Fundamentos de equipos": deck(
    R(
      "Cada culto empieza con una búsqueda",
      "«¿Tenemos un cable para conectar la cámara al computador?». Si nadie sabe qué equipos hay ni qué conexiones tienen, cada culto empieza buscando. **El inventario es el primer paso del orden técnico.**",
    ),
    R(
      "Clasificación de equipos",
      "- **Audio:** micrófonos, consola, interfaz, parlantes, monitores.\n- **Video:** cámaras, capturadoras, proyectores, pantallas.\n- **Fotografía:** cámaras, lentes, trípodes.\n- **Iluminación:** paneles, reflectores.\n- **Computación:** computadores, discos, red.",
    ),
    V(
      "Cinco grupos, un código",
      "equipo-tipos",
      "Con el código cualquiera sabe de qué hablas.",
      "Cinco grupos de equipos con su código: audio AUD-01, video y foto VID-01, pantallas PAN-01, iluminación LUZ-01 y computación COM-01.",
    ),
    C(
      "Clasifica",
      "Una capturadora pertenece a los equipos de…",
      "video",
      ["audio", "iluminación"],
      "Junto con cámaras, proyectores y pantallas.",
    ),
    R(
      "Compatibilidad",
      "Antes de comprar o conectar: ¿qué salida tiene un equipo y qué entrada el otro?, ¿soportan la misma resolución y fps?, ¿el computador tiene el puerto y la potencia necesarios?\n\nSe compra según **la necesidad real, no la publicidad**.",
    ),
    V(
      "Tres preguntas antes de comprar",
      "equipo-compatibilidad",
      "Si no sabes responder una, todavía no compres.",
      "Una cámara y una capturadora con un signo de pregunta en medio. Tres preguntas: ¿encaja?, ¿hablan igual?, ¿puede con eso?, cada una con su ejemplo.",
    ),
    C(
      "Caso",
      "La capturadora solo recibe 1080p a 30 fps y tu cámara entrega 1080p a 60 fps. ¿Qué haces?",
      "Configurar la cámara a 30 fps",
      ["Comprar otra capturadora sin revisar", "Ignorar la diferencia"],
      "Se adapta la configuración a lo que soporta el equipo.",
    ),
    R(
      "Inventario",
      "Una hoja de cálculo con: **código, equipo, marca y modelo, número de serie, entradas y salidas, estado, ubicación, responsable y fecha de última revisión.** Los manuales se guardan en la carpeta del equipo (FDC-106).",
    ),
    V(
      "La ficha de una cámara",
      "equipo-inventario",
      "Empieza por los cinco equipos que más usan.",
      "Una cámara con la etiqueta VID-03 y su ficha: equipo, marca y modelo, número de serie, salidas, ubicación, responsable y última revisión.",
    ),
    C(
      "Completa",
      "Un inventario de equipos debe incluir…",
      "número de serie, estado, ubicación y responsable",
      ["solo el precio", "solo la marca"],
      "Y la fecha de la última revisión.",
    ),
    R(
      "Para llevar",
      "Conocer lo que se tiene es la base del orden. En la clase 2 veremos cómo se conectan los equipos de video y datos.\n\n**Antes de seguir:** haz una lista rápida de los equipos de medios de tu congregación.",
    ),
  ),

  "Clase 2 · Conectores de video, datos y adaptadores": deck(
    R(
      "Donde más fallan las transmisiones",
      "En FTP-203 viste los conectores de audio (XLR, TRS, TS y RCA). Ahora completamos el mapa con **video y datos**, que es donde más fallas aparecen en las transmisiones.",
    ),
    R(
      "Conectores de video",
      "- **HDMI:** video y audio digital; el más común en cámaras y pantallas; en cables pasivos conviene no superar unos **10 a 15 metros**.\n- **SDI (BNC):** profesional, para distancias largas y con seguro.",
    ),
    C(
      "Caso",
      "La cámara está a 25 metros del computador. ¿Qué conviene?",
      "Un extensor HDMI por cable de red, una salida SDI con conversor, o reubicar el computador",
      ["Un HDMI pasivo de 25 metros", "Un cable RCA"],
      "Un HDMI pasivo de esa longitud puede fallar.",
    ),
    R(
      "USB y Ethernet",
      "- **USB-A y USB-B:** datos y energía.\n- **USB-C:** datos, energía y, en algunos equipos, video; **no todos los puertos USB-C llevan video**, se verifica en el manual.\n- **Ethernet (RJ45):** red de datos; internet estable para transmitir, preferible al wifi.\n\nUna capturadora USB 3.0 en un puerto USB 2.0 puede fallar o dar menos calidad.",
    ),
    V(
      "Reconócelos por la forma",
      "equipo-conectores",
      "Tómale foto al puerto antes de ir a comprar el cable.",
      "Seis conectores vistos de frente: HDMI, SDI redondo, RJ45 de red, USB-A rectangular, USB-B casi cuadrado y USB-C ovalado. No todo USB-C lleva video.",
    ),
    C(
      "Completa",
      "Para transmitir con internet estable es preferible…",
      "Ethernet (cable de red)",
      ["wifi", "RCA"],
      "El cable de red es más estable que el wifi.",
    ),
    C(
      "Caso",
      "Una capturadora USB 3.0 está en un puerto USB 2.0. ¿Qué puede pasar?",
      "Puede fallar o dar menos calidad",
      ["Funciona mejor que nunca", "Nada: los puertos son iguales"],
      "Las versiones tienen velocidades distintas.",
    ),
    R(
      "Adaptadores y conversores",
      "Un **adaptador** cambia la forma del conector (mini HDMI a HDMI). Un **conversor** cambia el tipo de señal (HDMI a SDI, HDMI a USB en una capturadora). Para distancias largas existen extensores de HDMI por cable de red.\n\nLos cables de audio largos deben ser **balanceados** para evitar zumbidos.",
    ),
    V(
      "Hasta dónde llega cada cable",
      "equipo-distancia",
      "Mide el recorrido real, con curvas y esquinas.",
      "Barras de distancia aproximada: USB 3.0 unos 3 metros, HDMI de 10 a 15, cable de red hasta 100 y SDI unos 100. Para más distancia se usa SDI o un extensor por cable de red.",
    ),
    V(
      "Se parecen, pero no hacen lo mismo",
      "equipo-adaptador",
      "Si la señal es distinta, un adaptador no sirve.",
      "El adaptador cambia la forma: de mini HDMI a HDMI con la misma señal. El conversor tiene un circuito que cambia la señal: de HDMI a USB.",
    ),
    C(
      "Clasifica",
      "Pasar de mini HDMI a HDMI es un trabajo para…",
      "un adaptador",
      ["un conversor", "un extensor"],
      "Solo cambia la forma del conector.",
    ),
    R(
      "Para llevar",
      "Con los conectores claros podemos armar el sistema. En la clase 3 seguiremos la señal completa.\n\n**Antes de seguir:** revisa qué salidas de video tiene la cámara o el celular que usa tu congregación.",
    ),
  ),

  "Clase 3 · Flujo de señal y sistemas": deck(
    R(
      "Tres caminos",
      "Un sistema de culto con transmisión tiene al menos tres caminos: **el sonido para el público, la imagen para las pantallas y la señal combinada para internet.** Verlos en un diagrama facilita montar y diagnosticar.",
    ),
    V(
      "Los tres caminos, dibujados",
      "medios-tres-caminos",
      "El tercer camino junta lo que ya existe en los otros dos y le suma la cámara.",
      "Camino 1: micrófonos, consola y parlantes. Camino 2: computador de letras y proyector. Camino 3: sonido, letras y cámara llegan al computador de transmisión y de ahí a internet.",
    ),
    R(
      "Entradas, salidas y rutas",
      "Toda conexión va de una **salida** a una **entrada**. Un diagrama dibuja cada equipo como un recuadro, con flechas que indican la dirección de la señal y el tipo de cable.",
    ),
    C(
      "Completa",
      "Toda conexión va de…",
      "una salida a una entrada",
      ["una entrada a otra entrada", "un parlante a otro parlante"],
      "Las flechas del diagrama indican esa dirección.",
    ),
    R(
      "Audio hacia la transmisión",
      "Micrófonos e instrumentos → consola. Un **auxiliar o salida de grabación** de la consola → interfaz de audio por USB → computador de transmisión. Así la transmisión tiene **su propia mezcla**.",
    ),
    V(
      "Dos mezclas desde la misma consola",
      "medios-ruta-audio",
      "De la consola salen dos caminos: uno para el templo y otro, independiente, para internet.",
      "Los micrófonos llegan a la consola. La salida principal va a los parlantes del templo. La salida auxiliar va a la interfaz de audio y, por USB, al computador de transmisión con su propia mezcla.",
    ),
    O(
      "Ordena el camino del audio hacia la transmisión.",
      [
        "Micrófonos a la consola",
        "Auxiliar de la consola",
        "Interfaz de audio USB",
        "Computador de transmisión",
      ],
      "La transmisión recibe una mezcla propia desde un auxiliar.",
    ),
    R(
      "Video y pantallas",
      "Cámara → HDMI → capturadora → USB → computador.\n\nComputador de presentaciones → **divisor HDMI** → proyector y capturadora, para que las letras o los versículos lleguen también a la transmisión.",
    ),
    V(
      "Una señal, dos destinos",
      "medios-divisor",
      "El divisor copia la misma imagen: no la parte ni la mezcla.",
      "El computador de presentaciones entrega una sola salida al divisor HDMI, que la envía a la vez al proyector del templo y a la capturadora de la transmisión.",
    ),
    C(
      "Caso",
      "Quieres que las letras de las canciones lleguen al proyector y también a la transmisión. ¿Qué usas?",
      "Un divisor HDMI hacia el proyector y la capturadora",
      ["Dos computadores iguales", "Un cable RCA"],
      "Una sola salida se reparte a dos destinos.",
    ),
    R(
      "El diagrama",
      "Un buen diagrama indica: **equipos, tipo de cable, longitud aproximada, dónde está cada equipo y quién lo opera.** Se imprime y se guarda junto a la consola.\n\n**Antes de seguir:** sigue con la vista los cables del sistema de tu templo, desde un micrófono hasta el parlante.",
    ),
  ),

  "Clase 4 · Computadores y software de medios": deck(
    R(
      "El computador lo explica",
      "Una transmisión que se corta o un video que tarda horas en exportarse casi siempre se explica por el computador. Saber qué pide cada tarea ayuda a usar bien lo que hay y a **comprar con criterio**.",
    ),
    R(
      "Hardware básico",
      "- **Procesador:** hace los cálculos.\n- **Memoria RAM:** cuántas cosas a la vez; para video y transmisión, **16 GB o más**.\n- **Tarjeta gráfica:** acelera la codificación de video y OBS.\n- **Puertos** suficientes.",
    ),
    V(
      "Qué parte está fallando",
      "equipo-computador",
      "Antes de comprar otro computador, mira cuál es el problema.",
      "Cuatro partes y qué pasa si faltan. Procesador: todo va lento. Memoria RAM: se traba con varios programas. Tarjeta gráfica: la transmisión pierde cuadros. Disco SSD: tarda en abrir y exportar.",
    ),
    C(
      "Completa",
      "Para video y transmisión se recomiendan de RAM…",
      "16 GB o más",
      ["2 GB", "4 GB"],
      "Permite hacer varias tareas a la vez.",
    ),
    R(
      "Almacenamiento y controladores",
      "Los **SSD** son mucho más rápidos que los **HDD**. Para editar video conviene un SSD interno y un disco externo para archivo. Un disco lleno hace lento todo el equipo.\n\nLos **drivers** se descargan solo de la página oficial del fabricante y se actualizan con cuidado, **no el día del culto**.",
    ),
    V(
      "La diferencia en minutos",
      "equipo-ssd",
      "Es la mejora que más se nota en un computador viejo.",
      "Copiar 50 GB toma unos 6 minutos en un disco duro y cerca de minuto y medio en un SSD, tiempos aproximados. En el SSD interno se edita y en el disco externo se archiva.",
    ),
    C(
      "Caso",
      "Es sábado y el culto con transmisión es mañana. Hay una actualización de drivers. ¿Qué haces?",
      "No actualizarla el día del culto; hacerlo en un día sin actividad",
      ["Actualizarla ya, sin probar", "Descargarla de cualquier sitio"],
      "Se actualiza con cuidado y desde la página oficial.",
    ),
    R(
      "Software gratuito",
      "- **Diseño:** Canva (gratuita), Inkscape, GIMP.\n- **Audio:** Audacity.\n- **Video:** DaVinci Resolve, CapCut (gratuita), Shotcut.\n- **Transmisión y grabación:** OBS Studio.",
    ),
    C(
      "Clasifica",
      "Para grabar y transmitir se usa…",
      "OBS Studio",
      ["Audacity", "GIMP"],
      "Audacity es para audio y GIMP para fotos.",
    ),
    C(
      "Caso",
      "El computador del templo tiene 8 GB de RAM y disco mecánico; la transmisión se corta. ¿Qué soluciones propone la clase?",
      "Inmediata: cerrar todo y bajar la resolución; de fondo: más RAM y un SSD",
      ["Reiniciar durante el culto", "Instalar más programas"],
      "Primero se alivia la carga y luego se mejora el equipo.",
    ),
    R(
      "Para llevar",
      "El computador es el centro del sistema. En la clase 5 daremos los primeros pasos en OBS Studio.\n\n**Antes de seguir:** revisa la ficha técnica del computador que usa tu equipo de medios.",
    ),
  ),

  "Clase 5 · OBS Studio: introducción": deck(
    R(
      "La herramienta más usada",
      "**OBS Studio** es un programa gratuito y de código abierto para grabar y transmitir; es la herramienta más usada por las iglesias. La configuración para transmitir se ve en POI-305.",
    ),
    R(
      "Qué es y dónde se descarga",
      "Combina fuentes (cámaras, pantallas, imágenes, audio) en **escenas**, y las graba o transmite. Se descarga gratis desde su página oficial, **obsproject.com**, para Windows, macOS y Linux.",
    ),
    C(
      "Caso",
      "¿De dónde descargas OBS Studio?",
      "De su página oficial, obsproject.com",
      ["De un enlace recibido por WhatsApp", "De cualquier sitio de descargas"],
      "Los programas se bajan de la página oficial.",
    ),
    R(
      "Escenas y fuentes",
      "Una **escena** es una composición («Inicio», «Predicación», «Alabanza con letras»). Una **fuente** es cada elemento dentro de la escena: cámara, captura de pantalla, imagen, texto, video, audio. Las fuentes de arriba en la lista se ven encima.",
    ),
    V(
      "La ventana de OBS",
      "obs-ventana",
      "Al principio solo necesitas estos cuatro paneles.",
      "Dibujo de la ventana de OBS: arriba la imagen que se transmite; abajo los paneles de escenas, fuentes, audio y controles, numerados y explicados.",
    ),
    C(
      "Clasifica",
      "«Predicación» es una…",
      "escena",
      ["fuente", "capturadora"],
      "Cada elemento dentro de ella es una fuente.",
    ),
    R(
      "Imágenes, textos y medios",
      "Se agrega el **logo** como imagen, un texto con el **nombre del predicador** (tercio inferior) y un video de **cuenta regresiva** para el inicio.",
    ),
    V(
      "Si algo no se ve, mira el orden",
      "obs-capas",
      "Arrastra la cámara al último lugar de la lista.",
      "Dos listas de fuentes. Con la cámara abajo se ven el logo y el nombre del predicador. Con la cámara arriba, la imagen los tapa.",
    ),
    C(
      "Caso",
      "En la escena «Predicación», ¿qué fuentes incluyes?",
      "Cámara a pantalla completa, logo, nombre del predicador y cita bíblica",
      ["Solo el logo", "Solo un video de cuenta regresiva"],
      "Es el ejemplo de la clase.",
    ),
    R(
      "Grabación local",
      "Antes de transmitir se practica grabando: en Ajustes, Salida, se elige carpeta y formato. Se recomienda **MKV**, que no se pierde si el programa se cierra de golpe, y luego convertirlo a **MP4**. Se graba un minuto y se revisa imagen y sonido.",
    ),
    V(
      "Por qué grabar en MKV",
      "obs-mkv",
      "Haz la prueba hoy con un minuto de grabación.",
      "Si se va la luz grabando en MP4, el archivo queda dañado. En MKV se conserva lo ya grabado. Pasos: grabar en MKV, convertir a MP4 y editar o publicar.",
    ),
    C(
      "Completa",
      "Se recomienda grabar en MKV porque…",
      "no se pierde si el programa se cierra de golpe",
      ["pesa menos que cualquier otro", "es el más compatible para publicar"],
      "Luego se convierte a MP4.",
    ),
    R(
      "Para llevar",
      "Ya sabes armar escenas. En la clase 6 aprenderás a cuidar los equipos.\n\n**Antes de seguir:** instala OBS Studio en un computador y explora sus paneles.",
    ),
  ),

  "Clase 6 · Cuidado y operación responsable": deck(
    R(
      "Mayordomía",
      "Los equipos de la congregación se compraron con ofrendas. Cuidarlos es **mayordomía** (1 Corintios 4:2): un cable bien enrollado y un equipo guardado a tiempo son servicio.",
    ),
    R(
      "Mantenimiento y almacenamiento",
      "Limpiar el polvo con brocha o aire, revisar cables y conectores, actualizar software en días sin actividad y probar los equipos poco usados.\n\nGuardar en lugares secos y frescos, con estuches acolchados; nunca dejar equipos en el carro al sol; retirar pilas de equipos que no se usarán.",
    ),
    C(
      "Caso",
      "Terminó el culto y alguien propone dejar la cámara en el carro al sol. ¿Qué dice la clase?",
      "Nunca: se guarda en un lugar seco y fresco, en su estuche",
      ["Está bien por unas horas", "Mejor dejarla en el carro toda la semana"],
      "El calor daña los equipos.",
    ),
    R(
      "Seguridad eléctrica",
      "Tomas con polo a tierra y reguladores; no sobrecargar multitomas; **encender primero las fuentes y la consola, y al final los parlantes** (y apagar en orden inverso) para evitar golpes de sonido; no manipular equipos con las manos mojadas. Las instalaciones las hace un electricista calificado.",
    ),
    V(
      "Qué se prende primero",
      "equipo-encendido",
      "Parlantes: los últimos en llegar y los primeros en irse.",
      "Para encender: fuentes, consola y parlantes. Para apagar: parlantes, consola y fuentes. Así se evita un golpe de sonido que puede dañar los parlantes.",
    ),
    C(
      "Completa",
      "Al encender el sistema de sonido, los parlantes se encienden…",
      "al final",
      ["primero", "junto con el micrófono"],
      "Se evitan golpes de sonido.",
    ),
    R(
      "Cableado",
      "Enrollar con la técnica **«arriba y abajo»** (sobre-bajo) para que no se dañen; etiquetar ambos extremos; asegurar con cinta los que cruzan pasillos para evitar caídas.",
    ),
    V(
      "Cómo enrollar un cable",
      "equipo-cable",
      "No lo enrolles en el codo: así se rompe por dentro.",
      "Un cable torcido y uno en vueltas parejas. Pasos: una vuelta por encima, la siguiente por debajo, alternar y amarrar. Se marcan las dos puntas y se pega con cinta el que cruza un pasillo.",
    ),
    C(
      "Caso",
      "Un cable de micrófono cruza el pasillo sin asegurar y un niño tropieza. ¿Qué lo habría evitado?",
      "Cinta y una ruta de cables por los bordes",
      ["Más ganancia en el micrófono", "Un cable más corto sin asegurar"],
      "Es un accidente evitable.",
    ),
    R(
      "Registro y protocolos",
      "Una hoja de registro con **fecha, equipo, falla, quién la reportó y cómo se resolvió**. Un protocolo de uso dice quién puede operar cada equipo y qué hacer al terminar.",
    ),
    V(
      "La lista del final",
      "equipo-despues",
      "Pégala junto a la consola y turnen a quien la revisa.",
      "Lista de seis tareas al terminar el culto: apagar en orden, sacar pilas, enrollar cables, guardar en estuches, copiar grabaciones y anotar fallas, con un ejemplo de falla anotada.",
    ),
    C(
      "Clasifica",
      "¿Qué incluye el registro de fallas?",
      "Fecha, equipo, falla, quién la reportó y cómo se resolvió",
      ["Solo el precio del equipo", "Solo el nombre del operador"],
      "Sirve para mejorar el mantenimiento.",
    ),
    R(
      "Para llevar",
      "Ya sabes clasificar equipos, conectarlos, entender el sistema, elegir el computador, empezar con OBS y cuidar todo.\n\n**Antes de seguir:** observa cómo se guardan los equipos de tu congregación al terminar el culto.",
    ),
  ),
};
