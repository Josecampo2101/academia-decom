# BACKLOG: Escuela de Comunicaciones D34

Basado en `PRD.md` (aprobado el 22 de noviembre de 2026). Última actualización: 2 de diciembre de 2026 (Sprints 1B, 2, 3, 4, 5, 6, 7, 8, 9, 10 y 11).

**Cómo leerlo**

- Las tareas están **ordenadas por importancia y dependencia**: lo de arriba va primero.
- Cada tarea se puede terminar y probar por separado. La columna **Cómo lo pruebas** es lo que verás al terminar.
- 👤 = necesita tu tiempo o una decisión tuya. 🔒 = toca la base de datos o los permisos: **no la hago sin tu autorización**.
- ⚠ = tarea nueva que no estaba en la lista original y aparece por el tamaño del piloto.

**Cuenta regresiva:** 1 en curso · 29 por hacer (T21 y T22 cerradas, T33 cerrada, T04, T05, T34 y T38 parciales, T45 y T46 nuevas)  (1 de ellas bloqueada esperando tu decisión) · **la línea del MVP está al final de la tarea T42.**

---

## En curso

| # | Tarea | Quién | Cómo lo pruebas |
|---|---|---|---|
| T01 | Montar el trabajo ya hecho (commit único), abrir el Pull Request y revisar la vista previa en Vercel | Tú + yo | La vista previa abre con el menú compartido y todo lo anterior |

---

## Por hacer

### Hito 1: Base segura y entorno de pruebas

| # | Tarea | Quién | Cómo lo pruebas |
|---|---|---|---|
| T02 | Configurar `NEXT_PUBLIC_SITE_URL` y `TURNSTILE_EXPECTED_HOSTNAME` en Vercel (Production) | 👤 Tú | Un enlace de invitación nuevo sale con tu dominio |
| T03 | Supabase de **desarrollo** aislado, con una cuenta de prueba por rol y datos de ejemplo (2 distritos, 2 congregaciones cada uno) | 👤 Tú + yo | Entras con 7 cuentas y cada una ve su propio menú |
| T04 | 🟡 **Parcial.** Las **12 migraciones que estaban en Supabase y no en Git ya están en Git**, copiadas tal cual desde Supabase (solo lectura) y verificadas una por una con su huella MD5. **Falta:** (a) la migración de avatares: en Git está con versión 20261115193000 y en Supabase como 20261116020237 con **contenido distinto**; hay que compararlas y decidir cuál manda; (b) probar que recrear la base desde cero con todas las migraciones reproduce lo mismo (necesita la base de desarrollo, T03). No apliqué nada | 👤 Tú + yo | Recrear la base desde cero reproduce lo mismo |
| T05 | 🟡 **Parcial.** Pruebas automáticas de permisos: hecha la **auditoría de solo lectura** (`supabase/audits/permissions-audit.sql`, con prueba que impide que modifique algo). **Falta** lo principal: probar por rol que nadie ve lo ajeno; necesita una base de desarrollo aislada y reproducible (T03 + T04) | Yo | Corren en el CI y fallan si alguien debilita una regla |
| T06 | 🔒 Revisar, uno por uno, los avisos de seguridad del asesor de Supabase (28 funciones, 5 tablas sin políticas) | 👤 Tú + yo | Lista cerrada: cada aviso resuelto o justificado por escrito |
| T07 | 🔒 Registro de acciones críticas (reubicaciones, cambios de rol, aprobaciones, certificados) | Yo | Haces una reubicación y la ves en el registro, sin poder editarla |

### Hito 2: Ingreso y personas

