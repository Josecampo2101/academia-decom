# Lista de salida al piloto (T42)

Estado al **3 de diciembre de 2026**, contra las 11 pruebas de «Cómo sé que está lista» del PRD (sección 8).
Cada una dice qué hay **probado**, dónde, y qué falta. Estados: ✅ terminado · 🟡 parcial · ⏳ pendiente · ❔ no verificado.

## Las 11 pruebas del PRD

| #   | Prueba del PRD                                                      | Estado | Evidencia y qué falta                                                                                                                                                                                                                                                                                                            |
| --- | ------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Persona nueva pide ingreso, coordinador aprueba, completa su perfil | 🟡     | Probado en Staging: aprobar y rechazar solicitudes, crear y revocar enlaces, activar cuenta con solicitud aprobada, perfil obligatorio (T10). En producción llegó el correo de «solicitud recibida». **Falta:** ver el correo de aprobación («Activar mi cuenta») y hacer el recorrido completo desde un celular real.         |
| 2   | Estudiante entrega, tutor califica con comentarios, estudiante ve   | ✅     | Probado de punta a punta en Staging (entrega, ajustes, reenvío, calificación, ver nota y comentario; también archivo adjunto y evaluación con intentos). **Falta solo** repetirlo una vez a mano en producción (prueba de humo).                                                                                                  |
| 3   | Un tutor solo ve a sus estudiantes y cursos asignados               | ✅     | Pruebas automáticas de permisos en cada cambio (`supabase/tests/permissions.sql`, 42 comprobaciones con tutores, estudiantes, editor y coordinadores), más el recorrido del tutor en pantallas.                                                                                                                                  |
| 4   | Un coordinador de una congregación no ve datos de otra              | ✅     | Probado en la base (`supabase/tests/permissions.sql`, 59 comprobaciones): el responsable local de una congregación **no ve** las membresías ni las matrículas de otra congregación **del mismo distrito**; un estudiante tampoco; el coordinador de distrito sí ve ambas. **Matiz:** el coordinador de área tiene el alcance de todo el distrito por decisión T47. |
| 5   | Un coordinador reubica a un creyente y queda un registro            | ➖     | **Retirada:** el 3 de diciembre se decidió quitar los traslados (pantalla y base de datos, ya aplicado en producción). El PRD está fuera de este repositorio: allí hay que quitar esta prueba. El registro de acciones críticas sigue funcionando para roles y solicitudes.                                                                                  |
| 6   | El administrador publica un recurso y un estudiante lo abre         | ✅     | Probado en Staging de punta a punta: el editor académico crea el recurso en la pantalla de administración, queda en borrador, lo publica y el estudiante lo abre en su biblioteca (además de borradores ocultos, búsqueda y recursos de otro curso). |
| 7   | Se emite un certificado y alguien lo verifica con su código         | ✅     | Probado en Staging: emitir, ver, descargar PDF, verificar con código (página pública) y revocar. **Provisional:** diseño y firmas (T30) y si la verificación pública muestra nombre completo o abreviado (T53).                                                                                                                  |
| 8   | Los reportes muestran cifras que coinciden con los datos reales     | ✅     | Probado en Staging: una prueba de navegador compara cada fila y las tarjetas de Reportes con un conteo SQL independiente. **Falta solo** que revises 2 o 3 congregaciones reales a mano cuando haya datos del piloto. |
| 9   | Con ~100 personas a la vez no hay lentitud notable                  | 🟡     | Hay prueba de carga (`supabase/tests/carga`, 100 estudiantes simulados). Resultado registrado: ráfagas de 100 visitas simultáneas tardan **varios segundos** con la base pequeña actual (T51). **Falta:** decidir el tamaño de la base antes del piloto y repetir la prueba.                                                      |
| 10  | Se restauró una copia de seguridad de prueba y los datos volvieron  | ⏳     | Bloqueado en T36: el PR #75 (respaldo nocturno cifrado) espera los secretos `SUPABASE_DB_URL` y `BACKUP_PASSPHRASE`. Después hay que **restaurar una copia en Staging y comparar conteos**; esa prueba aún no está escrita.                                                                                                       |
| 11  | Todo se ve bien en celular y computador, en claro y oscuro          | 🟡     | Hecho: revisión automática de accesibilidad (axe) en 4 roles, escritorio y celular, claro y oscuro (96 pantallas, 0 hallazgos graves) y revisión de desbordes en celular. **Falta:** prueba con lector de pantalla real y celulares físicos (T40, tuya). |

