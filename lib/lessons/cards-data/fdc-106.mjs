// FDC-106 · Cultura digital, alfabetización tecnológica y organización.
import { C, R, deck } from "../card-helpers.mjs";

export const FDC_106 = {
  "Clase 1 · Cultura y ciudadanía digital": deck(
    R(
      "Un poder que exige criterio",
      "Hace veinte años, una congregación comunicaba con la voz, la cartelera y el volante. Hoy cualquier miembro con un celular puede publicar algo que vean miles de personas.\n\n**Ese poder exige criterio.**",
    ),
    R(
      "Qué cambió lo digital",
      "Tres cosas:\n\n- **Velocidad:** todo llega al instante.\n- **Alcance:** todo puede llegar a cualquiera.\n- **Permanencia:** casi nada se borra del todo.\n\nPara la Iglesia es una oportunidad de alcanzar a más personas y también una responsabilidad.",
    ),
    C(
      "Clasifica",
      "«Casi nada se borra del todo» describe, ¿qué cambio digital?",
      "La permanencia",
      ["La velocidad", "El alcance"],
      "Lo publicado deja huella duradera.",
    ),
    R(
      "Ciudadanía digital",
      "Un ciudadano digital responsable **respeta a los demás, protege su información y la de otros, verifica antes de compartir y cumple las normas** de cada plataforma.\n\nPara un creyente, la conducta en línea es parte de su testimonio (Colosenses 3:17).",
    ),
    R(
      "Huella digital",
      "Es el rastro que dejamos en internet: publicaciones, comentarios, fotos en las que nos etiquetan, búsquedas.\n\n- **Activa:** lo que publicas.\n- **Pasiva:** los datos que se recogen sin que lo notes.\n\nUna congregación también tiene huella: **lo que aparece al buscar su nombre**.",
    ),
    C(
      "Clasifica",
      "Los datos que se recogen sobre ti sin que lo notes son huella…",
      "pasiva",
      ["activa", "institucional"],
      "La activa es la que tú publicas.",
    ),
    C(
      "Caso",
      "Al buscar a una congregación aparece una página abandonada desde 2019 con un teléfono que ya no existe. ¿Qué problema es?",
      "Huella digital desactualizada que confunde a los visitantes",
      ["Un ataque de phishing", "Un problema de formato de archivo"],
      "La huella de la congregación también hay que cuidarla.",
    ),
    R(
      "Alfabetización informacional",
      "Es saber **buscar, evaluar y usar** información. Para evaluar una fuente:\n\n- ¿Quién la publica?\n- ¿Es una fuente oficial o reconocida?\n- ¿Tiene fecha?\n- ¿Otras fuentes dicen lo mismo?\n- ¿Busca informar, vender o provocar?",
    ),
    C(
      "Caso",
      "Circula una supuesta noticia sobre una ley contra las iglesias, sin fuente. ¿Qué haces?",
      "Verificar con fuentes oficiales antes de compartir",
      ["Compartirla por si acaso", "Reenviarla a los líderes sin leerla"],
      "Falla la alfabetización de quien comparte sin verificar.",
    ),
    R(
      "Para llevar",
      "Lo digital es un espacio de misión y de responsabilidad. En la clase 2 conoceremos las herramientas.\n\n**Antes de seguir:** busca tu nombre y el de tu congregación en un buscador. ¿Qué aparece?",
    ),
  ),

  "Clase 2 · Dispositivos, software y servicios": deck(
    R(
      "«¿Me mandas el video?»",
      "Puede terminar en un archivo que no abre, que pesa demasiado o que pierde calidad. **Entender los formatos ahorra tiempo y problemas.**",
    ),
    R(
      "Hardware y software",
      "- **Hardware:** la parte física (pantalla, procesador, memoria, almacenamiento, cámara).\n- **Software:** los programas que le dicen qué hacer.\n\nDatos clave de un equipo: la **memoria RAM** (cuántas tareas puede hacer a la vez) y el **almacenamiento** (cuántos archivos caben).",
    ),
    C(
      "Clasifica",
      "¿Qué indica cuántos archivos caben en un equipo?",
      "El almacenamiento",
      ["La memoria RAM", "El navegador"],
      "La RAM indica cuántas tareas puede hacer a la vez.",
    ),
    R(
      "Sistemas operativos y navegadores",
      "El **sistema operativo** administra el equipo: Windows, macOS y Linux en computadores; Android y iOS en celulares. Una aplicación puede no estar disponible para todos los sistemas.\n\nEl **navegador** (Chrome, Firefox, Edge, Safari) abre las páginas web. Los servicios **en la nube** (Google Drive, OneDrive, Dropbox) guardan los archivos en servidores y se usan desde cualquier dispositivo.",
    ),
    R(
      "Formatos de archivo",
      "- **Documento:** .docx para editar; .pdf para enviar sin que se modifique.\n- **Imagen:** .jpg para fotos; .png para gráficos con transparencia o texto.\n- **Audio:** .mp3 para compartir; .wav para editar con máxima calidad.\n- **Video:** .mp4 es el más compatible para publicar.\n- **Comprimido:** .zip para enviar muchos archivos juntos.",
    ),
    C(
      "Caso",
      "Vas a enviar un afiche a la imprenta. ¿Qué formato conviene?",
      "PDF de alta calidad",
      ["Una captura de pantalla de WhatsApp", "Un archivo .zip con fotos sueltas"],
      "El PDF conserva el diseño sin modificarse.",
    ),
    C(
      "Caso",
      "El audio de una prédica se va a editar y luego publicar. ¿Qué formatos usas?",
      ".wav para editar y .mp3 para publicar",
      [".mp3 para editar y .wav para publicar", ".zip en ambos casos"],
      ".wav conserva la máxima calidad; .mp3 es ligero para compartir.",
    ),
    R(
      "WhatsApp comprime",
      "WhatsApp **comprime fotos y videos** y les baja la calidad. Para enviar originales se usa la nube o el envío como documento.",
    ),
    C(
      "Completa",
      "Para enviar una foto en calidad original por WhatsApp conviene…",
      "enviarla como documento o usar la nube",
      ["enviarla como foto normal", "tomarle una captura de pantalla"],
      "Así no se comprime.",
    ),
    R(
      "Para llevar",
      "Conocer las herramientas evita pérdidas de calidad y de tiempo. En la clase 3 organizaremos la información del equipo.\n\n**Antes de seguir:** revisa cuánto espacio libre tiene tu celular y qué tipo de archivos ocupan más.",
    ),
  ),

  "Clase 3 · Organización de la información": deck(
    R(
      "«¿Alguien tiene las fotos del año pasado?»",
      "Si nadie sabe responder, el equipo perdió parte de su historia. **Organizar es cuidar el trabajo de todos** (1 Corintios 14:40).",
    ),
    R(
      "Estructura de carpetas",
      "Una buena estructura es **simple** y la conoce todo el equipo. Ejemplo:\n\n- 01 Identidad (logos, plantillas, manual)\n- 02 Eventos → una carpeta por evento (fotos originales, fotos editadas, piezas gráficas)\n- 03 Predicaciones y transmisiones\n- 04 Redes sociales\n- 05 Administración (inventario, actas)",
    ),
    C(
      "Caso",
      "¿Dónde guardarías las fotos originales del retiro del 15 de marzo?",
      "En la carpeta del evento, dentro de «Eventos»",
      ["En el celular de quien las tomó", "En «Identidad», junto a los logos"],
      "Cada evento tiene su carpeta con originales, editadas y piezas.",
    ),
    R(
      "Nombres y versiones",
      "Regla recomendada: **fecha al revés + tema + detalle + versión**.\n\nEjemplo: `2026-03-15_retiro-jovenes_afiche_v2.png`\n\nLa fecha al revés (año-mes-día) hace que los archivos se **ordenen solos**. Sin espacios raros ni nombres como «final-final-ahora-sí».",
    ),
    C(
      "Caso",
      "¿Cuál nombre de archivo sigue la regla?",
      "2026-03-15_retiro-jovenes_afiche_v2.png",
      ["afiche final-final ahora sí.png", "retiro 15-03-2026 (copia).png"],
      "Fecha al revés, tema, detalle y versión.",
    ),
    R(
      "Respaldo 3-2-1",
      "Tener **3** copias de lo importante, en **2** tipos de almacenamiento distintos (por ejemplo, la nube y un disco externo), y **1** de ellas fuera del templo.\n\nUn celular robado o un disco dañado no debe hacer perder el archivo de la congregación.",
    ),
    C(
      "Completa",
      "En la regla 3-2-1, el «1» se refiere a…",
      "una copia fuera del templo",
      ["una sola copia en total", "un solo disco"],
      "Así un daño en el templo no pierde todo.",
    ),
    R(
      "Colaboración",
      "Buenas prácticas:\n\n- Compartir con **permisos adecuados** (ver o editar).\n- Que la cuenta dueña sea **institucional**, no personal.\n- **Revisar los accesos** cuando alguien sale del equipo.",
    ),
    C(
      "Caso",
      "Un hermano guardaba todas las fotos en su celular personal y se mudó de ciudad. ¿Qué habría evitado el problema?",
      "Una carpeta institucional en la nube",
      ["Más fotos en su celular", "Cambiar el nombre de los archivos"],
      "El equipo perdió tres años de archivo.",
    ),
    R(
      "Para llevar",
      "Un archivo organizado es memoria del trabajo de Dios en la congregación. En la clase 4 conoceremos herramientas para trabajar mejor.\n\n**Antes de seguir:** ¿dónde están hoy las fotos del último evento de tu congregación? ¿Quién las tiene?",
    ),
  ),

  "Clase 4 · Herramientas y productividad": deck(
    R(
      "Herramientas gratuitas",
      "El equipo no necesita programas costosos para organizarse. Con herramientas gratuitas puede **planear, dividir tareas y trabajar al mismo tiempo** sobre el mismo archivo.",
    ),
    R(
      "Documentos, hojas y presentaciones",
      "Las suites en línea (Google Docs, Hojas de cálculo, Presentaciones, o Microsoft 365 en la web) permiten editar en equipo y ver el historial de cambios.\n\n- **Documento:** guiones y comunicados.\n- **Hoja de cálculo:** calendario de publicaciones e inventario.\n- **Presentación:** anuncios en pantalla.",
    ),
    C(
      "Clasifica",
      "Para llevar el calendario de publicaciones conviene…",
      "una hoja de cálculo compartida",
      ["una presentación", "un documento de texto cerrado"],
      "Columnas: fecha, red social, tema, responsable y estado.",
    ),
    R(
      "Calendarios y tareas",
      "Un calendario compartido evita choques de actividades. Las tareas deben tener **responsable y fecha**.\n\nRegla simple: **si no está en el calendario o en la lista de tareas, no existe.**",
    ),
    C(
      "Completa",
      "Según la regla de la clase, una tarea que no está en el calendario o en la lista…",
      "no existe",
      ["se hace sola", "es opcional siempre"],
      "Las tareas deben tener responsable y fecha.",
    ),
    R(
      "Trabajo colaborativo",
      "Comentar en lugar de reescribir el trabajo de otro, usar el **modo sugerencia**, asignar tareas con menciones y mantener **una sola versión** del archivo en la nube.",
    ),
    R(
      "Inteligencia artificial: uso responsable",
      "La IA puede ayudar a generar ideas, corregir, resumir o crear imágenes. Criterios:\n\n- **Revisar siempre** lo que produce: puede equivocarse o inventar datos y citas.\n- **Nunca** usarla para generar doctrina, versículos o testimonios: se verifican en la Biblia y en las fuentes oficiales.\n- **No subir** datos personales ni información confidencial.\n- **No presentar como real** una imagen o una voz generada por IA.\n- Respetar los **derechos de autor** y las condiciones de cada herramienta.",
    ),
    C(
      "Caso",
      "Pides a una IA un borrador de testimonio de una persona de tu congregación. ¿Qué dice la clase?",
      "No se usa para generar testimonios: se verifican con la persona y las fuentes",
      ["Se publica tal cual, la IA no se equivoca", "Se publica si queda bien escrito"],
      "Doctrina, versículos y testimonios no se generan con IA.",
    ),
    C(
      "Caso",
      "Quieres que una IA resuma un documento con datos personales de miembros. ¿Qué haces?",
      "No subir datos personales ni información confidencial",
      ["Subirlo completo para ahorrar tiempo", "Subirlo solo si es un PDF"],
      "La información confidencial no se sube.",
    ),
    R(
      "Para llevar",
      "Las herramientas son útiles cuando sirven al propósito. En la clase 5 aprenderemos a protegerlas.\n\n**Antes de seguir:** ¿cómo se reparten hoy las tareas en tu equipo? ¿Quedó algo sin hacer la última semana por falta de responsable?",
    ),
  ),

  "Clase 5 · Seguridad digital personal": deck(
    R(
      "Robos que se evitan",
      "Es frecuente que roben la página de una iglesia y la usen para pedir dinero o publicar contenido ofensivo. **La mayoría de esos robos se evitan con prácticas básicas.**",
    ),
    R(
      "Contraseñas",
      "Una contraseña segura es **larga** (al menos 12 caracteres), **única** para cada cuenta y difícil de adivinar.\n\nUna buena técnica es la **frase de contraseña**: varias palabras sin relación más números o símbolos. Un gestor de contraseñas ayuda a recordarlas.",
    ),
    C(
      "Completa",
      "Una contraseña segura debe ser…",
      "larga, única para cada cuenta y difícil de adivinar",
      ["corta y fácil de recordar", "la misma en todas las cuentas"],
      "Al menos 12 caracteres.",
    ),
    R(
      "Verificación en dos pasos",
      "Pide un **segundo código** (por aplicación o mensaje) además de la contraseña. Si roban la contraseña, **no basta para entrar**.",
    ),
    C(
      "Completa",
      "La verificación en dos pasos sirve porque, si roban la contraseña…",
      "no basta para entrar",
      ["se puede entrar igual", "se borra la cuenta"],
      "Se necesita el segundo código.",
    ),
    R(
      "Phishing",
      "Es un engaño para que entregues tus datos: mensajes que dicen «su página será eliminada, verifique aquí», falsos soportes, premios inexistentes.\n\n**Señales:** urgencia, enlaces raros, errores de ortografía, remitentes desconocidos.\n\n**Regla de oro:** nadie de soporte te pedirá tu contraseña ni el código de verificación.",
    ),
    C(
      "Caso",
      "Llega un mensaje: «Hemos detectado una infracción en su página. Si no verifica en 24 horas será eliminada», con un enlace extraño. ¿Qué haces?",
      "No abrir el enlace y revisar desde la aplicación oficial",
      ["Abrir el enlace para verificar", "Enviar la contraseña para que la revisen"],
      "Es phishing: urgencia y enlace extraño.",
    ),
    R(
      "Buenas prácticas",
      "- Contraseña única y larga en cada cuenta.\n- Verificación en dos pasos activada.\n- Correo y celular de recuperación actualizados.\n- Sistema y aplicaciones actualizados.\n- No compartir códigos de verificación con nadie.\n- Cerrar sesión en equipos ajenos.\n- Las páginas de la congregación tienen **al menos dos administradores** de confianza.",
    ),
    C(
      "Completa",
      "Una página de la congregación debe tener…",
      "al menos dos administradores de confianza",
      ["un solo administrador para no confundir", "la contraseña compartida por todo el equipo"],
      "Así no depende de una sola persona.",
    ),
    R(
      "Para llevar",
      "Ya sabes moverte en lo digital con criterio, organizar la información, trabajar en equipo y proteger las cuentas.\n\n**Antes de seguir:** ¿tienes activada la verificación en dos pasos en tu correo y tus redes?",
    ),
  ),
};
