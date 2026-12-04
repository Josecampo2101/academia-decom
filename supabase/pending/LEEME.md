# Migraciones pendientes de producción

Pendiente ahora mismo:

- **20270101000017_induccion_en_video.sql** (inducción en video: tablas `onboarding_videos` y `onboarding_video_views` y las funciones `get_my_onboarding` y `complete_my_onboarding_video`). Aplicada solo en **Staging** el 2026-12-04 con prueba de permisos (aislamiento por distrito y audiencia, anónimo bloqueado, estudiante sin lectura directa). **No** está en producción: espera la orden "aplícalo en producción".

- **20270101000018_rls_estudiante_mas_rapida.sql** (rendimiento: reordena el OR de las políticas de LECTURA de asignaciones, actividades, programas, cursos, módulos y lecciones para que la rama barata del estudiante vaya primero; no cambia quién ve qué). Aplicada solo en **Staging** el 2026-12-04 (59 comprobaciones de permisos OK; carga a 100 clientes simultáneos: de ~8 a ~37–57 visitas/s). **No** está en producción: espera la orden "aplícalo en producción".

- **20270101000019_ver_catalogo_mas_rapido.sql** (reordena el OR de `private.can_view_academic_catalog`; misma firma y mismo resultado). Aplicada solo en **Staging** el 2026-12-04. Con la 18 y la 19: 100 clientes simultáneos pasaron de ~8 a ~206 visitas/s (p95 ~0,5 s, 0 fallos). **No** está en producción: espera la orden "aplícalo en producción" y debe ir DESPUÉS de la 18.

Historial: la 20270101000016 (el coordinador de distrito revisa como tutor) se aplicó en producción el 2026-12-03 (registrada como 20261204013825) y se movió a `supabase/migrations/`.
Antes: las migraciones 20270101000013 (prerrequisitos de cursos), 20270101000014 (claves de examen para tutores)
y 20270101000015 (nota final ponderada) se aplicaron en producción el 2026-12-03 con la orden expresa del responsable y se movieron a `supabase/migrations/`.
Antes, la 20270101000012 (quitar traslados de creyentes) y las 11 migraciones 20270101000001–20270101000011 (T18, T44, T45, T46, T07, T29, T31, T32, T34, T08 y T58)
se habían aplicado en producción el mismo día.

Regla: una migración nueva se deja aquí, se aplica solo en Staging y pasa a `supabase/migrations/` únicamente después
de aplicarse en producción con la frase "aplícalo en producción".
El flujo de Staging copia lo que haya en esta carpeta antes de aplicar.
