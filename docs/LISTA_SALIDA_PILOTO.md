# Lista de salida al piloto (T42) · Escuela de Comunicadores D34

Estado al **5 de diciembre de 2026**, contra las 11 pruebas de «Cómo sé que está lista» del PRD (sección 8).
Cada una dice qué hay **probado**, dónde, y qué falta. Estados: ✅ terminado · 🟡 parcial · ⏳ pendiente · ❔ no verificado.

## Las 11 pruebas del PRD

| #   | Prueba del PRD                                                      | Estado | Evidencia y qué falta                                                                                                                                                                                                                                                                                                            |
| --- | ------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Persona nueva pide ingreso, coordinador aprueba, completa su perfil | 🟡     | Probado en Staging: aprobar y rechazar solicitudes, crear y revocar enlaces, activar cuenta con solicitud aprobada, perfil obligatorio (T10). En producción (5 dic) el enlace corto `/i/...` abre el formulario, pasa el anti-robots (Turnstile) y la solicitud queda recibida. **Falta:** ver el correo de aprobación («Activar mi cuenta») y hacer el recorrido completo desde un celular real.         |
| 2   | Estudiante entrega, tutor califica con comentarios, estudiante ve   | ✅     | Probado de punta a punta en Staging (entrega, ajustes, reenvío, calificación, ver nota y comentario; también archivo adjunto y evaluación con intentos). **Falta solo** repetirlo una vez a mano en producción (prueba de humo).                                                                                                  |
| 3   | Un tutor solo ve a sus estudiantes y cursos asignados               | ✅     | Pruebas automáticas de permisos en cada cambio (`supabase/tests/permissions.sql`, 42 comprobaciones con tutores, estudiantes, editor y coordinadores), más el recorrido del tutor en pantallas.                                                                                                                                  |
| 4   | Un coordinador de una congregación no ve datos de otra              | ✅     | Probado en la base (`supabase/tests/permissions.sql`, 59 comprobaciones): el responsable local de una congregación **no ve** las membresías ni las matrículas de otra congregación **del mismo distrito**; un estudiante tampoco; el coordinador de distrito sí ve ambas. **Matiz:** el coordinador de área tiene el alcance de todo el distrito por decisión T47. |
| 5   | Un coordinador reubica a un creyente y queda un registro            | ➖     | **Retirada:** el 3 de diciembre se decidió quitar los traslados (pantalla y base de datos, ya aplicado en producción). El PRD está fuera de este repositorio: allí hay que quitar esta prueba. El registro de acciones críticas sigue funcionando para roles y solicitudes.                                                                                  |
| 6   | El administrador publica un recurso y un estudiante lo abre         | ✅     | Probado en Staging de punta a punta: el editor académico crea el recurso en la pantalla de administración, queda en borrador, lo publica y el estudiante lo abre en su biblioteca (además de borradores ocultos, búsqueda y recursos de otro curso). |
| 7   | Se emite un certificado y alguien lo verifica con su código         | ✅     | Probado en Staging: emitir, ver, descargar PDF, verificar con código (página pública) y revocar. **Provisional:** diseño y firmas (T30) y si la verificación pública muestra nombre completo o abreviado (T53).                                                                                                                  |
| 8   | Los reportes muestran cifras que coinciden con los datos reales     | ✅     | Probado en Staging: una prueba de navegador compara cada fila y las tarjetas de Reportes con un conteo SQL independiente. **Falta solo** que revises 2 o 3 congregaciones reales a mano cuando haya datos del piloto. |
| 9   | Con ~100 personas a la vez no hay lentitud notable                  | 🟡     | Prueba de carga repetida el 4 dic 2026 contra Staging (`staging-carga.yml`, plan gratuito, 100 estudiantes simulados). **Uso realista** (100 estudiantes, una visita completa cada 10 s): mediana 158 ms, p95 4,8 s, máximo 6,2 s, 0 fallidas. **Ráfaga continua** (todos sin pausa): en una corrida 100 simultáneos terminaron sin fallos pero con mediana de 8,7 s; en la otra, algunos no consiguieron conexión en 60 s (`ECHECKOUTTIMEOUT`, límite de 60 conexiones). Con 20 y 50 simultáneos la primera visita de cada uno tardó 20 a 50 s (conexiones en frío), así que esa parte de la prueba no es concluyente. **Causa del techo:** dos consultas del estudiante (actividades asignadas y lecciones del curso) tardan ~85 ms cada una con datos diminutos porque las políticas de seguridad ejecutan una función por fila; sirven unas 8 visitas completas por segundo. **Después de la prueba:** las dos políticas se optimizaron (migraciones 18 y 19, aplicadas en producción el 4 dic) y el catálogo se guarda en caché. **Falta:** repetir la prueba de carga con esos cambios (no se ha repetido) y abrir de forma escalonada (20 a 30 personas primero). |
| 10  | Se restauró una copia de seguridad de prueba y los datos volvieron  | ✅     | Hecha el 4 dic 2026 con el flujo `restaurar-prueba.yml`: 0 errores, 79 de 79 tablas y 3065 de 3065 filas, idéntico a producción. Se repite cada domingo. No cubre los archivos de Storage. |
| 11  | Todo se ve bien en celular y computador, en claro y oscuro          | 🟡     | Hecho: revisión automática de accesibilidad (axe) en 4 roles, escritorio y celular, claro y oscuro (96 pantallas, 0 hallazgos graves) y revisión de desbordes en celular. **Falta:** prueba con lector de pantalla real y celulares físicos (T40, tuya). |

