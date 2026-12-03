# Migraciones pendientes de producción

Pendiente hoy: `20270101000012_quitar_traslados_de_creyentes.sql` (aplicada solo en Staging; producción espera la orden "aplícalo en producción").

Antes: las 11 migraciones 20270101000001–20270101000011 (T18, T44, T45, T46, T07, T29, T31, T32, T34, T08 y T58)
se aplicaron en producción el 2026-12-03 con la orden expresa del responsable y se movieron a `supabase/migrations/`.

Regla: una migración nueva se deja aquí, se aplica solo en Staging y pasa a `supabase/migrations/` únicamente después
de aplicarse en producción con la frase "aplícalo en producción".
El flujo de Staging copia lo que haya en esta carpeta antes de aplicar.
