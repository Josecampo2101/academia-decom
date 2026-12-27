// POI-304 · Diseño avanzado y sistemas visuales.
import { C, O, R, deck, V } from "../card-helpers.mjs";

export const POI_304 = {
  "Clase 1 · Identidad visual y sistemas gráficos": deck(
    R(
      "Del manual al sistema",
      "El Manual de Identidad define lo básico (logo, colores, tipografías). Un **sistema visual** agrega las reglas para aplicarlo en cada situación, de modo que todo el equipo diseñe con coherencia.",
    ),
    R(
      "Elementos de un sistema visual",
      "Logo y sus versiones (horizontal, vertical, monocromático), paleta principal y secundaria, tipografías y su jerarquía, **retículas por formato**, estilo fotográfico, iconografía, elementos de apoyo y **ejemplos de uso correcto e incorrecto**.",
    ),
    V(
      "La caja de herramientas",
      "sistema-partes",
      "Marca cuáles ya tiene tu equipo por escrito.",
      "Seis partes de un sistema visual dibujadas con un logo inventado: versiones del logo, paleta, letras y tamaños, retícula por formato, estilo de foto e íconos.",
    ),
    C(
      "Clasifica",
      "Las versiones horizontal, vertical y monocromática pertenecen al…",
      "logo",
      ["estilo fotográfico", "la retícula"],
      "Son sus variantes de uso.",
    ),
    R(
      "Coherencia y adaptación a medios",
      "Mismas reglas en todas las piezas: posición del logo, márgenes, tamaño de títulos. **La repetición genera reconocimiento.**\n\nEn pantalla: RGB y textos más grandes. En impreso: CMYK y alta resolución. En video: **zonas seguras** para que los rótulos no queden cortados.",
    ),
    V(
      "El borde que se come las letras",
      "sistema-zona",
      "Deja siempre aire alrededor del texto.",
      "Dos pantallas con una línea punteada. En la primera el rótulo con el nombre está fuera de la zona segura y sale cortado. En la segunda está adentro y se ve completo.",
    ),
    C(
      "Caso",
      "Un rótulo se corta en los bordes del video. ¿Qué faltó considerar?",
      "Las zonas seguras",
      ["El modo CMYK", "La alta resolución"],
      "Los rótulos deben quedar dentro de ellas.",
    ),
    R(
      "Guías locales",
      "Una guía de estilo local **nunca contradice el Manual institucional**: lo concreta para la congregación o el departamento. Si surge una necesidad no prevista, se consulta al DECOM.",
    ),
    V(
      "Dos congregaciones, una misma familia",
      "sistema-local",
      "Si dudas de qué lado va algo, pregunta antes.",
      "Dos afiches de noche familiar con el mismo logo, colores, letra y orden. Cambian la foto, el nombre de la congregación, la fecha y la hora.",
    ),
    C(
      "Caso",
      "Tu departamento quiere un logo distinto al institucional. ¿Qué indica la clase?",
      "La guía local no contradice el Manual; se consulta al DECOM",
      ["Se cambia el logo por decisión del equipo", "Se usa el que guste más"],
      "La guía concreta el Manual, no lo reemplaza.",
    ),
    R(
      "Para llevar",
      "El sistema es la base. En la clase 2 aprenderemos a contar historias con imágenes.\n\n**Antes de seguir:** reúne las últimas 12 piezas de tu congregación y anota en qué son coherentes y en qué no.",
    ),
  ),

  "Clase 2 · Narrativa visual": deck(
    R(
      "Una imagen cuenta una historia",
      "Una imagen puede contar una historia; una secuencia de imágenes, un proceso. La **infografía** convierte datos en algo que se entiende de un vistazo.",
    ),
    R(
      "Mensajes y secuencias",
      "**Un mensaje, una imagen principal, un punto focal.** Se elimina lo que no aporta.\n\nUna secuencia gráfica es una serie de piezas que se leen en orden (inicio, desarrollo, cierre), con elementos que conectan una con otra.",
    ),
    V(
      "Tres piezas, una historia",
      "narrativa-secuencia",
      "Ponlas revueltas: ¿alguien puede ordenarlas?",
      "Tres piezas en orden: una semilla con «alguien te invitó», un brote con «viniste un domingo» y un árbol con «hoy invitas tú». Las conectan el fondo, la letra y la planta.",
    ),
    C(
      "Completa",
      "Un mensaje visual debe tener…",
      "una imagen principal y un punto focal",
      ["cinco puntos focales", "ninguna jerarquía"],
      "Se elimina lo que no aporta.",
    ),
    C(
      "Caso",
      "Una serie de piezas que se leen en orden, con elementos que conectan una con otra, es…",
      "una secuencia gráfica con inicio, desarrollo y cierre",
      ["Una sola pieza muy cargada", "Un conjunto sin relación entre sí"],
      "Se leen en orden y se conectan.",
    ),
    R(
      "Pasos de una infografía",
      "1. Definir la pregunta que responde.\n2. Reunir y verificar los datos.\n3. Elegir la forma (línea de tiempo, proceso en pasos, comparación, mapa, cifras destacadas, barras).\n4. Jerarquizar.\n5. Diseñar con iconos simples y poco texto.\n6. Citar la fuente.",
    ),
    V(
      "La pregunta escoge el dibujo",
      "narrativa-forma",
      "Escribe primero la pregunta, en una sola línea.",
      "Seis preguntas con su forma: cuándo pasó, línea de tiempo; cómo se hace, pasos; qué diferencia hay, comparación; dónde, mapa; cuánto, cifra grande; cuál es mayor, barras.",
    ),
    V(
      "De un párrafo a una cifra",
      "narrativa-cifra",
      "Busca el número que más te sorprendió y agrándalo.",
      "Un párrafo de obra social convertido en imagen: 240 mercados en grande y ocho casitas que representan 80 familias, con la fuente al pie. Son cifras de ejemplo.",
    ),
    O(
      "Ordena los primeros cuatro pasos de una infografía.",
      [
        "Definir la pregunta que responde",
        "Reunir y verificar los datos",
        "Elegir la forma",
        "Jerarquizar",
      ],
      "Primero la pregunta y los datos; luego forma y jerarquía.",
    ),
    C(
      "Caso",
      "Haces una infografía con datos de la obra social. ¿Qué no puede faltar?",
      "La fuente de los datos",
      ["Mucho texto de relleno", "Fotos de las personas ayudadas"],
      "Se cita la fuente.",
    ),
    R(
      "Síntesis y jerarquía",
      "Quedarse con lo esencial: **una cifra grande vale más que un párrafo.** Lo más importante, más grande y arriba.\n\n**Antes de seguir:** busca un proceso de tu congregación que la gente no entiende bien.",
    ),
  ),

  "Clase 3 · Diseño digital avanzado": deck(
    R(
      "Invita a deslizar",
      "El carrusel es uno de los formatos con más interacción en redes **porque invita a deslizar**. Diseñarlo bien exige pensar en secuencia y en sistema.",
    ),
    R(
      "Diseño modular",
      "**Módulos repetibles** (bloque de título, bloque de dato, bloque de cita) que se combinan para crear piezas rápido y coherentes.",
    ),
    V(
      "Como fichas para armar",
      "digital-modulos",
      "Haz tus tres bloques una vez y úsalos todo el año.",
      "Tres módulos, título, imagen y dato, que se combinan para formar una publicación cuadrada, una historia vertical y una pantalla horizontal.",
    ),
    C(
      "Completa",
      "El diseño modular permite…",
      "crear piezas rápido y coherentes combinando módulos",
      ["diseñar cada pieza desde cero", "evitar usar plantillas"],
      "Los módulos se repiten.",
    ),
    R(
      "Carruseles",
      "- **Primera lámina:** gancho fuerte.\n- **Intermedias:** una idea cada una.\n- **Última:** cierre y llamado a la acción.\n\nElementos que continúan de una lámina a otra invitan a deslizar. Entre **5 y 10 láminas**.",
    ),
    V(
      "Un carrusel extendido",
      "digital-carrusel",
      "Dibújalo así, en una hoja, antes de abrir el programa.",
      "Cinco láminas juntas: gancho «¿orar en familia? empieza así», tres láminas con una idea cada una y cierre con invitación. Una línea amarilla las atraviesa.",
    ),
    C(
      "Caso",
      "Carrusel «5 claves para orar en familia». ¿Cómo es la última lámina?",
      "Un cierre con la invitación al culto familiar",
      ["Otra clave sin cierre", "Solo el logo"],
      "Última lámina: cierre y llamado a la acción.",
    ),
    R(
      "Portadas, banners y adaptación",
      "Portadas de Facebook y YouTube, miniaturas y banners para pantallas del templo, con **zonas seguras** donde no se tape el contenido.\n\nUna pieza maestra se adapta a cuadrado, vertical, horizontal e historia **reorganizando los módulos, no estirando**.",
    ),
    V(
      "Mover, no estirar",
      "digital-estirar",
      "Si el círculo se volvió huevo, la estiraste.",
      "Una pieza cuadrada pasa a vertical. Estirada, la foto, la letra y el círculo se deforman. Reorganizada, la foto crece, el título se agranda y el círculo sigue redondo.",
    ),
    C(
      "Caso",
      "Quieres pasar una pieza cuadrada a formato vertical. ¿Qué haces?",
      "Reorganizas los módulos, sin estirar la imagen",
      ["Estiras la imagen hasta llenar", "Usas la misma pieza sin cambios"],
      "Estirar deforma el diseño.",
    ),
    R(
      "Para llevar",
      "Ya diseñas en sistemas y secuencias.\n\n**Antes de seguir:** analiza un carrusel cristiano exitoso: ¿cómo te invita a deslizar?",
    ),
  ),

  "Clase 4 · Diseño y herramientas avanzadas": deck(
    R(
      "Organización tan importante como el diseño",
      "Cuando un equipo produce decenas de piezas al mes, **la organización de los archivos es tan importante como el diseño**.",
    ),
    R(
      "Organización de proyectos",
      "Carpeta por campaña con subcarpetas: **recursos** (fotos, iconos, tipografías), **plantillas**, **piezas editables** y **exportaciones**.",
    ),
    V(
      "La carpeta de una campaña",
      "archivos-campana",
      "Créala vacía el primer día, antes de diseñar.",
      "Carpeta de una campaña con cuatro subcarpetas numeradas: recursos, plantillas, editables y exportaciones. La última es la que se publica.",
    ),
    C(
      "Clasifica",
      "Los archivos finales para publicar van en la subcarpeta de…",
      "exportaciones",
      ["recursos", "plantillas"],
      "Las piezas editables van aparte.",
    ),
    R(
      "Vectores y mapas de bits",
      "Los **vectores** (logos, iconos, ilustraciones) se agrandan sin perder calidad: SVG, PDF, AI. Los **mapas de bits** (fotos) están hechos de píxeles y pierden calidad al agrandarse: JPG, PNG.\n\nEl logo siempre desde un archivo vectorial o un PNG de alta resolución.",
    ),
    V(
      "Acércate al borde del logo",
      "archivos-vector",
      "Pide el logo en SVG o PDF y guárdalo bien.",
      "El borde de un mismo logo ampliado. En mapa de bits, JPG o PNG, se ven cuadritos. En vector, SVG, PDF o AI, el borde queda limpio a cualquier tamaño.",
    ),
    C(
      "Caso",
      "Necesitas agrandar el logo para una valla. ¿Qué archivo usas?",
      "El vectorial",
      ["Un JPG pequeño de WhatsApp", "Una captura de pantalla"],
      "Los vectores no pierden calidad.",
    ),
    R(
      "Herramientas y capas",
      "En **Inkscape** se crean iconos y formas vectoriales; en **GIMP** se retocan fotos, con edición honesta (FTP-201).\n\nNombrar y agrupar capas, **bloquear** las que no se deben mover y usar estilos de texto reutilizables.",
    ),
    V(
      "Una plantilla a prueba de errores",
      "archivos-plantilla",
      "Pruébala con alguien que nunca ha diseñado.",
      "Plantilla de afiche con sus capas. Título, fecha y foto tienen el candado abierto y se cambian. Logo y fondo tienen el candado cerrado.",
    ),
    C(
      "Caso",
      "Una plantilla tiene capas bloqueadas (fondo, logo, retícula) y editables (título, fecha, foto). ¿Para qué sirve?",
      "Para que un miembro nuevo produzca piezas correctas en minutos",
      ["Para que nadie pueda editarla", "Para que cada uno cambie el logo"],
      "Multiplican al equipo.",
    ),
    R(
      "Exportación y recursos",
      "Exportar en lote cuando se pueda, comprimir sin perder calidad visible y mantener una **biblioteca de recursos con licencias claras** (iconos y fotos libres, con atribución si la piden).\n\n**Antes de seguir:** revisa si tu equipo tiene el logo en formato vectorial.",
    ),
  ),

  "Clase 5 · Diseño aplicado a campañas": deck(
    R(
      "Se reconoce con una sola pieza",
      "Una campaña exitosa se reconoce **aunque se vea solo una pieza**: el color, la tipografía y la imagen remiten al mismo mensaje.",
    ),
    R(
      "Concepto visual",
      "Del objetivo y el mensaje sale el concepto: **una idea gráfica** (por ejemplo, «la luz que entra por la puerta abierta» para una campaña evangelística) que se expresa en paleta, imágenes y tipografía.",
    ),
    V(
      "Una idea en todas las piezas",
      "campana-idea",
      "Dibuja la idea en una servilleta antes de diseñar.",
      "De la idea «la luz que entra por la puerta abierta» salen un afiche, una historia, un video y una foto de perfil. En todas aparece la misma puerta con luz.",
    ),
    C(
      "Completa",
      "El concepto visual de una campaña sale…",
      "del objetivo y el mensaje",
      ["del color favorito del diseñador", "de lo que esté de moda"],
      "Y se expresa en paleta, imágenes y tipografía.",
    ),
    R(
      "Piezas coordinadas",
      "Lista de piezas por plataforma y fase (**expectativa, lanzamiento, recordatorio, cierre**), todas desde las mismas plantillas.",
    ),
    V(
      "Qué dice cada fase",
      "campana-fases",
      "Diséñalas todas el mismo día y prográmalas.",
      "Cuatro fases con su momento y su texto: expectativa tres semanas antes, lanzamiento dos semanas antes, recordatorio la última semana y cierre después. Una puerta se abre poco a poco.",
    ),
    O(
      "Ordena las fases de una campaña.",
      ["Expectativa", "Lanzamiento", "Recordatorio", "Cierre"],
      "Así se acompaña al público hasta el final.",
    ),
    R(
      "Tipos de campaña",
      "- **Institucionales:** sobrias, priorizan la identidad.\n- **Evangelísticas:** lenguaje e imágenes cercanas al público externo.\n- **De eventos:** destacan fecha, lugar e inscripción.",
    ),
    V(
      "Qué se ve primero en cada una",
      "campana-tipos",
      "Decide primero de qué tipo es la tuya.",
      "Tres afiches. El institucional es sobrio, con el logo y mucho blanco. El evangelístico muestra una persona y una pregunta. El de evento tiene la fecha enorme, el lugar y la inscripción.",
    ),
    C(
      "Clasifica",
      "Una campaña que destaca fecha, lugar e inscripción es de…",
      "eventos",
      ["institucional", "evangelística"],
      "Prioriza los datos del evento.",
    ),
    R(
      "Evaluar el sistema",
      "**Prueba del reconocimiento:** mostrar tres piezas sueltas a alguien y preguntar si son de la misma campaña. Revisar legibilidad en celular e identidad institucional.\n\n**Antes de seguir:** define el concepto visual de la campaña de tu proyecto en una frase y tres palabras clave.",
    ),
  ),
};