| # | Tarea | Quién | Cómo lo pruebas |
|---|---|---|---|
| T08 | ⚠ 🔒 Solicitud de ingreso abierta: enlace reutilizable por congregación, con captcha | Yo | Dos personas piden ingreso con el mismo enlace desde su celular |
| T43 | ⚠ 🔒 Traslado entre distritos: hoy las matrículas del creyente quedan ligadas a los cursos del distrito anterior (decisión tuya: ¿se copian al nuevo distrito, se mantienen o se cierran?) | Tú decides, yo preparo | Un creyente trasladado de distrito sigue viendo su avance y su tutor correcto |
| T44 | ⚠ 🔒 Actividades: al publicar, solo se asignan a quienes ya están matriculados; **un estudiante que se matricula después no recibe la actividad** (la base solo crea asignaciones al publicar). Requiere un cambio en la base (automatizar la asignación al matricular) — necesita tu autorización | Tú autorizas, yo preparo | Un estudiante matriculado tarde ve las actividades ya publicadas de su curso |
| T45 | ⚠ 🔒 Reportes para coordinadores **de congregación**: la base solo deja leer matrículas y membresías a nivel distrito; un responsable local vería vacío. Requiere una política de lectura nueva (cambio en la base, necesita tu autorización) | Tú autorizas, yo preparo | El responsable de una congregación ve solo las cifras de la suya |
| T46 | 🔒 Higiene de permisos hallada en la auditoría: los visitantes sin sesión (`anon`) tienen permisos de tabla en `roles` y `academic_course_tutor_assignments` (hoy las reglas de fila los frenan, pero conviene revocarlos) y `roles` es legible sin iniciar sesión. Requiere cambio en la base: necesita tu autorización | Tú autorizas, yo preparo | La auditoría devuelve solo las excepciones justificadas |

### Hito 3: Ciclo académico (estudiante y tutor)

| # | Tarea | Quién | Cómo lo pruebas |
|---|---|---|---|
| T15 | 🟡 **Parcial.** Panel del tutor: ya lee datos reales de Supabase (cursos, estudiantes, entregas); falta confirmarlo con datos reales en Staging | Yo | El tutor ve solo lo asignado y las cifras coinciden |
| T16 | 🟡 **Parcial.** Bandeja de entregas: **ya era real** (corrijo mi nota anterior: la demo era otra pantalla, ya retirada). Falta la prueba de punta a punta con datos reales | Yo | El estudiante entrega y la entrega aparece en la bandeja del tutor |
| T17 | 🟡 **Parcial.** Calificar con rúbrica y pedir cambios: funciona; en el Sprint 2 se corrigió un fallo (el formulario arrastraba datos de la entrega anterior). Falta verlo con datos reales y que el estudiante vea la nota | Yo | El tutor califica y el estudiante ve nota y comentarios |
| T18 | ⏸ **Bloqueada, espera tu decisión.** Entrega fuera de plazo: hoy la base la rechaza ('Submission deadline has passed'); el PRD dice aceptarla y marcarla "tarde". Opción (a): cambiar el PRD a "no se aceptan envíos tardíos; el tutor reabre o prorroga". Opción (b): autorizar una migración 🔒 que la permita y la marque. La pantalla ya muestra el aviso y el mensaje claro para ambos casos | Tú decides, yo ejecuto | Según la opción: el tutor reabre y el estudiante entrega, o la entrega tardía aparece marcada |
| T19 | Reenviar tras cambios solicitados y ver el historial de intentos | Yo | Reenvías y se ven los intentos anteriores |

### Hito 4: Biblioteca y contenido

| # | Tarea | Quién | Cómo lo pruebas |
|---|---|---|---|
| T27 | 👤 Cargar el **contenido real** de los cursos del piloto | 👤 Tú / editor académico | Mi formación muestra lecciones reales, sin "contenido por configurar" |

### Hito 5: Reconocimientos, certificados y reportes

