// FTP-201 · Fotografía.
import { C, O, R, deck, V } from "../card-helpers.mjs";

export const FTP_201 = {
  "Clase 1 · Fundamentos de fotografía": deck(
    R(
      "Escribir con luz",
      "Fotografía significa **«escribir con luz»**. Cada foto es una decisión: qué mostrar, qué dejar fuera y desde dónde mirar.\n\nEn una congregación, esas decisiones construyen la memoria y la imagen pública de la Iglesia.",
    ),
    R(
      "La foto como lenguaje",
      "Una foto comunica con qué aparece (el sujeto), cómo aparece (luz, color, ángulo) y qué se deja fuera. La misma reunión puede verse vacía o llena según el encuadre.\n\nEl fotógrafo cristiano usa ese poder **con verdad**: no manipula la imagen para engañar.",
    ),
    V(
      "La misma reunión, dos fotos",
      "foto-encuadre",
      "Encuadra para mostrar lo que pasó, no para aparentar.",
      "Un salón con veinte personas y cuarenta sillas. Si la foto encuadra el lado ocupado parece llena; si encuadra el lado libre parece vacía. Ninguna cuenta toda la verdad.",
    ),
    C(
      "Caso",
      "Una misma reunión puede verse vacía o llena. ¿De qué depende?",
      "Del encuadre",
      ["Solo del número de asistentes", "Del tamaño del celular"],
      "Qué se deja fuera también comunica.",
    ),
    R(
      "Cómo se forma la imagen",
      "La luz entra por el lente, pasa por una abertura (el **diafragma**) y, durante un tiempo definido (el **obturador**), llega al **sensor**, que la convierte en datos digitales.\n\nCuanto más grande es el sensor, mejor se comporta con poca luz.",
    ),
    V(
      "El camino de la luz",
      "foto-camino-luz",
      "Cuatro partes, un solo recorrido: del sol a la pantalla.",
      "Corte de una cámara. La luz entra por el lente, pasa por la abertura del diafragma, el obturador decide cuánto tiempo entra y el sensor la convierte en foto digital.",
    ),
    O(
      "Ordena el recorrido de la luz hasta formar la imagen.",
      ["Lente", "Diafragma", "Obturador", "Sensor"],
      "La luz entra por el lente, pasa por el diafragma y el obturador, y llega al sensor.",
    ),
    C(
      "Completa",
      "Las cámaras profesionales rinden mejor de noche que los celulares porque tienen…",
      "un sensor más grande",
      ["más botones", "un zoom digital mayor"],
      "Un sensor grande capta más luz.",
    ),
    R(
      "Tipos de cámaras",
      "- **Celular:** siempre a mano y comparte rápido; sensor pequeño y sufre con poca luz.\n- **Compacta:** mejor zoom que el celular; hoy poco usada.\n- **Lentes intercambiables (réflex o sin espejo):** mejor calidad y control total; más costosa y requiere aprendizaje.\n\nEn la mayoría de congregaciones se trabaja con celulares, y con buena técnica dan resultados muy dignos.",
    ),
    R(
      "Distancia focal",
      "Se mide en milímetros e indica cuánto abarca el lente:\n\n- **Gran angular** (menos de 35 mm): mucho espacio; útil para el templo completo.\n- **Normal** (alrededor de 50 mm): parecido al ojo.\n- **Teleobjetivo** (más de 70 mm): acerca lo lejano.\n\nEl zoom digital del celular solo recorta y pierde calidad.",
    ),
    V(
      "Desde el mismo lugar",
      "foto-focales",
      "Más milímetros, menos espacio y más cerca.",
      "El mismo templo fotografiado desde el mismo punto. Con gran angular se ve todo el lugar, con lente normal se ve parecido al ojo y con teleobjetivo se acerca el detalle.",
    ),
    C(
      "Caso",
      "Quieres fotografiar al predicador desde el fondo sin subir a la plataforma. ¿Qué usas?",
      "Teleobjetivo",
      ["Gran angular", "Lente normal de 50 mm"],
      "El teleobjetivo acerca lo lejano.",
    ),
    C(
      "Caso",
      "Quieres que en la foto aparezca el templo completo. ¿Qué lente conviene?",
      "Gran angular",
      ["Teleobjetivo", "Zoom digital al máximo"],
      "Muestra mucho espacio.",
    ),
    R(
      "Para llevar",
      "Toda foto es una decisión. En la clase 2 aprenderás a controlar la luz que entra en la cámara.\n\n**Antes de seguir:** revisa qué lentes tiene tu celular (gran angular, principal, zoom) y prueba cada uno.",
    ),
  ),

  "Clase 2 · Exposición y captura": deck(
    R(
      "Exposición correcta",
      "Una foto bien expuesta no está ni muy oscura (**subexpuesta**) ni con blancos sin detalle (**sobreexpuesta** o quemada). Tres controles deciden cuánta luz llega al sensor.",
    ),
    R(
      "El triángulo de exposición",
      "- **Apertura (número f):** más luz con número menor (f/1.8 abre más que f/8). Efecto: menos profundidad de campo.\n- **Velocidad de obturación:** más luz con velocidad más lenta (1/30 s más que 1/500 s). Efecto: movimiento borroso.\n- **ISO:** más luz con ISO más alto. Efecto: ruido o grano.\n\nLos tres se compensan: si subes uno, puedes bajar otro.",
    ),
    V(
      "Apertura: qué tan abierto está el lente",
      "foto-apertura",
      "Número f pequeño, abertura grande: entra más luz y el fondo se desenfoca.",
      "Tres aberturas del lente con su foto. f/1.8: abertura grande, mucha luz y fondo borroso. f/4: abertura media y fondo algo borroso. f/8: abertura pequeña, poca luz y todo nítido.",
    ),
    V(
      "Velocidad: cuánto tiempo entra la luz",
      "foto-velocidad",
      "Entre más lenta, más luz, pero también más riesgo de que la foto salga movida.",
      "La misma persona corriendo en tres fotos. A 1/30 de segundo sale borrosa. A 1/125, un poco movida. A 1/500, congelada y nítida.",
    ),
    V(
      "ISO: qué tan sensible es la cámara",
      "foto-iso",
      "El ISO aclara la foto cuando falta luz; el precio es el grano.",
      "El mismo retrato con poca luz en tres fotos. ISO 100: limpia. ISO 1600: algo de grano. ISO 12800: mucho grano.",
    ),
    C(
      "Clasifica",
      "¿Qué control deja entrar más luz con un número menor?",
      "La apertura (f/1.8 abre más que f/8)",
      ["La velocidad de obturación", "El ISO"],
      "Número f menor significa abertura mayor.",
    ),
    C(
      "Completa",
      "Subir mucho el ISO tiene como efecto secundario…",
      "ruido o grano",
      ["movimiento borroso", "fondo desenfocado"],
      "El ISO alto amplifica también el ruido.",
    ),
    R(
      "Enfoque y profundidad de campo",
      "Enfocar es decidir qué se ve nítido. En el celular se toca la pantalla sobre el sujeto.\n\n- **Poca profundidad** de campo: aísla a una persona del fondo (retrato).\n- **Mucha profundidad:** todo nítido (grupo, paisaje).",
    ),
    C(
      "Caso",
      "Quieres una foto de grupo con todos nítidos. ¿Qué profundidad de campo necesitas?",
      "Mucha profundidad",
      ["Poca profundidad", "Ninguna, el enfoque no importa"],
      "En grupos y paisajes todo debe verse nítido.",
    ),
    R(
      "Velocidad y movimiento",
      "Para congelar a alguien que se mueve (un bautismo, un niño corriendo) se necesitan velocidades rápidas, **desde 1/250 s**.\n\nCon poca luz la cámara baja la velocidad y aparece la foto movida: hay que **apoyar el celular o subir el ISO**.",
    ),
    C(
      "Caso",
      "En un culto nocturno la foto sale movida. ¿Qué puedes hacer?",
      "Apoyar el celular o subir el ISO aceptando algo de grano",
      ["Bajar el ISO al mínimo", "Usar el zoom digital"],
      "Ambas soluciones compensan la poca luz.",
    ),
    R(
      "Balance de blancos",
      "La luz tiene color, medido en grados Kelvin: bombillo cálido (unos 3200 K, amarillo), luz del día (unos 5500 K, neutra), sombra (unos 7000 K, azulada).\n\nEl balance de blancos corrige ese color para que **el blanco se vea blanco**.",
    ),
    V(
      "Cada luz tiene su color",
      "foto-color-luz",
      "La cámara quita el tono de la luz para que lo blanco se vea blanco.",
      "La misma hoja blanca con tres luces: con bombillo se ve amarilla, con luz del día neutra y en la sombra azulada. Después del balance de blancos, las tres se ven blancas.",
    ),
    C(
      "Clasifica",
      "La luz de un bombillo cálido se ve…",
      "amarilla",
      ["azulada", "neutra"],
      "Unos 3200 K.",
    ),
    R(
      "En el celular",
      "Toca para enfocar, desliza para subir o bajar la exposición y mantén presionado para **bloquear enfoque y exposición**. El modo profesional permite controlar ISO, velocidad y balance de blancos.\n\n**Antes de seguir:** abre tu cámara y busca dónde se ajusta la exposición.",
    ),
  ),

  "Clase 3 · Composición e iluminación": deck(
    R(
      "Misma escena, distinta foto",
      "Dos personas fotografían la misma escena con el mismo celular y una foto es mucho mejor. La diferencia casi siempre está en la **composición** y en cómo se aprovechó la **luz**.",
    ),
    R(
      "Regla de tercios",
      "Divide el cuadro en tres partes horizontales y tres verticales (activa la cuadrícula). Ubica al sujeto o los ojos sobre las líneas o sus cruces, **no siempre en el centro**.\n\nEl horizonte va en el tercio superior o inferior, no a la mitad.",
    ),
    V(
      "Con y sin regla de tercios",
      "foto-tercios",
      "Mueve un poco el celular antes de disparar: eso cambia la foto.",
      "Dos fotos de una persona con la cuadrícula. En la primera está al centro y el horizonte parte la foto. En la segunda el rostro queda en un cruce de líneas y el horizonte en el tercio inferior.",
    ),
    C(
      "Caso",
      "¿Dónde conviene ubicar el horizonte en un paisaje?",
      "En el tercio superior o inferior",
      ["Justo a la mitad", "Siempre en el borde"],
      "La regla de tercios evita partir la foto en dos.",
    ),
    R(
      "Líneas, simetría, equilibrio y encuadre",
      "- Las **líneas** (pasillo, bancas) guían la mirada al sujeto.\n- La **simetría** transmite orden y solemnidad.\n- El **equilibrio** reparte el peso visual.\n- El **encuadre** usa una puerta o ventana como marco.\n\nCuidado con lo que sobra: cables, basura, letreros o cabezas cortadas.",
    ),
    V(
      "Cuatro formas de ordenar la foto",
      "foto-composicion",
      "Busca una de estas cuatro en tu templo.",
      "Cuatro fotos: las bancas forman líneas que llevan al predicador; una fachada simétrica; una persona enmarcada por una puerta; y una persona a un lado equilibrada con un árbol al otro.",
    ),
    C(
      "Clasifica",
      "El púlpito centrado transmite orden y solemnidad. ¿Qué recurso es?",
      "Simetría",
      ["Regla de tercios", "Contraluz"],
      "La simetría da sensación de orden.",
    ),
    R(
      "Luz natural y artificial",
      "La luz de la mañana y la tarde es **suave y cálida**; la del mediodía es **dura** y produce sombras fuertes en los ojos.\n\nLa luz artificial del templo suele ser mixta (bombillos de varios colores), lo que dificulta el balance de blancos.",
    ),
    C(
      "Caso",
      "Foto de grupo al mediodía bajo el sol directo: ojos entrecerrados y sombras. ¿Qué haces?",
      "Moverte a la sombra de un árbol",
      ["Pedir que miren al sol", "Subir el ISO al máximo"],
      "La sombra suaviza la luz dura.",
    ),
    R(
      "Dirección, calidad e intensidad",
      "**Dirección:** frontal (plana), lateral (da volumen y textura), contraluz (silueta o halo; hay que subir la exposición del sujeto).\n\n**Calidad:** dura (sombras marcadas) o suave (fuente grande o difusa, como una ventana nublada).\n\n**Intensidad:** con poca luz, acércate a la fuente.",
    ),
    V(
      "De dónde viene la luz",
      "foto-direccion-luz",
      "Gira alrededor de la persona y mira cómo cambia su rostro.",
      "El mismo rostro con tres luces. Frontal: se ve todo, pero plano. Lateral: media cara en sombra, con volumen. Contraluz: silueta oscura con borde brillante.",
    ),
    V(
      "Luz dura y luz suave",
      "foto-dura-suave",
      "Si la luz es dura, busca una sombra o una ventana.",
      "La misma persona con dos luces. Con luz dura del mediodía la sombra es marcada. Con luz suave de nube o ventana la sombra es difusa y el rostro se ve parejo.",
    ),
    C(
      "Caso",
      "Un retrato junto a una ventana, con la persona de medio lado. ¿Qué luz produce?",
      "Suave y lateral",
      ["Dura y frontal", "Contraluz con silueta"],
      "Es muy favorecedora.",
    ),
    R(
      "Para llevar",
      "La composición ordena y la luz da vida. En la clase 4 aplicaremos todo a los géneros que más necesita la iglesia.\n\n**Antes de seguir:** activa la cuadrícula de tu cámara y úsala durante toda la semana.",
    ),
  ),

  "Clase 4 · Fotografía aplicada": deck(
    R(
      "Servir sin distraer",
      "Cubrir un culto o una convención exige técnica y también **discreción**: el fotógrafo sirve sin distraer a quienes adoran.",
    ),
    R(
      "Retrato",
      "Hablar con la persona, darle confianza, buscar luz suave, **enfocar los ojos** y no cortar en las articulaciones.\n\nRetratos institucionales (pastores, líderes): fondo limpio, ropa sobria, encuadre medio y expresión amable.",
    ),
    V(
      "Dónde cortar un retrato",
      "foto-corte-retrato",
      "Corta entre las articulaciones, nunca sobre ellas.",
      "Figura de una persona con líneas de corte. Se puede cortar en el pecho, la cintura y el medio muslo. No se corta en el cuello, los codos, las muñecas, las rodillas ni los tobillos.",
    ),
    C(
      "Completa",
      "En un retrato, ¿qué se enfoca?",
      "Los ojos",
      ["Las manos", "El fondo"],
      "Los ojos son el punto de enfoque.",
    ),
    R(
      "Fotografía de eventos",
      "Se planea con una **lista de tomas**: planos generales (el lugar lleno), planos medios (grupos, predicador, alabanza), primeros planos y detalles (manos orando, Biblias) y momentos clave (bautismos, reconocimientos).",
    ),
    V(
      "Cuatro planos para contar un culto",
      "foto-planos",
      "Con uno de cada uno ya tienes la historia completa.",
      "Cuatro fotos de un culto: plano general con el lugar lleno, plano medio de quien predica, primer plano de un rostro y detalle de una Biblia abierta.",
    ),
    R(
      "Normas de discreción",
      "- Sin flash durante la oración o la predicación.\n- Moverse por los costados.\n- Sonido del obturador apagado.\n- Nunca subir a la plataforma sin autorización.",
    ),
    V(
      "Por dónde moverse",
      "foto-discrecion",
      "Si nadie notó que estabas, hiciste bien tu trabajo.",
      "Plano del templo visto desde arriba. El fotógrafo se mueve por los costados, no por el pasillo central, y sube a la plataforma solo con autorización. Sin flash, sin sonido y con calma.",
    ),
    C(
      "Caso",
      "Estás en plena predicación y la luz es baja. ¿Qué haces?",
      "Subir el ISO o apoyarte, sin usar flash",
      ["Usar el flash apuntando al predicador", "Subir a la plataforma para acercarte"],
      "El flash distrae en la oración y la predicación.",
    ),
    C(
      "Clasifica",
      "Fotografiar manos orando y Biblias es una toma de…",
      "detalle",
      ["plano general", "retrato institucional"],
      "Los detalles completan la historia.",
    ),
    R(
      "Documental e institucional",
      "La **documental** cuenta una historia real tal como sucede, sin poses; exige respeto especial por las personas vulnerables (FDC-103).\n\nLa **institucional** (templo, fachada, materiales) requiere orden, luz pareja, líneas rectas y fondos limpios.",
    ),
    C(
      "Caso",
      "Antes de fotografiar un bautismo, ¿qué confirmas?",
      "Quiénes autorizan ser fotografiados",
      ["Qué filtro usar después", "Cuántas fotos publicar"],
      "El consentimiento va antes de la cámara.",
    ),
    R(
      "Para llevar",
      "Cada género tiene sus reglas. En la clase 5 aprenderás qué hacer con las fotos después de tomarlas.\n\n**Antes de seguir:** escribe la lista de tomas para el próximo culto especial de tu congregación.",
    ),
  ),

  "Clase 5 · Selección y gestión de imágenes": deck(
    R(
      "500 fotos",
      "Un evento puede producir 500 fotos. Publicarlas todas cansa al público; perderlas borra la memoria. El trabajo termina cuando **la foto correcta está publicada y el resto bien guardado**.",
    ),
    R(
      "Criterios de selección",
      "Primero se descartan las técnicamente malas (desenfocadas, movidas, ojos cerrados). Luego se eligen las que **cuentan la historia**, sin repetir, cuidando la dignidad de las personas.",
    ),
    V(
      "De 500 a las que se publican",
      "foto-seleccion",
      "Primero descarta por técnica, después elige por historia.",
      "Embudo de selección con cifras de ejemplo: 500 fotos tomadas, 200 bien hechas, 60 que cuentan algo y 15 que se publican. El resto se guarda ordenado.",
    ),
    O(
      "Ordena el proceso de selección.",
      [
        "Descartar las técnicamente malas",
        "Elegir las que cuentan la historia",
        "Evitar repetidas",
        "Publicar la selección",
      ],
      "Primero se descarta, luego se elige y se publica.",
    ),
    R(
      "Edición honesta",
      "Recortar y enderezar, ajustar exposición y contraste, corregir el balance de blancos y, con moderación, la saturación.\n\n**No se borra ni se agrega gente, no se cambia lo que pasó, no se deforma a nadie.**",
    ),
    V(
      "Mejorar no es cambiar",
      "foto-edicion",
      "Se corrige la foto; no se corrige lo que ocurrió.",
      "Una foto torcida y oscura y la misma derecha y con luz. Sí se puede recortar, aclarar y corregir el color. No se borra ni agrega gente, no se cambia lo que pasó ni se deforman rostros.",
    ),
    C(
      "Caso",
      "En una foto de grupo sobra una persona en el fondo. ¿Qué dice la clase?",
      "No se borra gente: la edición debe ser honesta",
      ["Se borra con una app y ya", "Se borra solo si nadie nota"],
      "Cambiar lo que pasó no es edición honesta.",
    ),
    R(
      "Formatos y resolución",
      "Se guarda el **original** con la máxima calidad. Para redes, JPG con buena calidad; para impresión, la mayor resolución posible (referencia: 300 píxeles por pulgada).",
    ),
    C(
      "Completa",
      "Para imprimir una foto, como referencia se usa…",
      "300 píxeles por pulgada",
      ["72 píxeles por hoja", "La resolución de WhatsApp"],
      "A mayor resolución, mejor impresión.",
    ),
    R(
      "Metadatos y consentimiento",
      "Los metadatos guardan fecha, cámara y a veces la **ubicación GPS**. Antes de publicar fotos de casas o de menores conviene desactivar la ubicación.\n\nSe archiva con la nomenclatura y la regla 3-2-1 de FDC-106, y se conserva la evidencia de autorización de testimonios y menores.",
    ),
    V(
      "Lo que no se ve en la foto",
      "foto-metadatos",
      "Antes de publicar una casa o a un menor, quita la ubicación.",
      "Foto de una casa y los datos que guarda por dentro: fecha y hora, modelo del celular y ubicación GPS, que señala la dirección de la casa y conviene desactivar.",
    ),
    C(
      "Caso",
      "Vas a publicar fotos de la casa de un hermano y de varios menores. ¿Qué haces?",
      "Desactivar la ubicación y confirmar las autorizaciones",
      ["Publicar con ubicación para que los encuentren", "Publicar y avisar después"],
      "La ubicación en los metadatos expone a las personas.",
    ),
    R(
      "Para llevar",
      "Ya sabes cómo funciona la cámara, cómo controlar la luz, componer, cubrir un evento y gestionar las fotos.\n\n**Antes de seguir:** revisa si tu cámara guarda la ubicación en las fotos.",
    ),
  ),
};
