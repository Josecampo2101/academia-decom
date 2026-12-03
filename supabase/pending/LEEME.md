# Migraciones pendientes (SOLO STAGING)

Preparadas y probadas en Staging. **No se aplican a producción** hasta que el dueño del proyecto dé la orden expresa "aplícalo en producción".
El flujo de Staging las copia a `supabase/migrations/` al reconstruir. Al aprobarlas para producción se mueven a `supabase/migrations/`.

- 20270101000001 T18: entregas tardías aceptadas y marcadas "tarde"
- 20270101000002 T44: matrícula tardía recibe las actividades ya publicadas
- 20270101000003 T45: responsable local lee membresías y matrículas de su congregación
- 20270101000004 T46: visitantes sin sesión pierden acceso a `roles` y `academic_course_tutor_assignments`
- 20270101000005 T07: registro de acciones críticas (solo se agrega; no se edita ni se borra)
- 20270101000006 T29: insignias guardadas con fecha de obtención (reglas provisionales hasta T28)
- 20270101000007 T31: certificados (emisión, código único, revocación). PROVISIONAL hasta decidir T30
- 20270101000008 T32: verificación pública de certificados (única función abierta a visitantes). PROVISIONAL hasta decidir T30
- 20270101000009 T34: entradas por día (un registro por persona y día) y conteo semanal por alcance
- 20270101000010 T08: enlace de solicitud de ingreso reutilizable (solo invitados; cada solicitud sigue aprobándose)
- 20270101000011 T58: corrige el envío de evaluaciones (`submit_academic_assessment` fallaba siempre por un alias; **también roto en producción hoy**)
