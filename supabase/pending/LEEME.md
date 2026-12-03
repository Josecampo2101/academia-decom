# Migraciones pendientes de producción

Pendientes de producción (aplicadas solo en Staging el 2026-12-03):

- 20270101000013_prerrequisitos_de_cursos.sql (columna `courses.prerequisite_codes`, bloqueo de matrícula y desbloqueo automático seguro)
- 20270101000014_claves_de_examen_para_tutores.sql (función de lectura de claves para tutores asignados y gestores)
- 20270101000015_nota_final_ponderada.sql (pesos por componente, nota final sobre 5.0 y cierre del curso con nota mínima 3.0; los cursos sin pesos conservan el comportamiento anterior)

Historial: la 20270101000012 (quitar traslados de creyentes) y las 11 migraciones 20270101000001–20270101000011 (T18, T44, T45, T46, T07, T29, T31, T32, T34, T08 y T58)
se aplicaron en producción el 2026-12-03 con la orden expresa del responsable y se movieron a `supabase/migrations/`.

Regla: una migración nueva se deja aquí, se aplica solo en Staging y pasa a `supabase/migrations/` únicamente después
de aplicarse en producción con la frase "aplícalo en producción".
El flujo de Staging copia lo que haya en esta carpeta antes de aplicar.
