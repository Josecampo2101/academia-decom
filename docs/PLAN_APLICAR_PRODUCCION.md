# Registro de migraciones aplicadas en producción

Estado al **4 de diciembre de 2026**: las 16 migraciones de `supabase/migrations/20270101…` **están aplicadas en producción**. Este documento era el plan para aplicarlas; ahora queda como registro y como regla de trabajo para las siguientes.

## Regla de trabajo (sigue vigente)

- Producción se consulta con SELECT. Se escribe en ella **solo cuando la persona responsable escribe la orden expresa** («aplícalo en producción»).
- Toda migración nueva se prueba primero en Staging y vive en `supabase/pending/` hasta aplicarse en producción; después se mueve a `supabase/migrations/` con la versión con la que quedó registrada.
- No se fusiona ni se despliega a producción sin la orden «Fusiona NN».

## Qué hay en producción

Comprobado contra la base de producción el 4 de diciembre (solo lectura): existen los objetos de cada migración y su comportamiento.

| #   | Archivo                                                | Qué hace                                                                          | Comprobación hecha                                                         |
| --- | ------------------------------------------------------ | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 1   | `20270101000001_t18_accept_late_submissions`           | Las entregas fuera de plazo se aceptan y se marcan «tarde»                        | Las funciones de entregas ya no contienen el bloqueo «deadline has passed» |
| 2   | `20270101000002_t44_assign_activities_on_enrollment`   | Al matricularse, el estudiante recibe las actividades ya publicadas               | Existe `private.assign_published_activities_to_enrollment`                 |
| 3   | `20270101000003_t45_local_responsible_report_reads`    | El responsable local lee membresías y matrículas de su congregación               | Existe `private.is_local_responsible`                                      |
| 4   | `20270101000004_t46_close_anonymous_access`            | Quita permisos a visitantes sin sesión en `roles` y tutores asignados             | `anon` no puede leer `roles`                                               |
| 5   | `20270101000005_t07_critical_action_log`               | Registro de acciones críticas                                                     | Existe `critical_action_log`                                               |
| 6   | `20270101000006_t29_student_badges`                    | Insignias con fecha (criterios provisionales, T28)                                | Existe `student_badges`                                                    |
| 7   | `20270101000007_t31_certificates`                      | Certificados con código único y revocación (provisional, T30)                     | Existe `certificates`                                                      |
| 8   | `20270101000008_t32_verify_certificate`                | Verificación pública por código (ELIMINADA el 5 dic 2026 por la migración 24)     | `verify_certificate` ya no existe |
| 9   | `20270101000009_t34_access_days`                       | Una entrada por persona y día, y conteo semanal                                   | Existe `user_access_days`                                                  |
| 10  | `20270101000010_t08_reusable_invitation_link`          | Enlace de ingreso reutilizable (solo invitados)                                   | Existe `invitations.reusable`                                              |
| 11  | `20270101000011_t58_fix_submit_assessment`             | Corrige `submit_academic_assessment`, que fallaba siempre                         | La función de producción contiene el arreglo                               |
| 12  | `20270101000012_quitar_traslados_de_creyentes`         | Quita los traslados de creyentes (decisión del 3 de diciembre)                    | Registrada como `20261203162918`                                           |
| 13  | `20270101000013_prerrequisitos_de_cursos`              | Prerrequisitos de cursos y bloqueo de matrícula                                   | Registrada como `20261203215214`                                           |
| 14  | `20270101000014_claves_de_examen_para_tutores`         | Claves de examen visibles para quien revisa el curso                              | Registrada como `20261203215225`                                           |
| 15  | `20270101000015_nota_final_ponderada`                  | Nota final ponderada (examen 20 %, actividades 30 %, proyecto 35 %, responsabilidad 15 %) | Registrada como `20261203215246`                                   |
| 16  | `20270101000016_coordinador_revisa_como_tutor`         | Coordinadores, editores académicos y administrador nacional revisan sin asignación | Registrada como `20261204013825`                                          |
| 30  | `20270101000030_notificaciones_de_logros`             | Avisos de logros (campana, avisos e insignias que se otorgan solas), T64          | Registrada como `20261207130600` el 7 dic; existen la tabla, 5 disparadores y RLS |
| 31  | `20270101000031_bienvenida_primer_ingreso`            | Bienvenida del primer ingreso y sexo para el saludo, T65                          | Registrada como `20261207132513` el 7 dic; existen las 3 columnas, 3 funciones y el disparador |

## Diferencia que conviene conocer

Las migraciones 1 a 11 **no aparecen en la lista de migraciones registradas** de producción (`supabase_migrations.schema_migrations`), aunque sus objetos y su comportamiento sí están. Las 12 a 16 sí están registradas. No afecta al funcionamiento, pero significa que el historial registrado y `supabase/migrations/` no coinciden uno a uno para esas 11. Si alguna vez se recrea la base desde el historial registrado, hay que aplicar esas 11 desde los archivos del repositorio.

## Datos de producción hoy

- Distrito único: 34. Se eliminó el distrito 7, que solo tenía datos de prueba.
- 23 cursos publicados con sus exámenes, clases, módulos y actividades; programa ECD34 publicado.
- Sin inscripciones todavía (la prueba de humo con 2 o 3 personas está pendiente).

## Marcha atrás

Las migraciones que solo agregan objetos o quitan permisos se revierten eliminando lo agregado o devolviendo el permiso. Las que reemplazan funciones (1, 10, 11, 16) se revierten con la versión anterior de la función, que está en el historial de Git. No se borra ningún dato de personas en ninguna migración.
