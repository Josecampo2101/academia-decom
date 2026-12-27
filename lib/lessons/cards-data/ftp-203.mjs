// FTP-203 · Audio y producción sonora.
import { C, O, R, deck, V } from "../card-helpers.mjs";

export const FTP_203 = {
  "Clase 1 · La naturaleza del sonido": deck(
    R(
      "Física que llega al alma",
      "Para corregir un sonido hay que entender qué es. Muchos problemas del culto (el acople, el retumbe del templo, la voz opaca) se explican con la **física básica**.",
    ),
    R(
      "Cómo se propaga",
      "El sonido es una vibración que viaja por un medio (aire, agua, sólidos) como ondas de presión. En el aire viaja a unos **343 m/s**.\n\nAl chocar con superficies se **refleja** (eco y reverberación), se **absorbe** (cortinas, personas) o se **transmite**. Un templo vacío suena más «retumbado» que lleno porque las personas absorben sonido.",
    ),
    V(
      "Qué le pasa al sonido al chocar",
      "sonido-propagacion",
      "Una cortina o una alfombra ayudan más que subir el volumen.",
      "Tres casos. En una pared o vidrio el sonido se refleja y retumba. En una cortina o con gente se absorbe y suena más claro. Por una pared delgada se transmite y lo oye el vecino.",
    ),
    C(
      "Caso",
      "El templo vacío retumba más que lleno. ¿Por qué?",
      "Las personas absorben sonido",
      ["Las personas reflejan más el sonido", "El aire viaja más lento"],
      "Absorber reduce la reverberación.",
    ),
    R(
      "Frecuencia, amplitud y fase",
      "- **Frecuencia** (Hz): tono, grave o agudo.\n- **Amplitud** (dB): volumen.\n- **Longitud de onda** (m): influye en cómo el sonido llena un espacio.\n- **Fase:** dos señales en contrafase se cancelan.\n\nEl oído percibe de 20 Hz a 20 000 Hz. La voz tiene su energía entre unos 100 y 4000 Hz; la claridad de las consonantes está entre 2000 y 5000 Hz.",
    ),
    V(
      "Cómo se dibuja un sonido",
      "sonido-frecuencia",
      "Más apretada, más aguda; más alta, más fuerte.",
      "Ondas comparadas: grave con ondas anchas y agudo con ondas apretadas; suave con ondas bajas y fuerte con ondas altas. Dos ondas en contrafase se cancelan y queda silencio.",
    ),
    C(
      "Clasifica",
      "La frecuencia se percibe como…",
      "tono: grave o agudo",
      ["volumen", "timbre"],
      "El volumen depende de la amplitud.",
    ),
    C(
      "Completa",
      "El timbre, que distingue una guitarra de un piano tocando la misma nota, se debe a…",
      "la mezcla de frecuencias (armónicos) de cada fuente",
      ["la amplitud de la onda", "la velocidad del sonido"],
      "Tono = frecuencia; intensidad = amplitud; timbre = armónicos.",
    ),
    R(
      "Decibelios y salud",
      "El decibelio es una escala logarítmica: unos **10 dB más** se perciben aproximadamente como el **doble de volumen**. Conversación: unos 60 dB; un culto con banda puede superar los 95 dB.\n\nLa exposición prolongada a niveles altos daña el oído: el equipo de sonido cuida la salud auditiva de la congregación y la propia.",
    ),
    V(
      "Qué tan fuerte es",
      "sonido-decibelios",
      "Si tienes que gritar para hablar con quien está al lado, está muy fuerte.",
      "Barras con valores aproximados: biblioteca 30 dB, conversación 60, calle con tráfico 80, culto con banda 95 y concierto muy fuerte 110. Cada 10 dB más se sienten como el doble.",
    ),
    C(
      "Completa",
      "Un aumento de unos 10 dB se percibe aproximadamente como…",
      "el doble de volumen",
      ["la mitad del volumen", "el mismo volumen"],
      "La escala es logarítmica.",
    ),
    C(
      "Caso",
      "Dos micrófonos captan la misma voz a distancias distintas y suena hueca. ¿Qué pasó?",
      "Las señales quedaron en contrafase; se usa uno solo o se ajusta la distancia",
      ["Hay demasiada ganancia", "El micrófono es dinámico"],
      "La contrafase cancela parte de la señal.",
    ),
    R(
      "Para llevar",
      "El sonido es física que llega al alma. En la clase 2 veremos cómo se convierte en datos.\n\n**Antes de seguir:** con una aplicación de sonómetro, mide el nivel en tu casa, en la calle y, con permiso, durante la alabanza.",
    ),
  ),

  "Clase 2 · Sonido analógico y digital": deck(
    R(
      "De la voz a los números",
      "Una voz que entra al micrófono termina convertida en números dentro de un computador. Entender ese camino evita grabaciones **saturadas o de baja calidad**.",
    ),
    R(
      "Analógico y conversión",
      "La señal **analógica** es una señal eléctrica continua que imita la onda sonora; es sensible al ruido y a la interferencia.\n\nEl conversor **ADC** mide la señal muchas veces por segundo y la guarda como números; el **DAC** hace el camino inverso para escucharla por parlantes o audífonos.",
    ),
    V(
      "De la voz a los números",
      "sonido-conversion",
      "El computador nunca oye tu voz: lee miles de medidas de ella.",
      "La voz entra como una onda continua. El conversor ADC la mide y la guarda como escalones de números. El DAC hace el camino de regreso hacia el parlante.",
    ),
    C(
      "Clasifica",
      "¿Qué conversor permite escuchar el audio digital por parlantes?",
      "DAC (digital a analógico)",
      ["ADC (analógico a digital)", "XLR"],
      "El DAC hace el camino inverso del ADC.",
    ),
    R(
      "Muestreo y bits",
      "**Frecuencia de muestreo:** cuántas mediciones por segundo: 44,1 kHz (música) o 48 kHz (video). Hay que muestrear al menos al doble de la frecuencia a capturar (Nyquist).\n\n**Profundidad de bits:** precisión de cada medición: 16 bits (calidad CD) o **24 bits** (recomendado para grabar, da más margen).",
    ),
    V(
      "Pocas o muchas mediciones",
      "sonido-muestreo",
      "Para video usa 48 kHz; así no tendrás que convertir después.",
      "La misma onda medida con pocos puntos pierde su forma; con muchos puntos la conserva. Para música se usan 44,1 kHz y para video 48 kHz.",
    ),
    C(
      "Completa",
      "El estándar de muestreo para video es…",
      "48 kHz",
      ["44,1 Hz", "16 kHz"],
      "La música usa 44,1 kHz; el video, 48 kHz.",
    ),
    R(
      "Saturación y margen",
      "En digital el máximo es **0 dBFS**: si la señal lo supera se recorta (clipping) y suena distorsionada **sin arreglo posible**.\n\nPor eso se graba dejando margen: picos alrededor de **-6 dBFS**. Si se graba demasiado bajo, al subirlo aparece ruido.",
    ),
    V(
      "Tres grabaciones de la misma voz",
      "sonido-saturacion",
      "Lo bajo se puede mejorar un poco; lo saturado no se arregla.",
      "Tres formas de onda frente al límite de 0 dBFS. Muy bajo: al subirlo sube el ruido. Con margen, picos cerca de menos 6: correcto. Saturado: la onda se recorta y no tiene arreglo.",
    ),
    C(
      "Caso",
      "La grabación suena distorsionada por recorte. ¿Se puede arreglar luego?",
      "No: se evita grabando con margen, picos cerca de -6 dBFS",
      ["Sí, bajando el volumen después", "Sí, con un MP3 de más kbps"],
      "El clipping no tiene arreglo.",
    ),
    R(
      "Formatos",
      "- **Sin pérdida** (WAV, AIFF, FLAC): conservan toda la información; para grabar y editar.\n- **Con pérdida** (MP3, AAC): reducen el tamaño; para publicar.\n\nMP3 a 128 kbps es aceptable para voz; 192 a 320 kbps, para música.",
    ),
    C(
      "Caso",
      "Grabas una prédica para editarla y luego publicarla. ¿Qué formatos usas?",
      "WAV para grabar y editar; MP3 para publicar",
      ["MP3 para grabar; WAV para publicar", "MP3 en ambos casos"],
      "Sin pérdida para trabajar, con pérdida para publicar.",
    ),
    R(
      "Para llevar",
      "Grabar bien es dejar margen y elegir bien el formato. En la clase 3 veremos el micrófono.\n\n**Antes de seguir:** revisa en qué formato y calidad graba la grabadora de tu celular.",
    ),
  ),

  "Clase 3 · Micrófonos y captación": deck(
    R(
      "El 80 % está en el micrófono",
      "El mejor procesamiento no arregla un sonido mal captado. **El 80 % de un buen sonido está en elegir y ubicar bien el micrófono.**",
    ),
    R(
      "Tipos de micrófonos",
      "- **Dinámico:** resistente, no necesita energía, tolera volumen alto. Predicador, cantantes en vivo.\n- **Condensador:** más sensible y detallado. Grabación de voz, coros.\n- **Lavalier (solapa):** manos libres, discreto. Predicador que se mueve, entrevistas.\n- **Diadema:** distancia constante a la boca.",
    ),
    V(
      "Cuatro micrófonos, cuatro trabajos",
      "sonido-tipos-mic",
      "No hay uno mejor: hay uno para cada momento.",
      "Dinámico de mano para predicador y cantantes. Condensador para grabar voz y coros. De solapa para quien se mueve. Diadema, siempre a la misma distancia de la boca.",
    ),
    C(
      "Caso",
      "Un predicador camina mucho y se aleja del micrófono de mano: volumen irregular. ¿Qué conviene?",
      "Un micrófono de diadema",
      ["Un micrófono de condensador de estudio", "Subir el ISO"],
      "La diadema mantiene la distancia constante.",
    ),
    R(
      "Patrones polares",
      "- **Cardioide:** capta de frente y rechaza atrás; el más usado en vivo.\n- **Supercardioide:** más cerrado, con algo de captación trasera.\n- **Omnidireccional:** capta en todas las direcciones.\n- **Bidireccional (figura 8):** capta de frente y atrás.",
    ),
    V(
      "Hacia dónde escucha cada uno",
      "sonido-patrones",
      "La zona pintada es lo que el micrófono oye.",
      "Cuatro diagramas vistos desde arriba. Cardioide capta de frente. Supercardioide es más cerrado, con algo de atrás. Omnidireccional capta por todos lados. Bidireccional, adelante y atrás.",
    ),
    C(
      "Clasifica",
      "¿Qué patrón es el más usado en vivo?",
      "Cardioide",
      ["Omnidireccional", "Bidireccional"],
      "Capta de frente y rechaza el sonido de atrás.",
    ),
    R(
      "Técnica de microfonía",
      "Voz hablada: entre **5 y 15 cm**, ligeramente de lado para evitar las explosivas (p, b). Al acercarse aumentan los graves (efecto de proximidad).\n\n**Nunca apuntar el micrófono a un parlante:** produce acople (el chillido).",
    ),
    V(
      "A qué distancia hablar",
      "sonido-distancia",
      "Abre la mano: del pulgar al meñique ya es demasiado lejos.",
      "Tres distancias. Pegado a la boca retumba y se oyen golpes. Entre 5 y 15 centímetros, un poco de lado, la voz es clara. Lejos, la voz es débil y entra el ruido del lugar.",
    ),
    V(
      "De dónde sale el chillido",
      "sonido-acople",
      "Si chilla: aleja el micrófono del parlante o baja ese canal.",
      "Si el micrófono apunta al parlante, el sonido entra y vuelve a salir cada vez más fuerte hasta chillar. Con el micrófono detrás del parlante, el sonido no regresa.",
    ),
    C(
      "Caso",
      "Escuchas un chillido al subir el volumen. ¿Qué causa probable?",
      "El micrófono apunta a un parlante: acople",
      ["La alimentación phantom está apagada", "La frecuencia de muestreo es baja"],
      "Nunca se apunta el micrófono a un parlante.",
    ),
    R(
      "Alimentación phantom",
      "Los condensadores necesitan energía, normalmente **+48 V** que envía la consola o interfaz por el cable XLR.\n\nPrecauciones: activarla con el canal en silencio, no conectar ni desconectar con phantom encendido y no aplicarla a equipos que no la soportan, como algunos micrófonos de cinta.",
    ),
    C(
      "Completa",
      "La alimentación phantom normalmente es de…",
      "+48 V",
      ["+5 V", "+110 V"],
      "La envía la consola o interfaz por el cable XLR.",
    ),
    R(
      "Para llevar",
      "Elegir y ubicar bien el micrófono es la base. En la clase 4 seguiremos la señal por cables y consolas.\n\n**Antes de seguir:** haz un inventario de los micrófonos de tu congregación: tipo, patrón y uso actual.",
    ),
  ),

  "Clase 4 · Equipos, conexiones de audio y flujo de señal": deck(
    R(
      "Cuando «no suena»",
      "Cuando un micrófono «no suena», el problema puede estar en cualquier punto del camino. **Quien conoce el flujo de señal encuentra la falla en minutos.**",
    ),
    R(
      "La consola",
      "Reúne varias fuentes en canales. Cada canal tiene: **ganancia (gain o trim), ecualizador, envíos auxiliares, paneo y fader**.\n\nLas salidas principales van a los parlantes; los auxiliares, a monitores o a la transmisión.",
    ),
    V(
      "Un canal de arriba abajo",
      "sonido-canal",
      "Aprende un solo canal: los demás son iguales. El orden varía según la consola.",
      "Un canal de consola con sus partes señaladas de arriba abajo: ganancia, ecualizador, auxiliares, paneo y fader.",
    ),
    C(
      "Clasifica",
      "¿Qué parte del canal envía señal al monitor del predicador?",
      "El envío auxiliar",
      ["El fader", "El paneo"],
      "Los auxiliares van a monitores o a la transmisión.",
    ),
    R(
      "Estructura de ganancia",
      "La ganancia se ajusta **primero**, en el preamplificador, para que la señal llegue fuerte pero sin saturar; después se usa el fader para el volumen de la mezcla.\n\nBaja la ganancia: ruido. Demasiado alta: distorsión.",
    ),
    V(
      "Mira las luces del canal",
      "sonido-ganancia",
      "Pide que hablen o canten fuerte mientras ajustas la ganancia.",
      "Tres medidores de luces. Muy baja: pocas luces y se oye el soplido. Correcta: casi arriba, sin rojo. Muy alta: llega al rojo y la voz se rompe.",
    ),
    O(
      "Ordena el ajuste de un canal.",
      ["Ajustar la ganancia", "Aplicar la ecualización", "Subir el fader a la mezcla"],
      "Primero la ganancia, luego el procesamiento y al final el fader.",
    ),
    R(
      "Conectores",
      "- **XLR:** tres pines con seguro; balanceado. Micrófonos.\n- **TRS (6,3 mm, dos anillos):** balanceado en mono. Salidas de línea, audífonos.\n- **TS (6,3 mm, un anillo):** no balanceado. Guitarras, teclados.\n- **RCA:** doméstico, no balanceado.\n\nLa señal **balanceada** cancela el ruido y recorre distancias largas; la **no balanceada** debe ir en cables cortos.",
    ),
    V(
      "Reconócelos por la punta",
      "sonido-conectores",
      "Cuenta los anillos negros: dos es TRS, uno es TS.",
      "XLR de tres pines, balanceado, para micrófonos. TRS con dos anillos negros, balanceado. TS con un anillo, no balanceado, para guitarra. RCA rojo y blanco, no balanceado, de casa.",
    ),
    C(
      "Caso",
      "Necesitas un cable largo para un micrófono hasta la consola. ¿Cuál conviene?",
      "XLR balanceado",
      ["RCA no balanceado", "TS no balanceado"],
      "La señal balanceada tolera distancias largas.",
    ),
    R(
      "Ruteo y monitoreo",
      "Micrófono → cable XLR → canal de la consola → salida principal → amplificador o parlante → público. En paralelo: auxiliar → monitor del predicador; y salida de grabación → interfaz → computador de transmisión.\n\nMonitorear con audífonos permite saber qué escucha la transmisión, que casi nunca es igual a lo que se oye en el templo.",
    ),
    C(
      "Caso",
      "El templo oye bien pero la transmisión no tiene sonido. ¿Dónde está la falla?",
      "En la rama hacia el computador: auxiliar, cable, interfaz o programa",
      ["En el micrófono del predicador", "En los parlantes del templo"],
      "El templo funciona, así que la fuente está bien.",
    ),
    R(
      "Para llevar",
      "Conocer el camino de la señal es conocer el sistema. En la clase 5 aprenderemos a moldearla.\n\n**Antes de seguir:** con permiso, observa la consola de tu congregación e identifica sus partes.",
    ),
  ),

  "Clase 5 · Procesamiento y mezcla": deck(
    R(
      "Sazonar con mesura",
      "Procesar es como sazonar: **un poco mejora el plato, demasiado lo arruina**. Cada proceso tiene un propósito claro.",
    ),
    R(
      "Ecualización",
      "Sube o baja rangos de frecuencias. En la voz:\n\n- Filtro pasa altos hacia **80–100 Hz** para quitar golpes y ruido grave.\n- Recorte suave entre **200 y 400 Hz** si suena «encajonada».\n- Realce suave entre **2 y 5 kHz** para claridad.\n\nMejor recortar lo que sobra que subir mucho lo que falta.",
    ),
    V(
      "Un ecualizador para la voz",
      "sonido-eq",
      "Mueve poco y compara: enciéndelo y apágalo para oír la diferencia.",
      "Curva de ecualización de una voz. Se quita lo muy grave, se baja un poco entre 200 y 400 Hz si suena encajonada y se sube un poco entre 2 y 5 kHz para que se entienda.",
    ),
    C(
      "Caso",
      "La voz suena «encajonada». ¿Qué ajuste sugiere la clase?",
      "Un recorte suave entre 200 y 400 Hz",
      ["Un realce fuerte en 100 Hz", "Subir la reverberación"],
      "Recortar lo que sobra.",
    ),
    R(
      "Compresión y limitación",
      "El **compresor** reduce la diferencia entre lo suave y lo fuerte. Parámetros: umbral, relación (por ejemplo 3:1), ataque y relajación.\n\nEl **limitador** es un compresor extremo que impide pasar un nivel máximo; protege contra picos.",
    ),
    V(
      "Qué hace un compresor",
      "sonido-compresor",
      "Úsalo con quien pasa de susurrar a gritar.",
      "Barras de volumen antes y después. Antes hay susurros y gritos. El compresor baja solo lo que pasa del umbral y luego se sube todo, así se oye parejo.",
    ),
    C(
      "Caso",
      "La voz del predicador sube y baja mucho en la transmisión. ¿Qué usas?",
      "Un compresor suave (3:1) y un limitador al final",
      ["Una puerta de ruido fuerte", "Más reverberación"],
      "Mantienen el volumen estable.",
    ),
    R(
      "Puerta de ruido y reverberación",
      "La **puerta de ruido** silencia lo que está por debajo de un umbral, con cuidado de no cortar el inicio de las palabras.\n\nLa **reverberación** simula un espacio. En un templo con mucha reverberación natural casi no se agrega; el exceso hace la voz lejana e ininteligible.",
    ),
    C(
      "Completa",
      "El exceso de reverberación hace que la voz suene…",
      "lejana e ininteligible",
      ["más clara", "más fuerte"],
      "Con mesura.",
    ),
    V(
      "Qué va adelante",
      "sonido-mezcla",
      "Cierra los ojos: ¿se entiende cada palabra?",
      "Dos grupos de faders. En la predicación la voz está arriba, el teclado bajo y el resto casi cerrado. En la alabanza la voz está arriba y coros y banda la acompañan.",
    ),
    R(
      "Balance y control de picos",
      "Primero lo más importante: en la predicación, la voz; en la alabanza, la voz principal sobre los instrumentos. Los picos no deben saturar (por debajo de 0 dBFS con margen) y se revisa la mezcla en distintos parlantes y audífonos.\n\n**Antes de seguir:** escucha la grabación de un culto e identifica un problema de mezcla.",
    ),
  ),

  "Clase 6 · Introducción a la producción sonora y radial": deck(
    R(
      "Un devocional con un celular",
      "Con un celular y un programa gratuito se puede producir un devocional, una invitación o un programa completo. La locución y el guion se profundizan en POI-302; aquí aprendes **el flujo de producción**.",
    ),
    R(
      "Lenguaje radiofónico",
      "Cuatro elementos:\n\n- **Voz:** transmite contenido y emoción.\n- **Música:** crea ambiente e identidad.\n- **Efectos:** dan realismo o marcan transiciones.\n- **Silencio:** da pausa y énfasis.",
    ),
    V(
      "Los cuatro elementos, en pantalla",
      "sonido-radio",
      "Escucha una cápsula y trata de separar cada pista.",
      "Pistas de una cápsula: la música abre y cierra, los efectos ubican, la voz cuenta y en el centro hay un silencio marcado que deja pensar.",
    ),
    C(
      "Clasifica",
      "El elemento que da pausa y énfasis es…",
      "el silencio",
      ["la música", "los efectos"],
      "El silencio también comunica.",
    ),
    R(
      "Formatos y DAW",
      "Noticiero, entrevista, magacín, cápsula breve, devocional, programa musical y radioteatro. Para empezar, las **cápsulas de 1 a 3 minutos** son ideales.\n\nUn **DAW** es el programa de grabación y edición; Audacity es gratuito y suficiente para empezar (pistas, cortes, fundidos, niveles, exportación).",
    ),
    C(
      "Completa",
      "Para empezar a producir, los formatos ideales son…",
      "cápsulas de 1 a 3 minutos",
      ["radioteatros de una hora", "magacines de tres segmentos"],
      "Son breves y abordables.",
    ),
    R(
      "Sesiones, exportación y derechos",
      "Una pista por fuente (voz, música, efectos), nombres claros, una carpeta por proyecto con los originales. Se conserva un **máster en WAV** y se publica en **MP3**.\n\nLa música debe ser propia, con licencia o de bibliotecas libres con condiciones claras. Se archivan guion, sesión, máster y constancia de derechos.",
    ),
    V(
      "Un proyecto bien guardado",
      "sonido-proyecto",
      "Guarda también la prueba de que puedes usar esa música.",
      "Carpeta de una cápsula con guion, originales, sesión y permisos de la música. De ahí sale el máster en WAV, que se guarda, y el MP3, que se publica.",
    ),
    C(
      "Caso",
      "Quieres poner música de fondo a tu cápsula. ¿Qué puedes usar?",
      "Música propia, con licencia o de bibliotecas libres con condiciones claras",
      ["Cualquier canción popular", "La que aparezca primero en un buscador"],
      "Se archiva también la constancia de derechos.",
    ),
    O(
      "Ordena una cápsula devocional de 2 minutos.",
      [
        "Cortina musical",
        "Saludo",
        "Lectura del versículo",
        "Reflexión",
        "Oración breve",
        "Despedida y cortina de cierre",
      ],
      "Así está estructurado el ejemplo de la clase.",
    ),
    R(
      "Para llevar",
      "Ya sabes cómo funciona el sonido de la fuente al archivo.\n\n**Antes de seguir:** escucha una cápsula o programa cristiano e identifica los cuatro elementos del lenguaje radiofónico.",
    ),
  ),
};
