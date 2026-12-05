# Migraciones pendientes de producción

Pendiente ahora mismo: nada.

Historial: la 20270101000022 (aceptación del aviso al crear el usuario) se aplicó en producción el 2026-12-05 con la orden expresa del responsable (registrada como aceptacion_al_crear_usuario) y se movió a `supabase/migrations/`.

Historial: la 20270101000021 (aceptación del aviso de datos, T35) se aplicó en producción el 2026-12-05 con la orden expresa del responsable (registrada como aceptacion_de_datos) y se movió a `supabase/migrations/`. La exigencia sigue APAGADA (`platform_settings.data_consent_required = false`) hasta que la administración nacional la encienda.

Historial: la 20270101000020 (uso de la plataforma) se aplicó en producción el 2026-12-05 con la orden expresa del responsable (registrada como uso_de_la_plataforma) y se movió a `supabase/migrations/`. El registro sigue APAGADO en producción hasta tener el consentimiento (T35) y el aviso de privacidad.

Historial: las 20270101000017 (inducción en video), 20270101000018 (políticas de lectura del estudiante más rápidas) y 20270101000019 (función `can_view_academic_catalog` más rápida) se aplicaron en producción el 2026-12-04 con la orden expresa del responsable (registradas como induccion_en_video, rls_estudiante_mas_rapida y ver_catalogo_mas_rapido) y se movieron a `supabase/migrations/`.
Antes: la 20270101000016 (el coordinador de distrito revisa como tutor) se aplicó en producción el 2026-12-03 (registrada como 20261204013825) y se movió a `supabase/migrations/`.
Antes: las migraciones 20270101000013 (prerrequisitos de cursos), 20270101000014 (claves de examen para tutores)
y 20270101000015 (nota final ponderada) se aplicaron en producción el 2026-12-03 con la orden expresa del responsable y se movieron a `supabase/migrations/`.
Antes, la 20270101000012 (quitar traslados de creyentes) y las 11 migraciones 20270101000001–20270101000011 (T18, T44, T45, T46, T07, T29, T31, T32, T34, T08 y T58)
se habían aplicado en producción el mismo día.

Regla: una migración nueva se deja aquí, se aplica solo en Staging y pasa a `supabase/migrations/` únicamente después
de aplicarse en producción con la frase "aplícalo en producción".
El flujo de Staging copia lo que haya en esta carpeta antes de aplicar.

Historial: la 20270101000023 (aceptación con casilla al crear la cuenta, T35) se aplicó en producción el 2026-12-05 con la orden expresa del responsable y se movió a `supabase/migrations/`.

Historial: la 20270101000024 (eliminar la verificación pública de certificados, T32) se aplicó en producción el 2026-12-05 con la orden expresa del responsable, después de desplegar el código, y se movió a `supabase/migrations/`.

Historial: la 20270101000025 (limpieza de la exigencia del aviso, T35) se aplicó en producción el 2026-12-05 con la orden expresa del responsable, después de desplegar el código, y se movió a `supabase/migrations/`.

Historial: la 20270101000026 (endurecer permisos de la API, invitation_requests, accept_invitation y materiales) se aplicó en producción el 2026-12-05 con la orden expresa del responsable y se movió a `supabase/migrations/`.

Historial: la 20270101000027 (matrícula automática al primer curso y desbloqueo por prerrequisitos) se aplicó en producción el 2026-12-05 con la orden expresa del responsable y se movió a `supabase/migrations/`.

Historial: la 20270101000028 (aviso por correo a los coordinadores cuando llega una solicitud) se aplicó en producción el 2026-12-05 con la orden expresa del responsable y se movió a `supabase/migrations/`.
