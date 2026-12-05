# Retención de datos personales (T35)

## Compromiso publicado

El aviso de privacidad (`lib/consent/notice.mjs`, sección «Cuánto tiempo los guardamos») dice: **dos (2) años contados desde la creación de la cuenta; pasado ese tiempo se eliminan o se anonimizan, salvo que la ley obligue a conservarlos.**

## Cuándo empieza a importar

La primera cuenta de producción se creó el 4 de noviembre de 2026, así que **nada vence antes del 4 de noviembre de 2028**. No hay borrado automático hoy a propósito: borrar datos personales es irreversible y conviene escribirlo y probarlo con las decisiones de la parte jurídica ya tomadas, no años antes de que sirva.

## Dónde hay datos personales

| Tabla | Datos | Propuesta al vencer |
| --- | --- | --- |
| `auth.users` | correo | eliminar la cuenta |
| `profiles` | nombre, teléfono | anonimizar (nombre «Persona anonimizada», teléfono vacío) |
| `invitation_requests` | nombre, correo, teléfono, fecha de nacimiento, congregación solicitada | eliminar la fila |
| `invitations`, `invitation_notifications` | correo | eliminar |
| `memberships`, `user_role_assignments` | congregación, rol | eliminar |
| `certificates` | nombre del titular | anonimizar el nombre o eliminar (decidido: son un reconocimiento, no un documento verificable) |
| `data_consents` | prueba de aceptación | conservar mientras exista el deber de probar la autorización |
| `usage_page_visits`, `user_access_days`, progreso y calificaciones | actividad ligada a un usuario | desvincular del usuario (anonimizar) o eliminar |

## Decisiones (pendientes con la parte jurídica, salvo la 1)

1. ~~Certificados~~ **Decidido (5 dic 2026, responsable):** los certificados son un reconocimiento tipo mención de honor y no requieren verificación posterior, así que no son una excepción a la retención.
2. ¿Se conservan calificaciones y progreso de forma anónima (estadística) o se eliminan?
3. ¿Hasta cuándo se conserva `data_consents` como prueba de la autorización?
4. ¿La cuenta se cuenta desde su creación (lo que dice el aviso) aunque la persona siga activa? Hoy sí; si cambia, hay que cambiar el texto y subir `CONSENT_VERSION`.

## Aviso técnico sobre certificados

La tabla `certificates` tiene un disparador (`private.certificates_guard`, migración 7) que **impide borrar o modificar** un certificado emitido, y existe una página pública de verificación (`/verificar/<código>`). Cuando se construya la función de retención, debe ajustar o saltarse ese disparador de forma controlada para anonimizar `holder_name`, y decidir si la verificación pública sigue mostrando un certificado anonimizado o lo da por no encontrado.

## Procedimiento propuesto (a construir con esas respuestas)

1. Función SQL de **solo lectura** que liste las cuentas que cumplen 2 años en los próximos 60 días (para avisar a la administración y a la persona).
2. Función `security definer` que anonimiza/elimina según la tabla anterior, ejecutable solo por la administración nacional, con registro en `critical_action_log`.
3. Probarla en Staging con cuentas de prueba (bloque `DO` con rollback) y después con una exportación de respaldo previa en producción.
4. Ejecución mensual con tarea programada, que primero archiva un resumen y solo entonces aplica.

**Fecha para retomarlo:** a más tardar el 1 de septiembre de 2028 (dos meses antes del primer vencimiento).
