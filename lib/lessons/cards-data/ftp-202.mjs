// FTP-202 · Diseño gráfico.
import { C, O, R, deck } from "../card-helpers.mjs";

export const FTP_202 = {
  "Clase 1 · Fundamentos del diseño": deck(
    R(
      "La pregunta de los tres segundos",
      "Antes de abrir una aplicación de diseño, el diseñador se pregunta: **¿qué debe entender la persona que mire esto en tres segundos?** Esa pregunta guía todo lo demás.",
    ),
    R(
      "Diseño como solución",
      "Un diseño funciona si cumple su propósito: que la gente sepa **qué, cuándo y dónde**, y que quiera asistir. Lo bonito ayuda, pero **lo claro manda**.\n\nAntes de diseñar se define: propósito, público, mensaje principal, datos obligatorios y formato.",
    ),
    C(
      "Completa",
      "Según la clase, en un diseño…",
      "lo claro manda",
      ["lo bonito manda siempre", "lo más colorido manda"],
      "Lo bonito ayuda, pero la claridad es lo primero.",
    ),
    R(
      "Elementos visuales",
      "- **Punto:** centro de atención.\n- **Línea:** dirige la mirada y separa.\n- **Forma:** geométricas u orgánicas.\n- **Espacio:** el vacío también comunica; da aire y elegancia.\n- **Textura:** sensación de superficie.",
    ),
    R(
      "Principios de composición",
      "Equilibrio (simétrico o asimétrico), contraste (diferencias que destacan), repetición (unidad), alineación (orden), proximidad (lo relacionado va junto) y espacio negativo (no llenar todo).",
    ),
    C(
      "Clasifica",
      "Poner juntos la fecha, la hora y el lugar aplica el principio de…",
      "proximidad",
      ["repetición", "textura"],
      "Lo relacionado va junto.",
    ),
    R(
      "Jerarquía visual",
      "Es el orden en que el ojo recorre la pieza; se logra con tamaño, peso de la letra, color, posición y espacio. Regla de tres niveles:\n\n1. Título grande.\n2. Dato clave (fecha y hora).\n3. Información complementaria pequeña (dirección, contacto, logo).",
    ),
    O(
      "Ordena la jerarquía de tres niveles, de lo primero que se ve a lo último.",
      ["Título grande", "Dato clave: fecha y hora", "Información complementaria pequeña"],
      "El título atrae, el dato clave informa y lo demás complementa.",
    ),
    C(
      "Caso",
      "Un afiche tiene seis tipos de letra, diez colores y la fecha escondida abajo. ¿Qué le falta?",
      "Jerarquía visual",
      ["Más colores", "Más versículos"],
      "Al dejar un título grande y la fecha destacada, se entiende de inmediato.",
    ),
    R(
      "Para llevar",
      "El diseño ordena para comunicar. En la clase 2 veremos el color y la tipografía.\n\n**Antes de seguir:** mira el último afiche de tu congregación con los ojos entrecerrados. ¿Qué se ve primero?",
    ),
  ),

  "Clase 2 · Color y tipografía": deck(
    R(
      "Atrae y se lee",
      "El color atrae y la tipografía se lee. Si fallan, la pieza no comunica **aunque tenga una foto hermosa**.",
    ),
    R(
      "Teoría del color",
      "- En pantalla: luz roja, verde y azul (**RGB**).\n- En impresión: tintas cian, magenta, amarillo y negro (**CMYK**).\n\nPor eso un color puede verse distinto impreso. Cada color tiene tono, saturación y luminosidad; en digital se identifican con códigos hexadecimales como #00338D.",
    ),
    C(
      "Clasifica",
      "Para una pieza que se va a imprimir, el modo de color es…",
      "CMYK",
      ["RGB", "Hexadecimal"],
      "La impresión usa tintas cian, magenta, amarillo y negro.",
    ),
    R(
      "Armonías y contraste",
      "- **Monocromática:** variaciones de un color.\n- **Análoga:** colores vecinos.\n- **Complementaria:** colores opuestos, para destacar.\n\n**Regla 60-30-10:** 60 % dominante, 30 % secundario, 10 % acento. El texto debe contrastar fuerte con el fondo; nunca texto sobre una foto sin una capa que lo separe.",
    ),
    C(
      "Completa",
      "En la regla 60-30-10, el 10 % corresponde al color…",
      "de acento",
      ["dominante", "secundario"],
      "El acento destaca lo más importante.",
    ),
    C(
      "Caso",
      "Texto amarillo claro sobre fondo blanco: ilegible. ¿Cuál es la solución?",
      "Azul oscuro sobre blanco, o blanco sobre azul oscuro",
      ["Poner el texto más pequeño", "Cambiarlo a amarillo más claro"],
      "El texto debe contrastar fuerte con el fondo.",
    ),
    R(
      "Uso contextual",
      "Azul: confianza y serenidad. Amarillo: alegría y energía. Rojo: urgencia e intensidad. Verde: vida. Colores sobrios: solemnidad.\n\n**El contexto manda:** una nota de duelo no usa colores festivos. Las piezas institucionales usan los colores del Manual de Identidad.",
    ),
    R(
      "Tipografía",
      "- **Con serifa:** clásicas, buenas para textos largos impresos.\n- **Sin serifa:** limpias, ideales para pantalla.\n- **Manuscritas y decorativas:** solo para títulos cortos.\n\nReglas: **máximo dos familias** por pieza, tamaño legible en el celular, evitar todo en mayúsculas en textos largos.",
    ),
    C(
      "Caso",
      "Vas a usar una tipografía manuscrita muy decorada. ¿Para qué es adecuada?",
      "Solo para títulos cortos",
      ["Para todo el texto del afiche", "Para el párrafo largo de información"],
      "Las decorativas se leen mal en textos largos.",
    ),
    R(
      "Para llevar",
      "Color y letra bien usados hacen que el mensaje se vea y se lea. En la clase 3 ordenaremos todo con retículas y sistemas.\n\n**Antes de seguir:** revisa el Manual de Identidad: ¿qué colores y tipografías define?",
    ),
  ),

  "Clase 3 · Composición y sistemas": deck(
    R(
      "Una familia visual",
      "Cuando un equipo publica piezas que no se parecen entre sí, el público no reconoce que vienen de la misma congregación. **Un sistema visual hace que todo se vea como una familia.**",
    ),
    R(
      "Retículas y alineación",
      "Una **retícula** es una cuadrícula invisible que divide el espacio en columnas y márgenes y ayuda a ubicar los elementos con orden.\n\nLa alineación crea líneas invisibles: alinea todo a un mismo borde o eje, y evita centrar unas cosas y alinear otras a la izquierda sin razón.",
    ),
    C(
      "Completa",
      "Una retícula es…",
      "una cuadrícula invisible de columnas y márgenes",
      ["un filtro de color", "un tipo de letra"],
      "Ordena la ubicación de los elementos.",
    ),
    R(
      "Proporción, equilibrio y márgenes",
      "Deja márgenes generosos (al menos un **5 % del ancho**) para que nada quede pegado al borde. Equilibra el peso visual: si hay una foto grande a un lado, compensa con texto o espacio al otro.",
    ),
    R(
      "Contraste y proximidad",
      "Lo diferente debe verse **muy** diferente: un título apenas más grande que el texto no destaca.\n\nLo relacionado va junto: fecha, hora y lugar en un bloque; contacto y logo en otro.",
    ),
    C(
      "Caso",
      "El título es apenas un poco más grande que el resto del texto. ¿Qué falla?",
      "El contraste",
      ["La retícula", "El balance de blancos"],
      "Lo diferente debe verse muy diferente.",
    ),
    R(
      "Consistencia y sistema visual",
      "Un sistema define: **paleta fija, dos tipografías, ubicación del logo, estilo de fotos y una plantilla base** por formato. Así cualquier miembro del equipo produce piezas coherentes. Las plantillas se guardan en la carpeta de identidad (FDC-106).",
    ),
    C(
      "Clasifica",
      "¿Qué NO forma parte del sistema visual de la clase?",
      "Un tipo de letra nuevo para cada pieza",
      ["Paleta fija", "Ubicación del logo", "Plantilla base"],
      "El sistema fija dos tipografías.",
    ),
    C(
      "Caso",
      "Serie para un mes de oración. ¿Qué cambia entre una publicación y otra?",
      "Solo la frase y la foto de cada día",
      ["El fondo y la tipografía", "La posición del logo"],
      "Lo demás se mantiene igual para dar unidad.",
    ),
    R(
      "Para llevar",
      "Un sistema ahorra tiempo y fortalece la identidad. En la clase 4 diseñaremos las piezas más comunes.\n\n**Antes de seguir:** mira las últimas nueve publicaciones de tu congregación juntas. ¿Parecen una familia?",
    ),
  ),

  "Clase 4 · Piezas gráficas": deck(
    R(
      "Cada pieza, su contexto",
      "El afiche se ve de lejos en una pared; la publicación se ve en un celular mientras la persona pasa el dedo. **El diseño cambia según dónde se verá.**",
    ),
    R(
      "Afiche e invitación",
      "- **Afiche y volante:** título legible a 3 metros, fecha muy visible, dirección completa, impresión en alta calidad.\n- **Invitación (WhatsApp o impresa):** tono cálido, datos completos y espacio para el nombre del invitado si aplica.",
    ),
    C(
      "Caso",
      "¿Qué debe cumplir el título de un afiche?",
      "Ser legible a 3 metros",
      ["Ser pequeño para dar elegancia", "Estar en tipografía manuscrita larga"],
      "El afiche se ve de lejos.",
    ),
    R(
      "Redes e informativas",
      "- **Publicación para redes:** un solo mensaje, poco texto en la imagen; el detalle va en el copy.\n- **Pieza informativa o educativa:** información en pasos o bloques, iconos simples y fuente citada.",
    ),
    C(
      "Caso",
      "Para una vigilia, ¿qué lleva la publicación para redes?",
      "Solo título, fecha y una imagen; el resto va en el copy",
      ["Todo el programa completo en la imagen", "Solo el versículo largo"],
      "Un solo mensaje y poco texto en la imagen.",
    ),
    R(
      "Errores comunes",
      "Demasiado texto, demasiados tipos de letra, fotos pixeladas, versículos largos que nadie lee, logo deformado y falta de datos clave.\n\nRevisa siempre la ortografía (FDC-105) y los seis principios (FDC-101).",
    ),
    C(
      "Clasifica",
      "¿Cuál es un error común de diseño?",
      "Deformar el logo",
      ["Dejar espacio en blanco", "Citar la fuente"],
      "El logo nunca se deforma.",
    ),
    C(
      "Clasifica",
      "¿Qué pieza necesita impresión en alta calidad?",
      "El afiche",
      ["La publicación de historias", "El mensaje de WhatsApp"],
      "Se ve de lejos y se imprime.",
    ),
    R(
      "Para llevar",
      "Cada pieza se diseña para su contexto. En la clase 5 aprenderás a exportarlas correctamente.\n\n**Antes de seguir:** elige una actividad próxima de tu congregación para las piezas de la actividad 4.",
    ),
  ),

  "Clase 5 · Herramientas y exportación": deck(
    R(
      "El último paso",
      "Un diseño excelente exportado mal se ve pixelado, cortado o con colores distintos. **La exportación es el último paso del diseño, no un detalle.**",
    ),
    R(
      "Entornos, capas e imágenes",
      "Hay herramientas con plantillas (como Canva) y programas profesionales, algunos gratuitos (Inkscape para vectores, GIMP para fotos). La Escuela recomienda empezar con una gratuita accesible desde el celular.\n\nUn diseño se construye en **capas** (fondo, imágenes, formas, textos); conviene ordenarlas y nombrarlas. Las imágenes deben tener buena resolución y derechos de uso (GLP-403).",
    ),
    R(
      "Formatos de exportación",
      "- **PNG:** piezas con texto y gráficos nítidos.\n- **JPG:** piezas con fotos (pesa menos).\n- **PDF:** impresión.",
    ),
    C(
      "Clasifica",
      "Para un afiche que va a imprenta, el formato es…",
      "PDF",
      ["JPG de WhatsApp", "PNG a 72 ppp"],
      "El PDF es el formato para impresión.",
    ),
    C(
      "Clasifica",
      "Una pieza con muchas fotos para redes conviene exportarla en…",
      "JPG",
      ["PDF", "ZIP"],
      "El JPG pesa menos con fotos.",
    ),
    R(
      "Medidas de referencia",
      "- Publicación cuadrada: **1080 × 1080** px.\n- Vertical para feed: **1080 × 1350** px.\n- Historia o estado (9:16): **1080 × 1920** px.\n- Miniatura de YouTube (16:9): **1280 × 720** px.\n- Afiche carta para imprimir: 21,6 × 27,9 cm a **300 ppp** (unos 2550 × 3300 px).\n\nLas plataformas cambian sus medidas; se verifican en sus centros de ayuda.",
    ),
    C(
      "Completa",
      "Una historia en formato 9:16 mide…",
      "1080 × 1920 píxeles",
      ["1080 × 1080 píxeles", "1280 × 720 píxeles"],
      "Es la medida vertical de historias.",
    ),
    C(
      "Caso",
      "Un afiche diseñado a 1080 × 1080 px se imprime en tamaño carta y sale borroso. ¿Por qué?",
      "Las piezas para imprimir se diseñan desde el inicio en la medida de impresión",
      ["Porque el color era RGB", "Porque tenía muchas capas"],
      "La resolución no alcanza para imprimir.",
    ),
    O(
      "Ordena la revisión antes de publicar.",
      [
        "Ver la pieza en el celular",
        "Revisar la ortografía",
        "Comprobar que nada quede tapado",
        "Pedir la aprobación",
      ],
      "Se revisa y se pide la aprobación antes de publicar.",
    ),
    R(
      "Para llevar",
      "Ya sabes diseñar con propósito, usar color y tipografía, crear sistemas, producir las piezas más comunes y exportarlas bien.\n\n**Antes de seguir:** revisa en tu herramienta dónde se eligen el formato y el tamaño al descargar.",
    ),
  ),
};