| # | Tarea | Quién | Cómo lo pruebas |
|---|---|---|---|
| T28 | 👤 Validar con la coordinación los criterios de insignias y niveles | 👤 Tú | Documento firmado o respuesta escrita de la coordinación |
| T29 | 🔒 Insignias guardadas con fecha de obtención (tabla, función, permisos y pruebas) | Yo | Una insignia ya obtenida sigue apareciendo aunque cambie el progreso |
| T30 | 👤 Definir el certificado: quién lo autoriza, diseño y firmas | 👤 Tú | Un ejemplo de certificado aprobado por ti |
| T31 | 🔒 Emisión de certificados: rol autorizado, código único y revocación | Yo | Se emite al aprobar un curso y puede revocarse |
| T32 | Página pública de verificación y PDF con código QR | Yo | Escaneas el QR y la página confirma el certificado |
| T34 | 🟡 **Parcial.** Reporte de uso semanal: hoy cuenta personas que enviaron entregas por semana; **falta medir quién entró** (requiere registrar ingresos: cambio en la base 🔒) | Yo | Ves cuántas personas activas hubo en la semana |

### Hito 6: Listo para el piloto

| # | Tarea | Quién | Cómo lo pruebas |
|---|---|---|---|
| T35 | 👤 Aviso y consentimiento de datos personales en el primer acceso (texto revisado por la parte jurídica de la IPUC) | 👤 Tú + yo | Una persona nueva debe aceptar antes de entrar |
| T36 | 👤 Copia de seguridad verificada y restauración de prueba | 👤 Tú | Restauras una copia y los datos vuelven completos |
| T37 | ⚠ Prueba de carga con unas 100 personas conectadas a la vez | Yo | Informe con tiempos de respuesta y sin errores |
| T38 | 🟡 **Parcial.** Ayuda: guías por rol ya hechas dentro de la plataforma (menú → Ayuda). **Falta tu parte:** definir el canal de soporte real (correo, WhatsApp o persona) para escribirlo en la guía; hoy dice «escribe a tu coordinación o a tu tutor» | 👤 Tú + yo | Una persona nueva resuelve una duda sin escribirte |
| T39 | 👤 Correos de acceso en español y con la marca | 👤 Tú + yo | Llega una invitación con texto y diseño correctos |
| T40 | 👤 Revisión con lector de pantalla real y celulares físicos | 👤 Tú | Lista de problemas encontrados o "sin hallazgos" |
| T41 | 👤 Ensayo con 5 personas reales y correcciones | Ambos | Las 5 completan su recorrido sin pedirte ayuda |
| T42 | 👤 Pasar a producción: variables, dominio, limpiar datos de prueba y abrir el piloto | 👤 Tú + yo | Se cumplen las 11 pruebas de "Cómo sé que está lista" del PRD |

---

## ═══ LÍNEA DEL MVP ═══

**El MVP llega hasta T42.** Es la versión más chica que cumple el PRD: ya la puede usar el piloto de más de 100
personas. Cuando se llegue aquí, se deja de agregar y se pone en manos de personas reales.

Después de la línea (no se hace antes, salvo que cambie el PRD): ampliar al resto del Distrito 34, ajustes con lo
que se aprenda del piloto y las cuatro cosas de "Por ahora no" del PRD.

---

## Terminado

Verificado en esta etapa de trabajo (con pruebas automáticas y un navegador real sobre datos simulados):

