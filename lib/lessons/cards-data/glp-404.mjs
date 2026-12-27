// GLP-404 · Medición, análisis y mejora continua.
import { C, O, R, deck, V } from "../card-helpers.mjs";

export const GLP_404 = {
  "Clase 1 · Marco de medición": deck(
    R(
      "Los que brillan y los que importan",
      "Las plataformas ofrecen cientos de números. Sin un marco, el equipo mira **los que más brillan y no los que importan**.",
    ),
    R(
      "Métrica e indicador",
      "Una **métrica** es un dato (reproducciones, seguidores). Un **indicador** es una métrica elegida porque dice si se avanza hacia un objetivo, con una **meta y un período**.",
    ),
    V(
      "Del dato al indicador",
      "medir-indicador",
      "Si no tiene meta ni plazo, todavía es un dato.",
      "Una métrica: 340 reproducciones, no se sabe si es bueno. Un indicador: la parte del culto que ven completa, 18 por ciento hoy, meta de 25 en seis meses.",
    ),
    C(
      "Clasifica",
      "Una métrica elegida porque dice si avanzamos hacia un objetivo, con meta y período, es un…",
      "indicador",
      ["dato aislado", "seguidor"],
      "La métrica es solo el dato.",
    ),
    R(
      "Métricas de vanidad",
      "Números que se ven bien pero no dicen nada del propósito (por ejemplo, seguidores totales sin relación con la participación). Se usan **como contexto, no como meta**.",
    ),
    V(
      "Cinco mil y cuarenta",
      "medir-vanidad",
      "¿Cuál es el número pequeño que de verdad te importa?",
      "Un círculo enorme de 5.000 seguidores y un punto de 40 personas que ven el culto completo. El grande se ve bien; el pequeño es el que importa.",
    ),
    C(
      "Caso",
      "Un equipo celebraba 5000 seguidores, pero solo 40 personas veían la transmisión completa. ¿Qué indicador conviene?",
      "La retención de la transmisión",
      ["Más seguidores totales", "El número de publicaciones"],
      "Dice si el mensaje se sigue completo.",
    ),
    R(
      "Niveles y metas",
      "Niveles de indicadores: **producción** (lo que hacemos), **alcance** (cuántos ven), **interacción** (cuántos responden), **resultado** (qué cambia: asistencia, inscripciones) y **salud del equipo**.\n\nLas metas se fijan desde la **línea base** (promedio de los últimos tres meses) y una mejora razonable, no por comparación con iglesias más grandes.",
    ),
    V(
      "Desde dónde arrancas",
      "medir-base",
      "Saca hoy tu promedio de los últimos tres meses.",
      "Barras de tres meses: 17, 19 y 18 por ciento. El promedio, 18, es la línea base. Desde ahí sube una línea hasta la meta de 25 por ciento seis meses después.",
    ),
    C(
      "Completa",
      "La línea base es…",
      "el promedio de los últimos tres meses",
      ["la meta de la iglesia más grande", "el dato del mejor mes"],
      "Desde ella se fija una mejora razonable.",
    ),
    R(
      "Ficha del indicador",
      "Nombre, objetivo al que sirve, fórmula, fuente, frecuencia, línea base y meta, y responsable. Ejemplo: tasa de retención de la transmisión dominical = duración media de visualización ÷ duración del culto; fuente YouTube Studio; línea base 18 % → meta 25 % en seis meses.\n\n**Antes de seguir:** toma los objetivos de GLP-402 y pregúntate qué dato demostraría que se cumplen.",
    ),
  ),

  "Clase 2 · Métricas avanzadas por plataforma": deck(
    R(
      "Cada plataforma a su manera",
      "Cada plataforma define sus métricas a su manera y las cambia con el tiempo. **Hay que leer las definiciones vigentes en sus centros de ayuda antes de comparar.**",
    ),
    R(
      "Tasas en lugar de totales",
      "**Tasa de interacción = interacciones ÷ alcance × 100.** Permite comparar publicaciones con distinto alcance. También: tasa de clics, de guardados y de compartidos.",
    ),
    V(
      "¿Cuál funcionó mejor?",
      "medir-tasas",
      "Saca la tasa de tus últimas cinco publicaciones.",
      "El afiche tuvo 90 interacciones de 3.000 personas, 3 por ciento. El testimonio tuvo 40 de 500, 8 por ciento: movió más a quien lo vio.",
    ),
    C(
      "Caso",
      "Una publicación con muchas interacciones tuvo mucho alcance; otra, pocas interacciones y poco alcance. ¿Cómo las comparas?",
      "Con la tasa de interacción",
      ["Con el total de interacciones", "Con el número de seguidores"],
      "Las tasas permiten comparar con distinto alcance.",
    ),
    R(
      "Video y transmisión en vivo",
      "- **Video:** retención de audiencia (en qué minuto se van), duración media, porcentaje visto, fuentes de tráfico y clics en la miniatura sobre impresiones.\n- **Transmisión en vivo:** espectadores simultáneos (máximo y promedio), **curva de espectadores** durante el culto y reproducciones posteriores.",
    ),
    V(
      "Dónde se fue la gente",
      "medir-curva",
      "Busca esta curva en tu última transmisión.",
      "Curva de espectadores de un culto. Sube hasta 100 en la alabanza y baja a 60 durante los anuncios; no vuelven para la prédica. Propuesta: anuncios cortos y al final.",
    ),
    C(
      "Caso",
      "La curva de la transmisión muestra que el 40 % de los espectadores se va durante los anuncios largos. ¿Qué propones?",
      "Resumir los anuncios o moverlos al final",
      ["Alargar los anuncios", "Quitar la transmisión"],
      "La curva muestra dónde se pierde audiencia.",
    ),
    R(
      "Mensajería, sitio web y audiencia",
      "En WhatsApp no hay estadísticas detalladas en canales comunes: se miden respuestas, reenvíos visibles y vistas de estados. Para enlaces se usan parámetros de seguimiento o acortadores con estadísticas, **sin recoger datos personales**.\n\nLos datos de audiencia (edad, ubicación, horarios) son agregados: sirven para decidir horarios y formatos, **nunca para identificar personas**.",
    ),
    C(
      "Completa",
      "Los datos de audiencia agregados sirven para…",
      "decidir horarios y formatos, nunca para identificar personas",
      ["identificar a cada espectador", "publicar listas de asistentes"],
      "Respeta la privacidad.",
    ),
    R(
      "Para llevar",
      "Ya lees los datos con más profundidad. En la clase 3 los organizaremos.\n\n**Antes de seguir:** abre las estadísticas de la última transmisión y ubica el momento de mayor caída.",
    ),
  ),

  "Clase 3 · Recolección y organización de datos": deck(
    R(
      "Datos dispersos no sirven",
      "Los datos dispersos en cinco aplicaciones no sirven para decidir. **Una base ordenada permite ver la historia del ministerio y comparar períodos.**",
    ),
    R(
      "Exportación y estructura",
      "Meta Business Suite y YouTube Studio permiten exportar datos por período. Se descargan **siempre con el mismo rango** (por ejemplo, el mes calendario).\n\nUna fila por registro y una columna por variable: fecha, plataforma, tipo, pilar, alcance, interacciones, reproducciones, retención… Una hoja por fuente y una hoja resumen con fórmulas.",
    ),
    V(
      "Así se ve una base ordenada",
      "medir-tabla",
      "Empieza con cinco columnas; luego agregas más.",
      "Tabla con fecha, red, pilar, alcance e interacciones. Una fila resaltada es una publicación y una columna resaltada es un dato. Se descarga siempre el mes completo.",
    ),
    C(
      "Completa",
      "En la base de datos, cada fila es…",
      "un registro, y cada columna una variable",
      ["una plataforma entera", "una opinión"],
      "Estructura simple y ordenada.",
    ),
    R(
      "Datos presenciales",
      "Asistencia a cultos y eventos, visitantes que llegaron por medios digitales (pregunta «¿Cómo se enteró?») e inscripciones. Se registran **en cifras agregadas, sin nombres**.",
    ),
    V(
      "Cuántos, no quiénes",
      "medir-sin-nombres",
      "Usa rayitas: es rápido y no guarda datos de nadie.",
      "Dos hojas. No: lista de visitantes con nombre y teléfono. Sí: conteo de cómo se enteraron, 7 por invitación, 3 por redes y 2 por el afiche.",
    ),
    C(
      "Caso",
      "Quieres saber cuántos visitantes llegaron por redes. ¿Qué haces?",
      "Preguntar «¿Cómo se enteró?» y registrar cifras agregadas sin nombres",
      ["Guardar la lista con nombres y teléfonos", "Suponer según los seguidores"],
      "Datos presenciales agregados.",
    ),
    R(
      "Calidad y privacidad",
      "Mismas definiciones siempre, sin celdas vacías sin explicación, revisión de valores extraños y **anotación de cambios** (por ejemplo, «la plataforma cambió la definición de alcance en este mes»).\n\nLa base contiene datos agregados: no se guardan listas de personas, comentarios con nombres ni datos de contacto (GLP-403).",
    ),
    V(
      "Tres cosas raras en una tabla",
      "medir-revisar",
      "Hazlo el mismo día que descargas los datos.",
      "Tabla de alcance por mes con tres avisos: febrero vacío, marzo con 12.000 porque sobra un cero y mayo con 640 porque la red cambió cómo cuenta el alcance.",
    ),
    C(
      "Clasifica",
      "¿Qué NO debe guardarse en la base del ministerio?",
      "Listas de personas con datos de contacto",
      ["Alcance mensual", "Cifras de asistencia agregadas"],
      "Solo datos agregados.",
    ),
    R(
      "Para llevar",
      "Los datos ya están en orden. En la clase 4 aprenderemos a interpretarlos.\n\n**Antes de seguir:** descarga los datos del último mes de una plataforma.",
    ),
  ),

  "Clase 4 · Análisis e interpretación": deck(
    R(
      "Los datos no hablan solos",
      "La misma cifra puede leerse bien o mal. **El analista honesto busca la verdad, no la cifra que confirme lo que ya creía.**",
    ),
    R(
      "Cálculos básicos",
      "Promedio; **mediana** (útil cuando hay un valor atípico, como un video viral); **variación porcentual = (valor actual − valor anterior) ÷ valor anterior × 100**.",
    ),
    V(
      "El video que daña el promedio",
      "medir-mediana",
      "Si hay uno muy distinto, usa la mediana.",
      "Cinco videos con 200, 220, 250, 260 y 2.000 vistas. El promedio, 586, no representa a ninguno. La mediana, 250, es el del medio y dice lo normal.",
    ),
    C(
      "Completa",
      "El alcance pasó de 1000 a 1600. La variación porcentual es…",
      "60 %",
      ["6 %", "160 %", "600 %"],
      "(1600 − 1000) ÷ 1000 × 100 = 60.",
    ),
    C(
      "Caso",
      "Un video viral distorsiona el promedio. ¿Qué medida es más útil?",
      "La mediana",
      ["El máximo", "La suma"],
      "No se afecta por el valor atípico.",
    ),
    R(
      "Tendencias y segmentos",
      "Se observa la evolución de varios meses en un gráfico de líneas. Algunas variaciones son **estacionales** (Semana Santa, diciembre, vacaciones) y se comparan con el mismo período del año anterior.\n\nComparación por segmentos: pilar, formato, plataforma, día y hora, para responder preguntas concretas.",
    ),
    V(
      "Abril contra abril",
      "medir-mismo-mes",
      "Guarda los datos: el año entrante los vas a necesitar.",
      "Dos líneas, este año y el pasado, que suben en Semana Santa y bajan en abril. Aunque abril baje frente a marzo, va mejor que abril del año anterior.",
    ),
    R(
      "Errores frecuentes",
      "Confundir **correlación con causa**; sacar conclusiones con muy pocos datos; comparar períodos de distinta duración; ignorar cambios de la plataforma; **celebrar un pico aislado como tendencia**.",
    ),
    V(
      "Un pico no es una tendencia",
      "medir-pico",
      "Espera tres meses antes de celebrar.",
      "Dos gráficos de barras. En uno sube un solo mes y vuelve a lo mismo: es un pico. En otro sube mes a mes: es una tendencia. Que dos cosas pasen juntas no prueba que una causó la otra.",
    ),
    C(
      "Caso",
      "El alcance subió un 60 % en abril, pero se debe a un solo video de Semana Santa. ¿Qué concluyes?",
      "El formato funcionó en una fecha especial; probarlo en otra fecha antes de generalizar",
      ["Que el alcance subirá siempre un 60 %", "Que el video no sirvió"],
      "Un pico aislado no es tendencia.",
    ),
    R(
      "De los datos a las conclusiones",
      "Cada hallazgo se redacta así: **dato, interpretación y decisión propuesta.** Se distingue lo que los datos muestran de lo que se supone.\n\n**Antes de seguir:** busca en tu base el mes con mayor y menor alcance y explica por qué.",
    ),
  ),

  "Clase 5 · Tablero de indicadores e informes": deck(
    R(
      "Un minuto para el pastor",
      "Un pastor ocupado necesita ver **en un minuto** cómo va el ministerio. Un buen tablero lo permite.",
    ),
    R(
      "El tablero",
      "Una sola hoja con **ocho a diez indicadores clave**, su valor actual, la meta y la variación. Se alimenta por fórmulas desde la base de datos (clase 3).",
    ),
    V(
      "Una hoja con semáforo",
      "medir-tablero",
      "Muéstraselo a alguien diez segundos y pregúntale qué vio.",
      "Cinco de los indicadores de un tablero con valor de hoy, meta, cambio y color. La retención está en rojo: 16 por ciento frente a una meta de 25.",
    ),
    C(
      "Completa",
      "Un tablero de indicadores tiene…",
      "ocho a diez indicadores clave en una sola hoja",
      ["cien indicadores", "un solo número"],
      "Con valor actual, meta y variación.",
    ),
    R(
      "Elegir el gráfico",
      "**Líneas** para evolución en el tiempo; **barras** para comparar categorías; evitar gráficos circulares con muchas partes y efectos 3D. Los títulos dicen la conclusión («Los testimonios duplican los compartidos»).",
    ),
    V(
      "Escoge el dibujo según la pregunta",
      "medir-grafico",
      "Si tienes que explicarlo, cambia de gráfico.",
      "Un gráfico circular con diez partes donde no se sabe cuál es mayor y uno de barras donde se ve de una. Líneas para el tiempo y barras para comparar.",
    ),
    C(
      "Caso",
      "Quieres mostrar la evolución del alcance durante seis meses. ¿Qué gráfico usas?",
      "Líneas",
      ["Circular con diez partes", "Barras 3D"],
      "Las líneas muestran evolución en el tiempo.",
    ),
    R(
      "Semáforos y audiencias",
      "Verde (cumple la meta), amarillo (cerca) y rojo (lejos), con formato condicional.\n\n**Pastor:** una página con lo esencial y las decisiones que se le piden. **Equipo:** detalle para mejorar. **Distrito:** el formato que el DECOM defina.",
    ),
    C(
      "Clasifica",
      "Un indicador «lejos de la meta» se marca en…",
      "rojo",
      ["verde", "amarillo"],
      "Verde cumple; amarillo está cerca.",
    ),
    R(
      "Honestidad",
      "**No se ocultan los indicadores en rojo** ni se manipulan escalas para exagerar. Los resultados espirituales se reconocen con testimonios autorizados; no se inventan cifras.",
    ),
    V(
      "Los mismos números, dos dibujos",
      "medir-escala",
      "Mira siempre dónde empieza la escala.",
      "Dos gráficos con los mismos datos, 500 y 520. Si la escala empieza en 495 parece un salto enorme. Si empieza en 0 se ve la verdad: subió un 4 por ciento.",
    ),
    C(
      "Caso",
      "La retención de la transmisión está en rojo. ¿Qué hace el informe al pastor?",
      "Lo muestra y propone acciones: acortar la espera inicial y mejorar el audio",
      ["Lo oculta para no preocupar", "Cambia la escala para que se vea mejor"],
      "La honestidad incluye mostrar lo que no va bien.",
    ),
    R(
      "Para llevar",
      "Los resultados ya se comunican con claridad. En la clase 6 los convertiremos en mejora.\n\n**Antes de seguir:** pregunta al pastor qué tres datos le gustaría conocer cada mes.",
    ),
  ),

  "Clase 6 · Ciclo de mejora continua": deck(
    R(
      "Medir sin cambiar es curiosidad",
      "La mejora continua hace **pequeños cambios, los prueba y conserva lo que funciona**.",
    ),
    R(
      "El ciclo",
      "1. **Planear:** hallazgo, hipótesis y cambio.\n2. **Hacer:** aplicar el cambio por un período.\n3. **Verificar:** comparar con la línea base.\n4. **Actuar:** adoptar, ajustar o descartar.",
    ),
    V(
      "Una vuelta completa",
      "medir-ciclo",
      "Termina una vuelta antes de empezar otra.",
      "Ciclo con un ejemplo. Planear: si acortamos la espera, se quedan. Hacer: cuatro domingos. Verificar: la retención pasó de 18 a 23 por ciento. Actuar: se adopta y se busca otra mejora.",
    ),
    O(
      "Ordena el ciclo de mejora continua.",
      ["Planear", "Hacer", "Verificar", "Actuar"],
      "Es el ciclo planear-hacer-verificar-actuar.",
    ),
    R(
      "Prueba comparativa",
      "Cambiar **una sola variable a la vez** (miniatura, hora, duración, primera frase), mantener lo demás igual y comparar durante suficientes publicaciones (por ejemplo, cuatro semanas).\n\nDiferencias pequeñas pueden ser azar: se busca una diferencia **clara y sostenida** antes de adoptar el cambio.",
    ),
    V(
      "Cambia una sola cosa",
      "medir-variable",
      "Escribe qué vas a cambiar antes de publicar.",
      "Dos pruebas iguales en tema, duración y portada. Solo cambia la hora: a las 10 a. m. tuvo 200 vistas y a las 8 p. m., 270. Se repite cuatro semanas antes de creerlo.",
    ),
    C(
      "Caso",
      "Cambias a la vez la hora, la miniatura y la duración del video. ¿Qué problema hay?",
      "No sabrás cuál cambio produjo el resultado",
      ["Ninguno, es más rápido", "Que el video será demasiado bueno"],
      "Se cambia una sola variable.",
    ),
    C(
      "Caso",
      "Publicar el resumen el domingo a las 8 p. m. subió las reproducciones un 35 % de forma sostenida durante cuatro semanas. ¿Qué haces?",
      "Adoptar el cambio",
      ["Descartarlo", "Probar solo un día más"],
      "La diferencia es clara y sostenida.",
    ),
    R(
      "Registro y cultura",
      "Tabla con **fecha, hallazgo, cambio probado, resultado, decisión y responsable**: la memoria del aprendizaje del equipo.\n\nRevisión mensual, celebrar los aprendizajes (incluso cuando la prueba no funcionó) y conectar las mejoras **con el propósito, no con la competencia**.",
    ),
    V(
      "La memoria del equipo",
      "medir-memoria",
      "Léanla juntos una vez al mes.",
      "Tres pruebas anotadas. Publicar a las 8 p. m., 35 por ciento más: se queda. Portada con más texto, 12 por ciento menos: se descarta. Prédica en tres partes, casi igual: se repite.",
    ),
    C(
      "Completa",
      "Cuando una prueba no funciona…",
      "se celebra el aprendizaje y se registra",
      ["se oculta el resultado", "se culpa al equipo"],
      "También es información valiosa.",
    ),
    R(
      "Para llevar",
      "Ya puedes medir, analizar, informar y mejorar. Con esto quedas listo para el proyecto integrador GLP-405.\n\n**Antes de seguir:** elige uno de tus hallazgos de la clase 4 y formula una hipótesis.",
    ),
  ),
};
