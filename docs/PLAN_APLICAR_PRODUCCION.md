# Plan para aplicar las migraciones pendientes en producción

Estado: **nada de esto está aplicado en producción.** Todo se probó solo en Staging (CI verde: 52 comprobaciones de permisos y 62 del flujo del tutor). Este plan se ejecuta **solo cuando la persona responsable escriba una orden expresa** ("aplícalo en producción"). Producción hoy se consulta únicamente con SELECT.

## Verificado contra producción (solo lectura)

- Las funciones que las migraciones **reemplazan** coinciden con las de producción: `start_academic_activity_submission`, `submit_academic_activity_submission` y `reopen_academic_activity_submission` son idénticas byte a byte (T18). `activate_approved_invitation` (T08) es idéntica salvo que en producción sus saltos de línea son CRLF; al reemplazarla quedan en LF (sin efecto funcional). Se comprobaron los dos bloques que T08 modifica: existen tal cual en producción.
- Las funciones `private.is_local_responsible` (T45) y `private.assign_published_activities_to_enrollment` (T44) **no existen** en producción: las migraciones las crean, no las reemplazan.
- Staging y producción tienen la misma capacidad (60 conexiones, 224 MB de memoria compartida): las cifras de la prueba de carga (T37) son una referencia válida.

## Orden de aplicación (siempre en este orden)

| # | Archivo | Qué cambia | Riesgo | Cómo comprobarlo después |
|---|---|---|---|---|
| 1 | `20270101000001_t18_accept_late_submissions` | Las entregas fuera de plazo se aceptan y se marcan "tarde" | Medio: cambia 3 funciones de entregas | Un estudiante entrega después del plazo y la entrega queda registrada como tarde |
| 2 | `20270101000002_t44_assign_activities_on_enrollment` | Al matricularse, el estudiante recibe las actividades ya publicadas | Medio: nuevo disparador en matrículas | Matricular una cuenta de prueba y ver sus actividades |
| 3 | `20270101000003_t45_local_responsible_report_reads` | Responsable local lee membresías y matrículas de su congregación | Medio: políticas de lectura nuevas | Un responsable local ve solo las cifras de su congregación |
| 4 | `20270101000004_t46_close_anonymous_access` | Quita permisos de tabla a visitantes sin sesión en `roles` y tutores asignados | Bajo | Sin sesión, `roles` devuelve "permiso denegado"; el formulario de invitación sigue funcionando |
| 5 | `20270101000005_t07_critical_action_log` | Registro de acciones críticas (solo se agrega) | Bajo: tabla y disparadores nuevos | Asignar un rol y verlo en el registro |
| 6 | `20270101000006_t29_student_badges` | Insignias guardadas con fecha. Criterios provisionales (T28) | Bajo | Un estudiante con una entrega recibe la insignia "primera entrega" |
| 7 | `20270101000007_t31_certificates` | Certificados con código único y revocación. Provisional (T30) | Bajo | Emitir y revocar un certificado de prueba |
| 8 | `20270101000008_t32_verify_certificate` | Verificación pública por código: **única función abierta a visitantes** | Bajo, pero revisar con criterio jurídico (datos personales visibles) | `/verificar/CÓDIGO` muestra nombre abreviado, curso, fecha y estado |
| 9 | `20270101000009_t34_access_days` | Una entrada por persona y día + conteo semanal | Bajo | El bloque "Entradas a la plataforma" de Reportes empieza a llenarse |
| 10 | `20270101000010_t08_reusable_invitation_link` | Enlace de ingreso reutilizable (solo invitados) y cambio en la función de activación | **Alto**: reemplaza `activate_approved_invitation` | Dos personas activan con el mismo enlace reutilizable; un enlace normal sigue siendo de un solo uso |

Dependencias: 7 modifica la restricción creada en 5; 8 necesita 7; el resto son independientes.

## Pasos de ejecución (cuando llegue la orden)

1. Confirmar la copia de seguridad de producción (T36) y avisar del horario.
2. Aplicar las migraciones una por una, en el orden de la tabla, por el canal que se autorice. Después de cada una, hacer su comprobación.
3. Mover cada archivo de `supabase/pending/` a `supabase/migrations/` **con la versión con la que quedó registrada** en `supabase_migrations.schema_migrations` (para que Git y producción sigan idénticos; ver `docs/SUPABASE_SCHEMA_BASELINE_AUDIT.md`).
4. Volver a correr las pruebas de permisos contra una copia o Staging y revisar los avisos de seguridad de Supabase.
5. Recién entonces fusionar la rama y desplegar.

## Desplegar el código antes que la base: qué pasa

El código tolera que falten las migraciones (insignias, conteo de entradas y certificados se omiten sin romper). Excepciones a vigilar:
- La casilla "Enlace reutilizable" de Invitaciones da error si se marca antes de aplicar la migración 10.
- La pantalla "Registro de acciones" muestra un error amable si no existe la migración 5.

## Marcha atrás

Las migraciones 4 a 9 solo agregan objetos o quitan permisos: se revierten eliminando lo agregado o devolviendo el permiso. Las 1 y 10 reemplazan funciones: la versión anterior es la que está en `supabase/migrations/` y en producción hoy (guardarla antes con `pg_get_functiondef`). No se borra ningún dato de personas en ninguna migración.