- Diseño completo: colores claro y oscuro, contraste, responsive en celular, páginas 404, de error y de carga.
- Login rediseñado y acceso único (`/conexion` lleva a `/`).
- Cabeceras de seguridad en toda la aplicación.
- Menú lateral y barra superior comunes a todas las páginas del panel, con cajón en el celular.
- Enlaces de invitación cortos y estables (`/invitacion/…`), con botones de WhatsApp y copiar mensaje.
- Reconocimientos del estudiante: 14 insignias, niveles y puntos calculados con su actividad real.
- Seguimiento del estudiante con datos reales (avance, pendientes, actividad reciente, próximos pasos).
- Biblioteca del estudiante con datos reales (búsqueda, filtros, lectura, enlaces y archivos).
- Accesibilidad: 0 violaciones en la auditoría automática; teclado completo.
- Calidad: 169 pruebas unitarias, formato verificado en cada cambio.
- **Sprint 1B:** (T20) la pantalla de entrega guarda una copia local de lo escrito (se ofrece restaurar o descartar), avisa con un mensaje claro si no hay internet y adjuntar un archivo ya no borra el texto sin guardar; además muestra el plazo ("Vence en N días" / "Plazo vencido hace…") y la marca "Entregada fuera de plazo". Verificado con pruebas automáticas y un navegador sobre datos simulados; **falta confirmarlo con datos reales en Staging (T41).**
- **Sprint 1B:** pantallas de demostración retiradas (aula de lección, práctica de evaluación, bandeja demo del tutor): ya nadie ve contenido de ejemplo como si fuera real.
- **Sprint 2 (tutor):** corregido un fallo al calificar (al pasar a la siguiente entrega el formulario conservaba los puntajes y la retroalimentación de la anterior); lógica del formulario con 6 pruebas; copia local de lo que el tutor escribe; marca "Fuera de plazo" en la bandeja; errores en español. Verificado con un navegador sobre datos simulados (19 comprobaciones, y la misma prueba falla con el código anterior). **T15–T17 siguen "parciales" hasta confirmarlas con datos reales.**
- **Sprint 3 (T23):** nueva vista para coordinadores y administradores, "Entregas sin revisar" (en el menú de administración): lista las entregas que esperan al tutor, resalta las de más de 7 días y avisa si el curso no tiene tutor. Solo lectura, sin cambios en la base (usa las políticas de lectura que ya existen en producción). Verificada con 12 comprobaciones en navegador sobre datos simulados y 4 pruebas nuevas; **falta confirmarla con datos reales (T41).** En el camino corregí un fallo propio: a quien no tenía permiso se le quedaba el spinner de carga.
- **Sprint 4 (calidad):** los errores técnicos (red caída, mensajes de la base en inglés) ya no llegan crudos a la pantalla en ninguna de las 18 pantallas que los mostraban (56 puntos); si la base devuelve algo sin traducción, sale un texto claro con un código corto para soporte. Regresión completa en navegador: 56 comprobaciones bien.
- **Sprint 5 (T12):** en "Matrículas" hay una sección nueva, "Matricular a varios a la vez": marcas estudiantes (o "seleccionar todos los visibles" tras filtrar), eliges el curso y un solo botón los matricula. Muestra antes qué pasará (nuevos / reactivados / ya activos / ya completaron) y no toca a quien ya está activo ni a quien completó el curso. Sin cambios en la base (usa la misma operación de la matrícula individual). Verificado con 14 comprobaciones en navegador (25 estudiantes, 23 matriculados en una sola petición, error de red conserva la selección) y 5 pruebas nuevas; **falta confirmarlo con datos reales (T41).**
- **Sprint 6 (T09, parcial):** en "Invitaciones", la lista de solicitudes ahora pone las pendientes primero (la más antigua arriba), tiene buscador (nombre, correo, WhatsApp, congregación; sin tildes) y avisa cuando la misma persona envió varias solicitudes (por correo). Verificado con 6 comprobaciones en navegador y 5 pruebas nuevas. **Límite:** las repetidas se marcan, no se fusionan en una sola (fusionarlas de verdad requiere cambio en la base de datos, 🔒 pendiente de tu autorización), y falta confirmarlo con datos reales (T41).
- **Sprint 7 (T11):** en "Congregaciones" ahora se busca por nombre o ciudad (sin tildes) y se filtra por estado (activas/inactivas), combinable con el filtro de distrito; si nada coincide sale "Ninguna congregación coincide" con botón "Quitar filtros" (antes decía, por error, que no había congregaciones registradas). La búsqueda de integrantes por nombre/congregación/teléfono ya existe en "Matrículas". Verificado con 8 comprobaciones en navegador y 5 pruebas nuevas; **falta confirmarlo con datos reales (T41).**
- **Sprint 8 (T10):** el perfil con nombre y WhatsApp ahora se exige en **todas** las pantallas del panel (antes solo al entrar a `/dashboard`; con un enlace directo se saltaba). El WhatsApp se valida de verdad (7 a 15 dígitos; letras como "abcdefgh" ya no pasan) y el nombre se guarda sin espacios repetidos. Verificado con 10 comprobaciones en navegador y 5 pruebas nuevas. **Foto privada (leído en producción, solo lectura):** el bucket `decom-profile-avatars` es privado, limita a 5 MB y a JPG/PNG/WebP, y sus 3 políticas (ver, subir, borrar) solo permiten operar en la carpeta de la propia persona; nadie más ve la foto de otro, ni siquiera un coordinador. Falta probarlo con dos usuarios reales (T41).
- **Sprint 9 (T13):** en "Asignación de tutores" aparece el aviso "N cursos publicados no tienen tutor" (con botones para ir directo a cada uno), el selector muestra cuántos tutores tiene cada curso y una asignación revocada ya no cuenta como cobertura. **Leído en producción (solo lectura):** la base protege la tabla con un índice que impide duplicar un tutor activo en un curso, RLS (solo quien administra el distrito asigna o revoca), solo acepta tutores activos del distrito, y un disparador protege el historial. Verificado con 10 comprobaciones en navegador (asignar, revocar, historial) y 3 pruebas nuevas; **falta confirmar con datos reales y con una cuenta de tutor que solo ve sus cursos (T41).**
- **Sprint 10 (T14):** en "Reubicaciones" un coordinador de distrito ahora solo ve como destino congregaciones de su distrito (antes veía otras y el error llegaba después); la confirmación explica qué se conserva (cuenta, matrículas, entregas y calificaciones), avisa si tiene responsabilidades en áreas (quedan pendientes de revisión) y si cambia de distrito; el éxito dice "X fue trasladado de A a B" en vez de mostrar un número interno; y los mensajes en español que ya trae la base ("Solo se pueden trasladar membresías activas…") se muestran completos en vez de "(código P0001)". **Leído en producción (solo lectura):** `transfer_membership` mueve la misma membresía (no crea otra, por eso el avance se conserva), guarda origen, destino, quién y cuándo, y deja las asignaciones a áreas pendientes de revisión. Verificado con 10 comprobaciones en navegador y 8 pruebas nuevas; **falta confirmarlo con datos reales (T41).** Hallazgo nuevo: T43 (traslado entre distritos).
- **Sprint 11 (T24 y T25):** la administración de la biblioteca era **una maqueta** (recursos escritos a mano en el código; nada se guardaba al recargar). Ahora trabaja con la base real (tablas y almacenamiento privado que ya existían, leídos en solo lectura): crear recursos como borrador (enlace, texto o archivo de hasta 50 MB con tipos permitidos), crear categorías, editar borradores, **publicar**, **nueva versión** (lo publicado no se modifica, así lo exige la base), **archivar**, eliminar borradores y abrir archivos con enlace temporal. Los mensajes de las reglas de la base salen en español. Verificado con 20 comprobaciones en navegador (con un simulador que imita esas reglas) y 10 pruebas nuevas; **falta confirmarlo con datos reales (T41).** Nota: al publicar una versión nueva, la anterior sigue publicada hasta que la archives; si prefieres que se archive sola, dímelo (se puede hacer en pantalla, sin tocar la base).
- **Sprint 12 (T26):** el catálogo (programas, cursos, módulos, lecciones) **ya guardaba en la base real y usaba la publicación oficial** (no es maqueta). Se corrigió que los errores de las reglas de publicación/edición salían en inglés o se ocultaban: ahora salen en español. El botón «Publicar» del curso se desactiva y explica qué falta (publicar antes un módulo y una lección con contenido, como exige la base). **No verificado en navegador** con simulador (solo pruebas unitarias, 143) ni con datos reales (T41);  **Actividades** (también reales, no maqueta): errores de las reglas de la base ahora en español; si al editar un borrador falla el guardado de la rúbrica, se restaura la rúbrica anterior (antes se perdía); y el aviso de publicación ahora dice a cuántas matrículas se asignó y que quienes se matriculen después no la reciben (hallazgo T44). Rúbrica, publicación jerárquica y archivo coinciden con las reglas de la base. Falta confirmarlo con datos reales (T41) y con el preview (variables de Vercel).
- **Sprint 13 (T33, y T34 en parte):** pantalla nueva **Reportes** (menú de administración, para administración nacional y coordinadores de distrito y de área): tabla por congregación (miembros activos, personas matriculadas, matrículas activas y completadas, % completado, entregas por revisar, con cambios pedidos y calificadas), tarjetas de totales, descarga a Excel/CSV y actividad semanal de las últimas 8 semanas. Solo lee; cuenta únicamente lo que la base deja ver a cada persona, y lo que no se puede ubicar en una congregación se informa aparte, sin sumarlo. Verificado con 7 comprobaciones en navegador (coordinador) y 1 (tutor bloqueado) y 5 pruebas nuevas; **falta confirmarlo con datos reales (T41).** Límites: la «actividad semanal» cuenta quién envió entregas, no quién entró (T34); y un responsable de congregación hoy vería vacío por las reglas de la base (T45).
- **Sprint 14 (T05 en parte):** auditoría de permisos de **solo lectura** que se puede pegar en el editor SQL de Supabase (revisa tablas sin protección por filas, políticas abiertas a visitantes, funciones sin ruta de búsqueda fija, etc.). La corrí contra producción: **no hay tablas sin protección, ni funciones inseguras**; hallazgos menores: 5 tablas con protección y sin políticas (solo las usan funciones internas, es lo esperado), el catálogo `roles` legible sin sesión y permisos de tabla innecesarios para visitantes en 2 tablas (T46). Dos pruebas nuevas garantizan que el archivo no pueda modificar la base.
- **Sprint 15 (T38 en parte):** pantalla **Ayuda** (enlace fijo en el menú, para todos) con preguntas y respuestas cortas según el rol: estudiante, tutor, coordinación, administración/editores y dudas generales de acceso. Solo describe lo que la plataforma ya hace; no inventa correos ni teléfonos (hay una prueba que lo impide). Verificada en navegador (4 comprobaciones) y con 3 pruebas nuevas.
- **Sprint 16 (T04 en parte):** recuperé del historial de Supabase (solo lectura) las **12 migraciones que no estaban en Git** y las guardé en `supabase/migrations/`, con la huella MD5 de cada una igual a la de Supabase. Así el repositorio ya describe todo lo aplicado salvo la diferencia de avatares. Hallazgo importante para T21/T22: **la base ya tiene el motor de evaluaciones** (iniciar intento con tiempo límite, entregar, calificar, claves de respuesta en esquema privado, publicar evaluación); falta revisar qué parte de la pantalla ya lo usa. 3 pruebas nuevas protegen nombres y versiones únicas.
- **Sprint 17 (T21 y T22):** hallazgo crítico: la pantalla del examen llamaba a la base con un dato distinto al que ella espera, así que **ningún estudiante podía entregar un examen**. Reescribí el flujo: «Antes de comenzar», botón para iniciar el intento (corre el tiempo en el servidor), cronómetro, retomar un intento abierto, entrega con el intento correcto y resultados (aprobado, en revisión del tutor, vencido, sin intentos). Mensajes en español para cada error del examen. Regeneré los tipos oficiales de la base. Las respuestas correctas nunca llegan al navegador. Revisé que crear pregunta, publicar y revisión manual del tutor coinciden con las funciones reales de la base (solo lectura). Probado en navegador con una base simulada (10 de 10) y con pruebas unitarias; **falta probarlo con datos reales en la vista previa**.
- Documentación: menú compartido, conexión de datos, propuesta de insignias, pruebas automatizadas, verificación manual.

**Existía antes de este trabajo** (no lo vi funcionando con datos reales; por eso hay tareas de verificación arriba):
inicio de sesión con Supabase, roles y rutas protegidas, invitaciones individuales y su aprobación, congregaciones,
matrículas, reubicación de creyentes, catálogo académico, actividades y evaluaciones con calificación del tutor.
