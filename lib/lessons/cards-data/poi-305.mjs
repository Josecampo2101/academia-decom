// POI-305 · Streaming y transmisión en vivo.
import { C, O, R, deck } from "../card-helpers.mjs";

export const POI_305 = {
  "Clase 1 · Fundamentos de transmisión en vivo": deck(
    R(
      "Fallan la conexión y la configuración",
      "La mayoría de transmisiones que se cortan no fallan por la cámara, sino por **la conexión o por una configuración que pide más de lo que el equipo o la red pueden dar**.",
    ),
    R(
      "Transmitir, grabar y retransmitir",
      "**Transmitir** es enviar en vivo; **grabar** es guardar localmente; **retransmitir** es volver a emitir algo grabado. Lo ideal es **transmitir y grabar a la vez** como respaldo.",
    ),
    C(
      "Clasifica",
      "Volver a emitir algo que ya estaba grabado es…",
      "retransmitir",
      ["transmitir en vivo", "grabar localmente"],
      "Lo ideal es transmitir y grabar a la vez.",
    ),
    R(
      "Arquitectura de una transmisión",
      "**Captura** (cámaras, micrófonos, pantallas) → **procesamiento** (mezcla y escenas en OBS) → **codificación** (comprimir el video) → **envío** por internet a la plataforma → **distribución** a los espectadores.",
    ),
    O(
      "Ordena la arquitectura de una transmisión.",
      ["Captura", "Procesamiento", "Codificación", "Envío a la plataforma", "Distribución"],
      "De la fuente hasta el espectador.",
    ),
    R(
      "La clave de transmisión",
      "YouTube y Facebook reciben la señal por RTMP o RTMPS, con una dirección de servidor y una **clave de transmisión**. Esa clave es como una contraseña: quien la tiene puede transmitir en nombre de la congregación; **nunca se comparte ni se muestra en pantalla.**",
    ),
    C(
      "Caso",
      "Un voluntario pide la clave de transmisión «para probar» y quiere tomarle una captura. ¿Qué haces?",
      "No se la compartes: la clave es como una contraseña",
      ["Se la envías por WhatsApp", "La dejas visible en OBS durante el culto"],
      "Quien la tiene puede transmitir en nombre de la congregación.",
    ),
    R(
      "Subida de internet y bitrate",
      "La velocidad de **subida** debe ser al menos **el doble del bitrate total** (video más audio). Con subida de 6 Mbps, conviene no transmitir a más de unos 3 Mbps. La latencia es el retraso entre lo que pasa y lo que ve el espectador. **Siempre cable de red en lugar de wifi.**",
    ),
    C(
      "Caso",
      "Transmites a 6 Mbps con una subida de 5 Mbps y se congela. ¿Qué haces?",
      "Bajar a 720p y unos 2,5 Mbps",
      ["Subir aún más el bitrate", "Pasar al wifi"],
      "El bitrate debe ser la mitad de la subida o menos.",
    ),
    R(
      "Para llevar",
      "Con la arquitectura clara, pasamos al rol que coordina todo: el realizador.\n\n**Antes de seguir:** mide la velocidad de subida de internet en el templo, a la hora del culto.",
    ),
  ),

  "Clase 2 · Realización y diseño de transmisiones": deck(
    R(
      "Servir al culto, no protagonizarlo",
      "El realizador decide qué ve el espectador en cada momento. **Su trabajo es servir al culto, no protagonizarlo.**",
    ),
    R(
      "Funciones del realizador",
      "Prepara el guion técnico, dirige a camarógrafos y operadores, cambia escenas y planos, vigila audio y gráficos y toma decisiones ante imprevistos.",
    ),
    C(
      "Clasifica",
      "¿Quién decide qué ve el espectador en cada momento de la transmisión?",
      "El realizador",
      ["El camarógrafo de la cámara 2", "El predicador"],
      "Dirige a camarógrafos y operadores y cambia escenas y planos.",
    ),
    R(
      "Guion técnico de un servicio",
      "Lista del orden del culto con, para cada momento, **la escena de OBS, los planos, los rótulos y las indicaciones de audio**.\n\nEjemplo: Previa (cuenta regresiva, logo y hora) → Bienvenida (cámara 1, rótulo con nombre) → Alabanza (cámara 1 + letras) → Lectura (cita bíblica) → Predicación (nombre del predicador) → Cierre (invitación y redes).",
    ),
    C(
      "Caso",
      "En la Alabanza, ¿qué escena y gráficos esperas en el guion?",
      "Cámara 1 con las letras de las canciones",
      ["Cuenta regresiva con el logo", "Solo el nombre del predicador"],
      "Plano general y medios, con letras.",
    ),
    R(
      "Cámaras, planos y transiciones",
      "Cada cámara tiene una función (cámara 1 fija al púlpito, cámara 2 general). **Corte directo** para la mayoría de cambios; **fundido suave** para momentos de oración. **No mostrar en primer plano a personas en momentos íntimos.**",
    ),
    C(
      "Caso",
      "Comienza la oración. ¿Qué hace el realizador?",
      "Pasa a un plano general con fundido suave y oculta los rótulos",
      ["Hace un primer plano de quien llora", "Corta de golpe a otra cámara"],
      "Se cuida la intimidad de las personas.",
    ),
    R(
      "Gráficos y coordinación",
      "Nombre del predicador, citas bíblicas, letras y una pantalla final, revisados en ortografía y con identidad visual.\n\nLenguaje corto y común («cámara 2, prepárate», «en aire cámara 2»). Comunicación discreta, **nunca a gritos en el templo.**\n\n**Antes de seguir:** consigue el orden del próximo culto de tu congregación.",
    ),
  ),

  "Clase 3 · OBS Studio: configuración y operación en vivo": deck(
    R(
      "OBS como un equipo de transmisión",
      "En FTP-206 creaste escenas básicas. Ahora configurarás OBS como lo usa **un equipo de transmisión**.",
    ),
    R(
      "Perfiles y colecciones",
      "Un **perfil** guarda la configuración de salida (por ejemplo, «Culto YouTube 720p»). Una **colección de escenas** guarda las escenas y fuentes (por ejemplo, «Culto dominical»). Se exportan para tener respaldo.",
    ),
    C(
      "Clasifica",
      "«Culto dominical», con escenas Previa, Bienvenida, Alabanza y Predicación, es una…",
      "colección de escenas",
      ["perfil", "fuente"],
      "El perfil guarda la configuración de salida.",
    ),
    R(
      "Video y codificador",
      "Resolución base (lienzo, normalmente 1920 × 1080) y de salida (la que se envía, por ejemplo 1280 × 720 si la red es limitada); 30 fps es lo usual.\n\nSi hay tarjeta gráfica compatible, el **codificador por hardware** (NVENC, Quick Sync, AMF) libera al procesador; si no, x264 con preset rápido. **CBR**, bitrate según la clase 1 e intervalo de fotogramas clave de **2 segundos**.",
    ),
    C(
      "Completa",
      "El intervalo de fotogramas clave que piden las plataformas es de…",
      "2 segundos",
      ["20 segundos", "0,1 segundos"],
      "Con control de tasa CBR.",
    ),
    R(
      "Emisión y audio",
      "En Ajustes, Emisión: plataforma y clave (**nunca a la vista**). Grabación simultánea como respaldo.\n\nAudio a 48 kHz; filtros: puerta de ruido si hace falta, compresor y limitador a -1 dB. El medidor debe moverse en la zona **amarilla** en los picos, **sin llegar al rojo**. Monitoreo con audífonos.",
    ),
    C(
      "Caso",
      "El medidor de audio llega al rojo con frecuencia. ¿Qué indica?",
      "Riesgo de saturación: hay que bajar el nivel",
      ["Que el audio está perfecto", "Que hay que subirlo más"],
      "Lo ideal es la zona amarilla en los picos.",
    ),
    R(
      "Rendimiento",
      "Vigilar en la barra inferior los **fotogramas perdidos** por red o por codificación y el uso de procesador. Cerrar programas innecesarios.\n\n**Antes de seguir:** revisa qué codificadores ofrece OBS en tu computador.",
    ),
  ),

  "Clase 4 · Audio y video en producciones en vivo": deck(
    R(
      "Templo y transmisión no suenan igual",
      "Lo que suena bien en el templo puede sonar mal en la transmisión: **en la transmisión solo llega lo que sale de la consola.**",
    ),
    R(
      "Rutas de audio",
      "Lo ideal es un **envío auxiliar dedicado** desde la consola hacia la interfaz del computador, con su propia mezcla. Si no es posible, la salida principal, cuidando el nivel. **Evitar captar el audio con el micrófono de la cámara.**",
    ),
    C(
      "Caso",
      "En la transmisión casi no se oye la música. ¿Cuál es la causa probable?",
      "El auxiliar está configurado solo con los micrófonos de voz",
      ["La cámara está desenfocada", "El internet es por cable"],
      "Se suben los instrumentos en ese auxiliar.",
    ),
    C(
      "Clasifica",
      "¿Qué se agrega a la mezcla para que se escuche a la congregación cantando?",
      "Un micrófono de ambiente",
      ["Un segundo predicador", "Más volumen en la cámara"],
      "Da presencia a la congregación en la transmisión.",
    ),
    R(
      "Mezcla presencial y digital",
      "En el templo, la batería o el bajo se oyen naturalmente y casi no se amplifican; **en la transmisión hay que darles presencia** en la mezcla auxiliar. La voz de la predicación siempre clara. Se agrega un **micrófono de ambiente** para que se escuche la congregación cantando.",
    ),
    R(
      "Sincronización",
      "Capturadoras y cámaras agregan retraso al video, así que **el audio suele llegar antes**. En OBS, en las propiedades avanzadas de audio, se aplica un **desfase de sincronización** (en milisegundos) hasta que los labios coincidan, probando con una palmada.",
    ),
    C(
      "Caso",
      "El audio llega antes que el video. ¿Qué haces?",
      "Aplicar un desfase de sincronización a la fuente de audio",
      ["Bajar el volumen", "Cambiar de plataforma"],
      "Se ajusta hasta que los labios coincidan.",
    ),
    R(
      "Cámaras y monitoreo",
      "Camarógrafos con instrucciones claras, planos preparados antes de entrar en vivo y **nunca un movimiento brusco con la cámara en aire**.\n\nUna persona escucha con audífonos la salida de OBS y otra revisa la transmisión real en un celular (con retraso).\n\n**Antes de seguir:** escucha con audífonos una grabación de la transmisión de tu congregación y anota qué se oye mal.",
    ),
  ),

  "Clase 5 · Planificación, pruebas y contingencias": deck(
    R(
      "Las fallas en vivo no se editan",
      "Las fallas en vivo no se pueden editar. **La preparación separa una transmisión confiable de una que depende de la suerte.**",
    ),
    R(
      "Lista de comprobación previa",
      "Al menos **45 minutos antes**: internet por cable y prueba de velocidad; computador reiniciado y con programas cerrados; OBS con la colección y el perfil correctos; cámaras encendidas y enfocadas; audio entrando con buen nivel; rótulos revisados; **grabación local activada**; evento creado en la plataforma; **prueba privada de 2 minutos** vista en un celular.",
    ),
    C(
      "Completa",
      "La lista de comprobación se revisa al menos…",
      "45 minutos antes",
      ["5 minutos después de empezar", "el lunes siguiente"],
      "Incluye la prueba privada de 2 minutos.",
    ),
    R(
      "Diagnóstico",
      "- La transmisión se congela → red insuficiente: bajar bitrate o resolución, verificar cable.\n- Fotogramas perdidos por codificación → computador sobrecargado: codificador por hardware, cerrar programas.\n- No hay audio → fuente silenciada o mal elegida: revisar mezclador de OBS e interfaz.\n- Audio desfasado → ajustar el desfase.\n- Cámara en negro → revisar conexión y reiniciar la fuente.",
    ),
    C(
      "Caso",
      "La transmisión se congela. ¿Qué haces primero?",
      "Bajar el bitrate o la resolución y verificar el cable de red",
      ["Subir el bitrate", "Apagar el audio"],
      "La causa probable es red insuficiente.",
    ),
    C(
      "Caso",
      "Los fotogramas se pierden por codificación. ¿Qué haces?",
      "Usar el codificador por hardware y cerrar programas",
      ["Subir la resolución", "Cambiar el logo"],
      "El computador está sobrecargado.",
    ),
    R(
      "Contingencia y evaluación",
      "Escena de «volvemos enseguida»; datos móviles como respaldo; **grabación local para publicar después** si la transmisión falla; un responsable de informar a los espectadores por las redes.\n\nDespués del culto: reunión breve (qué funcionó, qué falló, qué se cambia) y se registra en el registro de fallas.",
    ),
    C(
      "Caso",
      "A mitad de la predicación se cae el internet. ¿Qué hace el realizador?",
      "Pone la escena de espera; la grabación local sigue y se publica completa después",
      ["Apaga todo", "Culpa al operador de red"],
      "Por eso se graba localmente.",
    ),
    R(
      "Para llevar",
      "Con plan y contingencias, estás listo para la simulación final.\n\n**Antes de seguir:** ¿qué haría tu equipo hoy si se cae el internet en pleno culto?",
    ),
  ),

  "Clase 6 · Simulación de producción en vivo": deck(
    R(
      "Ensayo general",
      "La simulación permite **equivocarse sin afectar un culto real**. Es el ensayo general antes de servir en vivo.",
    ),
    R(
      "Diseño y ejecución",
      "Un «culto» de **15 minutos** con bienvenida, una canción (puede ser un video), lectura, una breve reflexión y cierre.\n\nSe sigue la lista de comprobación, se transmite en **modo privado u oculto**, se graba localmente y se operan las escenas según el guion técnico.",
    ),
    C(
      "Completa",
      "La simulación se transmite en…",
      "modo privado u oculto",
      ["público, para practicar con la audiencia", "directamente a la congregación"],
      "Así se puede equivocar sin afectar un culto real.",
    ),
    R(
      "Falla simulada",
      "La coordinación o un compañero indica una falla en algún momento (por ejemplo, desconectar el audio o el cable de red) y el estudiante **aplica el plan de contingencia**.",
    ),
    C(
      "Caso",
      "Durante la simulación se desconecta el audio. ¿Qué haces?",
      "Detectarlo con los audífonos, poner la escena de espera, reconectar y continuar",
      ["Seguir sin audio", "Detener la simulación sin aprender"],
      "Es la respuesta del ejemplo de la clase.",
    ),
    R(
      "Simulación escrita y evaluación",
      "Si el estudiante no puede transmitir, presenta una **simulación escrita**: guion técnico minuto a minuto, decisiones del realizador, falla y respuesta, con capturas de OBS en grabación local.\n\nSe evalúa: estabilidad (fotogramas perdidos), calidad de audio, sincronización, cambios de escena a tiempo, rótulos correctos y respuesta a la falla.",
    ),
    C(
      "Clasifica",
      "¿Qué NO se evalúa en la simulación técnica?",
      "La cantidad de espectadores",
      ["La estabilidad", "La calidad de audio"],
      "Se evalúa la ejecución técnica.",
    ),
    R(
      "Para llevar",
      "Ya puedes planear, configurar, realizar y evaluar una transmisión.\n\n**Antes de seguir:** coordina con tu coordinación el día y la hora de la simulación.",
    ),
  ),
};