**Resumen:** 6 terminadas (2, 3, 4, 6, 7, 8) · 3 parciales (1, 9, 11) · 1 pendiente (10) · 1 retirada (5).

## Cosas que bloquean la apertura y dependen de una decisión o dato tuyo

| Tema                                                  | Qué necesito                                                                                      |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| T35 consentimiento de datos                           | ✅ Resuelto: texto aprobado por jurídica, aviso en producción, la aceptación se guarda al crear el usuario (migración 22) y la exigencia está encendida |
| T38 soporte                                           | Canal real de ayuda (correo, WhatsApp o persona) para escribirlo en la guía                       |
| T30 y T53 certificado                                 | Diseño y firmas finales; si la verificación muestra el nombre completo                            |
| T51 capacidad de la base de datos                     | Seguimos en el plan gratuito: abrir escalonado (20 a 30 personas) y optimizar 2 políticas (prueba 9) |
| T27 contenido de los cursos                           | Entregar el contenido (vas por asignatura, empezando por el Nivel I, FDC-101)                     |
| Decisiones abiertas del PRD (sección 10)              | Fecha de inicio, congregaciones, quién da soporte, cuántos cursos al arrancar, metas numéricas    |

## Guion del día de apertura

Orden sugerido; cada paso lo marcas al terminar.

1. **Copia de seguridad:** ejecutar el respaldo a mano, confirmar que se generó y restaurarlo con el flujo de prueba de restauración (prueba 10, ya hecha).
2. **Variables de Vercel (producción):** confirmar `CRON_SECRET`, `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `SUPABASE_SECRET_KEY`, `APP_URL`, `NEXT_PUBLIC_SITE_URL`, `TURNSTILE_EXPECTED_HOSTNAME`, `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`. Desde el 5 dic las tres primeras apuntan a `escuela-comunicadores-d34.vercel.app`. Redesplegar si cambió alguna.
3. **Rotar `CRON_SECRET`** en Vercel y en los secretos de GitHub a la vez, y probar el cron a mano.
4. **Supabase Auth:** SMTP propio y plantillas en español; revisar que el Site URL sea `https://escuela-comunicadores-d34.vercel.app` y que `/activar` esté entre las URL de redirección permitidas.
5. **Limpiar datos de prueba en producción:** revisar con una consulta de solo lectura qué cuentas y registros de prueba quedan antes de borrar nada; el borrado lo hago solo con tu orden expresa.
6. **Contenido real publicado:** al menos el curso del Nivel I con lecciones, actividades y tutor asignado.
7. **Prueba de humo en producción** con cuentas reales de cada rol: pedir ingreso, aprobar, entregar, calificar, abrir un recurso, emitir y verificar un certificado.
8. **Confirmar canal de soporte** escrito en la Ayuda y a quién se avisa si algo falla.
9. **Abrir:** enviar los enlaces de invitación a las congregaciones del Distrito 34 y vigilar Reportes y el registro de acciones los primeros días.
10. **Después de abrir:** el informe diario de la mañana y de la noche sigue activo; revisar errores en Vercel cada día de la primera semana.

## Qué queda por cerrar

- Prueba 1: ver el correo de aprobación real y el recorrido desde un celular (tuyo).
- Prueba 9: repetir la carga con las políticas ya optimizadas y abrir de forma escalonada.
- Hecho el 5 dic: cambio de nombre, dirección nueva (la vieja redirige) y aviso de datos con aceptación al crear el usuario.
- Resueltos (ya no bloquean): T36 copia de seguridad cifrada cada 12 horas y T39 correos de acceso propios en español.
- Prueba 11: lector de pantalla real y celulares físicos (T40, tuyo).
