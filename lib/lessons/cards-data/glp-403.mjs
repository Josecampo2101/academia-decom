// GLP-403 · Protección, privacidad y gestión de riesgos.
import { C, O, R, deck } from "../card-helpers.mjs";

export const GLP_403 = {
  "Clase 1 · Seguridad de cuentas y dispositivos": deck(
    R(
      "Blanco frecuente",
      "Las páginas de iglesias son blanco frecuente de **suplantación**: perfiles falsos que piden ofrendas, mensajes que fingen ser de la plataforma y robos de cuentas para publicar contenido ajeno.",
    ),
    R(
      "Contraseñas y verificación en dos pasos",
      "Contraseñas únicas por cuenta, largas, en un **gestor de contraseñas** y nunca compartidas por chat ni escritas en documentos. Se cambian cuando un servidor deja el equipo.\n\nLa verificación en dos pasos va activa en todas las cuentas institucionales, preferiblemente con **aplicación autenticadora**. Los códigos de recuperación se guardan en lugar seguro bajo custodia del líder con aval del pastor.",
    ),
    C(
      "Caso",
      "Un servidor deja el equipo. ¿Qué se hace con las contraseñas?",
      "Se cambian",
      ["Se dejan igual por comodidad", "Se le piden por chat al nuevo servidor"],
      "Es parte de la gestión de accesos.",
    ),
    R(
      "Privilegio mínimo",
      "Al menos **dos administradores institucionales** por cuenta; los demás con el **rol mínimo necesario** (editor, moderador). Revisión trimestral de quién tiene acceso. La clave de transmisión se trata como contraseña (POI-305).",
    ),
    C(
      "Clasifica",
      "Un servidor que solo publica contenido debe tener el rol de…",
      "editor, el mínimo necesario",
      ["administrador, por si acaso", "propietario único"],
      "Privilegio mínimo.",
    ),
    R(
      "Suplantación y fraude",
      "Señales: mensajes urgentes que dicen ser de la plataforma, enlaces sospechosos, perfiles que imitan a la iglesia o al pastor pidiendo dinero.\n\nNunca se ingresan credenciales desde enlaces recibidos; se denuncian los perfiles falsos y se advierte a la congregación por los canales oficiales que **la iglesia no pide dinero por mensajes privados**.",
    ),
    C(
      "Caso",
      "Aparece un perfil falso con el nombre del pastor pidiendo una ofrenda urgente por mensaje privado. ¿Qué haces?",
      "Denunciarlo, advertir por canales oficiales e informar al pastor",
      ["Enviar la ofrenda para comprobar", "Ignorarlo"],
      "Se protege a la congregación.",
    ),
    R(
      "Respuesta ante un acceso indebido",
      "1. Intentar recuperar la cuenta por el proceso oficial.\n2. Cambiar contraseñas y cerrar sesiones abiertas.\n3. Revisar y retirar administradores desconocidos.\n4. Informar al pastor y al DECOM.\n5. Avisar a la congregación si hubo publicaciones fraudulentas.\n6. Registrar el incidente y las lecciones.",
    ),
    O(
      "Ordena los tres primeros pasos ante un acceso indebido.",
      [
        "Intentar recuperar la cuenta",
        "Cambiar contraseñas y cerrar sesiones",
        "Retirar administradores desconocidos",
      ],
      "Primero se recupera, luego se asegura y se limpia.",
    ),
    R(
      "Para llevar",
      "Dispositivos del ministerio: bloqueo de pantalla, sistema actualizado, sesiones cerradas al terminar y **sin cuentas personales mezcladas**. En la clase 2 protegeremos la información de las personas.\n\n**Antes de seguir:** revisa si todas las cuentas tienen verificación en dos pasos y al menos dos administradores institucionales.",
    ),
  ),

  "Clase 2 · Privacidad institucional y de terceros": deck(
    R(
      "Del permiso a la política",
      "En FDC-106 aprendiste a pedir permiso antes de publicar. Como líder, debes convertir ese principio **en una política para todo el equipo**.",
    ),
    R(
      "Marco de referencia",
      "En Colombia, la protección de datos personales se rige principalmente por la **Ley 1581 de 2012**. Exige autorización previa e informada y da especial protección a los datos sensibles (creencias religiosas, salud) y a los de niños, niñas y adolescentes.\n\nEste resumen es orientativo y debe confirmarse con asesoría jurídica.",
    ),
    C(
      "Completa",
      "La protección de datos personales en Colombia se rige principalmente por la…",
      "Ley 1581 de 2012",
      ["Ley 23 de 1982", "Ley 1098 de 2006"],
      "Las otras dos tratan derechos de autor y niñez.",
    ),
    R(
      "Datos que no se publican",
      "Números de teléfono, direcciones, documentos de identidad, datos de salud y **peticiones de oración personales**, situaciones familiares, listas de miembros y datos de ofrendas o diezmos.",
    ),
    C(
      "Caso",
      "Una hermana comparte en el culto una petición por su enfermedad. ¿Qué hace el equipo con los cortes para redes?",
      "No la incluye ni menciona su nombre",
      ["La publica porque es edificante", "La publica con su nombre completo"],
      "Los datos de salud no se publican.",
    ),
    R(
      "Autorización de imagen y retiro",
      "Formato escrito con: nombre, finalidad, medios donde se publicará, vigencia y **derecho a retirar** la autorización. Para menores, firma de padres o representantes. En los cultos, un aviso visible de que se transmite y fotografía, y una zona fuera de cámara.\n\nSi alguien pide retirar una foto o video, se atiende **con prontitud y respeto, sin discusión**, y se registra.",
    ),
    C(
      "Caso",
      "Una persona pide que retires una foto suya. ¿Qué haces?",
      "La retiras con prontitud y respeto, sin discutir, y lo registras",
      ["Le explicas por qué no se puede", "La dejas hasta que pase el tiempo"],
      "Es su derecho.",
    ),
    R(
      "Información institucional",
      "No se publican asuntos administrativos, disciplinarios o pastorales internos, ni documentos de uso interno, **sin autorización**. Los comunicados oficiales se publican sin modificaciones.\n\n**Antes de seguir:** revisa las últimas veinte publicaciones de tu congregación y señala si alguna expone datos personales.",
    ),
  ),

  "Clase 3 · Derechos de autor y licencias": deck(
    R(
      "Un asunto de integridad",
      "Usar una canción comercial de fondo puede silenciar el audio, bloquear la publicación o generar un aviso contra la cuenta. Además, respetar el trabajo ajeno es un asunto de integridad (Éxodo 20:15).",
    ),
    R(
      "Conceptos básicos",
      "El autor tiene derechos **morales** (reconocimiento) y **patrimoniales** (uso y explotación). En Colombia rigen, entre otras, la Ley 23 de 1982 y la Decisión Andina 351 de 1993 (referencia orientativa por confirmar con asesoría jurídica).\n\n**Que algo esté en internet no significa que sea libre.**",
    ),
    C(
      "Completa",
      "Que una imagen esté en internet significa que…",
      "no necesariamente es libre de usar",
      ["es siempre libre", "es de dominio público"],
      "Hay que revisar la licencia.",
    ),
    R(
      "Tipos de licencia",
      "- **Todos los derechos reservados:** nada sin permiso.\n- **Creative Commons:** según la variante (BY, NC, ND, SA); leer condiciones y dar crédito.\n- **Libre de regalías:** uso según términos; revisar si permite redes y transmisiones.\n- **Dominio público:** uso libre; verificar que realmente lo sea.",
    ),
    C(
      "Clasifica",
      "Una licencia que exige leer las condiciones y dar crédito, según la variante, es…",
      "Creative Commons",
      ["Todos los derechos reservados", "Dominio público"],
      "BY, NC, ND y SA son variantes.",
    ),
    R(
      "Música, imágenes y tipografías",
      "Las plataformas detectan grabaciones comerciales automáticamente. Para videos se prefieren **bibliotecas de audio con licencia clara**. Imágenes: bancos con licencia explícita o fotos propias. Tipografías con licencia de uso comercial o abierta (por ejemplo, Google Fonts).\n\nSe guarda un **registro de la fuente y la licencia** de cada recurso usado.",
    ),
    C(
      "Caso",
      "Un video de aniversario usa una canción comercial y la plataforma silencia el audio. ¿Qué haces?",
      "Reemplazarla por una pista de una biblioteca libre y registrar la licencia",
      ["Subirlo de nuevo igual", "Ignorar el aviso"],
      "Se corrige y se documenta.",
    ),
    R(
      "Reclamos",
      "Si llega un reclamo de derechos, **no se ignora**: se revisa, se retira o se reemplaza el contenido y, si se tiene la licencia, se presenta el soporte por el procedimiento de la plataforma.\n\n**Antes de seguir:** revisa los recursos (música, fotos, tipografías) de tres piezas recientes y anota su licencia.",
    ),
  ),

  "Clase 4 · Protección de menores y personas vulnerables": deck(
    R(
      "Parte del cuidado pastoral",
      "Jesús dijo: «Dejad a los niños venir a mí» (Marcos 10:14) y advirtió con severidad contra quien haga tropezar a uno de estos pequeños (Mateo 18:6). **Proteger a los niños es parte del cuidado pastoral.**",
    ),
    R(
      "Marco de referencia",
      "El Código de la Infancia y la Adolescencia (**Ley 1098 de 2006**) establece el interés superior de los niños y la prevalencia de sus derechos, incluidos la intimidad y la propia imagen; la Ley 1581 de 2012 protege especialmente sus datos. Referencia orientativa, por confirmar con asesoría jurídica.",
    ),
    R(
      "Reglas de publicación",
      "Autorización escrita de padres o representantes. **Nunca** nombre completo, colegio, barrio ni ubicación en tiempo real junto con la imagen. Preferir planos de grupo o de espaldas. Nunca imágenes en ropa inadecuada, en situaciones vergonzosas o de llanto. No etiquetar a menores.",
    ),
    C(
      "Caso",
      "Programa infantil: ¿qué se publica para redes?",
      "Manos haciendo manualidades y una foto de grupo de espaldas, de niños con autorización y sin nombres",
      ["Fotos de caras con nombre completo y colegio", "Un niño llorando para mostrar emoción"],
      "Se protege su identidad y su dignidad.",
    ),
    C(
      "Clasifica",
      "¿Qué dato NO debe aparecer junto a la imagen de un menor?",
      "Su nombre completo, colegio o ubicación en tiempo real",
      ["Que es parte del programa infantil", "Una foto de grupo de espaldas"],
      "Esos datos permitirían ubicarlo.",
    ),
    R(
      "Interacción y vulnerables",
      "Los servidores **no mantienen conversaciones privadas con menores** por redes o mensajería; la comunicación va por grupos oficiales con adultos responsables o a través de los padres. Los menores del equipo sirven con supervisión de adultos (GLP-401).\n\nEl mismo cuidado se aplica a personas enfermas, con discapacidad, en duelo, en crisis o beneficiarias de ayudas: dignidad, autorización y ninguna exhibición de su necesidad (POI-306).",
    ),
    C(
      "Caso",
      "Un menor del equipo te escribe por mensaje privado. ¿Cómo debe ser la comunicación?",
      "Por grupos oficiales con adultos responsables o a través de los padres",
      ["Por chat privado y en secreto", "Solo por redes sociales personales"],
      "Es una norma de protección.",
    ),
    R(
      "Ante una situación de riesgo",
      "Si un servidor detecta contenido, mensajes o conductas que pongan en riesgo a un menor: **no investiga por su cuenta ni lo difunde**; preserva la evidencia sin reenviarla, informa de inmediato al pastor y se siguen las rutas de la Iglesia y la ley (incluidas autoridades como el ICBF o la Policía de Infancia y Adolescencia).",
    ),
    C(
      "Caso",
      "Detectas mensajes que ponen en riesgo a un menor. ¿Qué haces?",
      "Preservas la evidencia sin reenviarla e informas de inmediato al pastor",
      ["Reenvías las capturas al grupo", "Investigas por tu cuenta"],
      "Se siguen las rutas de la Iglesia y la ley.",
    ),
    R(
      "Para llevar",
      "Proteger a los pequeños es innegociable. En la clase 5 aprenderemos a responder a las crisis.\n\n**Antes de seguir:** revisa las publicaciones de tu congregación del último trimestre donde aparezcan menores.",
    ),
  ),

  "Clase 5 · Gestión de crisis de comunicación": deck(
    R(
      "Las primeras horas",
      "Una publicación equivocada, una transmisión que muestra algo indebido, un rumor viral o un hecho grave: en una crisis, **lo que se dice (y lo que no) en las primeras horas importa mucho**.",
    ),
    R(
      "Niveles de incidente",
      "- **Bajo** (error de dato en una pieza): decide el líder de comunicaciones; se corrige.\n- **Medio** (comentarios ofensivos masivos, perfil falso): el líder con el pastor.\n- **Alto** (hecho grave, tema legal, medios externos): pastor y autoridades distritales; se informa al DECOM.",
    ),
    C(
      "Clasifica",
      "Un error de dato en una pieza es un incidente de nivel…",
      "bajo",
      ["medio", "alto"],
      "El líder lo corrige.",
    ),
    C(
      "Clasifica",
      "Un hecho grave que atrae a medios externos es de nivel…",
      "alto",
      ["bajo", "medio"],
      "Lo deciden el pastor y las autoridades distritales.",
    ),
    R(
      "Comité y vocero",
      "El comité lo forman el pastor, el líder de comunicaciones y quien designe la Iglesia. Hay **un único vocero autorizado**; el equipo no opina públicamente.",
    ),
    C(
      "Caso",
      "Estalla una crisis y varios integrantes quieren opinar en sus redes. ¿Qué indica la clase?",
      "Solo habla el vocero autorizado",
      ["Cada uno responde como pueda", "Todos publican su versión"],
      "Un único vocero.",
    ),
    R(
      "Principios de respuesta",
      "**Verificar antes de hablar**; veracidad; prudencia; respeto por las personas y por los procesos internos y legales. No especular, no culpar, **no borrar evidencias ni ocultar errores propios**. Si hubo un error del ministerio, se reconoce y se corrige.",
    ),
    C(
      "Caso",
      "Durante la transmisión se ve por error la pantalla con un chat privado. ¿Qué haces?",
      "Cambiar a la escena de espera, informar al pastor, recortar el segmento y ajustar la lista de comprobación",
      ["Seguir como si nada", "Culpar a quien operaba"],
      "Se corrige, se informa y se aprende.",
    ),
    R(
      "Para llevar",
      "Una crisis bien manejada puede fortalecer la confianza. En la clase 6 integraremos todo en un plan de riesgos.\n\n**Antes de seguir:** recuerda un incidente reciente en redes de tu congregación y analiza cómo se manejó.",
    ),
  ),

  "Clase 6 · Protocolos y plan de gestión de riesgos": deck(
    R(
      "Un hábito, no un documento",
      "Los protocolos solo funcionan si el equipo los conoce y los practica. **La gestión de riesgos es un hábito, no un documento guardado.**",
    ),
    R(
      "Identificar riesgos",
      "Por categorías: seguridad digital, privacidad, derechos de autor, protección de menores, reputación y crisis, técnicos (fallas en vivo, pérdida de archivos) y personas (desgaste, salida de un servidor clave).",
    ),
    R(
      "Valoración",
      "**Probabilidad (1 a 3) × impacto (1 a 3).** Los riesgos con puntaje **6 o 9** son prioritarios.",
    ),
    C(
      "Completa",
      "Un robo de cuenta con probabilidad 2 e impacto 3 tiene un puntaje de…",
      "6",
      ["3", "5", "9"],
      "2 × 3 = 6, prioritario.",
    ),
    C(
      "Caso",
      "Pérdida del archivo: probabilidad 1, impacto 3. ¿Es prioritario?",
      "No: el puntaje es 3, aunque se mantiene el respaldo 3-2-1",
      ["Sí, con puntaje 9", "Sí, con puntaje 6"],
      "Solo 6 o 9 son prioritarios.",
    ),
    R(
      "Controles y responsables",
      "Para cada riesgo: **control preventivo, respuesta si ocurre y responsable**.\n\nEjemplo: robo de cuenta → verificación en dos pasos y dos administradores; respuesta: protocolo de acceso indebido; responsable: el líder.",
    ),
    C(
      "Clasifica",
      "«Verificación en dos pasos» frente a un robo de cuenta es un…",
      "control preventivo",
      ["respuesta si ocurre", "riesgo"],
      "Evita que ocurra.",
    ),
    R(
      "Simulacros y revisión",
      "Inducción a todo servidor nuevo, repaso semestral y **un simulacro anual** (una crisis ficticia o un acceso indebido). El plan se revisa cada año o después de cualquier incidente importante y se reporta al pastor.",
    ),
    C(
      "Caso",
      "Tras un simulacro de robo de cuenta, nadie sabía dónde estaban los códigos de recuperación. ¿Qué se hace?",
      "Se corrige el protocolo",
      ["Se guarda el resultado sin cambios", "Se borra el simulacro"],
      "Para eso sirven los simulacros.",
    ),
    R(
      "Para llevar",
      "Ya puedes proteger personas, cuentas, contenidos y la reputación del ministerio.\n\n**Antes de seguir:** haz una lluvia de riesgos con tu equipo.",
    ),
  ),
};