**Resumen:** 6 terminadas (2, 3, 4, 6, 7, 8) · 3 parciales (1, 9, 11) · 1 pendiente (10) · 1 retirada (5).

## Cosas que bloquean la apertura y dependen de una decisión o dato tuyo

| Tema                                                  | Qué necesito                                                                                      |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| T36 copia de seguridad                                | Crear los dos secretos del PR #75 (o decidir pasar a Supabase Pro)                                |
| T39 correos de acceso                                 | Pegar SMTP y plantillas en el panel de Supabase (`docs/CORREOS_AUTH.md`, PR #79)                  |
| T35 consentimiento de datos                           | Texto revisado por la parte jurídica de la IPUC                                                   |
| T38 soporte                                           | Canal real de ayuda (correo, WhatsApp o persona) para escribirlo en la guía                       |
| T30 y T53 certificado                                 | Diseño y firmas finales; si la verificación muestra el nombre completo                            |
| T51 tamaño de la base de datos                        | Decidir antes de abrir (afecta la prueba 9)                                                       |
| T27 contenido de los cursos                           | Entregar el contenido (vas por asignatura, empezando por el Nivel I, FDC-101)                     |
| Decisiones abiertas del PRD (sección 10)              | Fecha de inicio, congregaciones, quién da soporte, cuántos cursos al arrancar, metas numéricas    |

## Guion del día de apertura

Orden sugerido; cada paso lo marcas al terminar.

1. **Copia de seguridad:** ejecutar el respaldo a mano, confirmar que se generó y restaurarlo en Staging (prueba 10).
2. **Variables de Vercel (producción):** confirmar `CRON_SECRET`, `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `SUPABASE_SECRET_KEY`, `APP_URL`, `NEXT_PUBLIC_SITE_URL`, `TURNSTILE_EXPECTED_HOSTNAME`. Redesplegar si cambió alguna.
3. **Rotar `CRON_SECRET`** en Vercel y en los secretos de GitHub a la vez, y probar el cron a mano.
4. **Supabase Auth:** SMTP propio y plantillas en español; revisar que `/activar` esté entre las URL de redirección permitidas.
5. **Limpiar datos de prueba en producción:** revisar con una consulta de solo lectura qué cuentas y registros de prueba quedan antes de borrar nada; el borrado lo hago solo con tu orden expresa.
6. **Contenido real publicado:** al menos el curso del Nivel I con lecciones, actividades y tutor asignado.
7. **Prueba de humo en producción** con cuentas reales de cada rol: pedir ingreso, aprobar, entregar, calificar, abrir un recurso, emitir y verificar un certificado.
8. **Confirmar canal de soporte** escrito en la Ayuda y a quién se avisa si algo falla.
9. **Abrir:** enviar los enlaces de invitación a las congregaciones del Distrito 34 y vigilar Reportes y el registro de acciones los primeros días.
10. **Después de abrir:** el informe diario de la mañana y de la noche sigue activo; revisar errores en Vercel cada día de la primera semana.

## Qué queda por cerrar

- Prueba 1: ver el correo de aprobación real y el recorrido desde un celular (tuyo).
- Prueba 9: decidir el tamaño de la base (T51) y repetir la prueba de carga.
- Prueba 10: escribir y correr la restauración en Staging cuando existan los secretos de T36.
- Prueba 11: lector de pantalla real y celulares físicos (T40, tuyo).
