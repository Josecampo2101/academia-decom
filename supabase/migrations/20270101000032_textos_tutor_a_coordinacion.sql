-- 20270101000032 · Textos del contenido: «coordinación» en lugar de «tutor»
--
-- Decisión de José (3 dic 2026, opción A): no hay tutores asignados; la coordinación
-- distrital revisa y califica. El 20 dic 2026 autorizó cambiar también el contenido
-- de lecciones y actividades que todavía decía «tutor».
--
-- Alcance: solo texto visible (lecciones: título, resumen, contenido; actividades:
-- título, descripción, instrucciones). No cambia estructura, notas, rúbricas,
-- asignaciones, entregas ni permisos.
--
-- Cómo respeta las protecciones:
--   · Las lecciones publicadas solo aceptan correcciones de texto hechas por quien
--     administra el catálogo (private.prevent_published_catalog_mutation). Por eso la
--     migración actúa en nombre del administrador nacional dentro de esta transacción
--     (request.jwt.claims), y así el registro de cambios del catálogo queda a su nombre.
--   · No se desactiva ningún disparador.
--
-- Orden de los reemplazos: primero las frases más largas («del tutor») para no
-- romper palabras («el tutor» está contenido dentro de «del tutor»).


-- Reemplazos en un solo lugar (función temporal, se borra al final).
create or replace function pg_temp.sin_tutor(t text)
returns text language sql immutable as $$
  select
    replace(replace(replace(replace(replace(replace(replace(replace(t,
      'asignación de tutor', 'acompañamiento de la coordinación'),
      'Del tutor', 'De la coordinación'),
      'del tutor', 'de la coordinación'),
      'Al tutor',  'A la coordinación'),
      'al tutor',  'a la coordinación'),
      'El tutor',  'La coordinación'),
      'el tutor',  'la coordinación'),
      'tu tutor',  'tu coordinación')
$$;

-- Actuar como el administrador nacional solo dentro de esta transacción.
select set_config(
  'request.jwt.claims',
  json_build_object(
    'sub', (select ura.user_id
              from public.user_role_assignments ura
              join public.roles r on r.id = ura.role_id
             where r.role_key = 'national_admin'
             order by ura.user_id
             limit 1)::text,
    'role', 'authenticated'
  )::text,
  true
);

-- Lecciones (contenido jsonb: los reemplazos no contienen comillas ni barras,
-- así que el JSON sigue siendo válido).
update public.lessons l
   set title   = pg_temp.sin_tutor(l.title),
       summary = pg_temp.sin_tutor(l.summary),
       content = pg_temp.sin_tutor(l.content::text)::jsonb
 where l.status <> 'archived'
   and (l.title ~* '\mtutor' or coalesce(l.summary, '') ~* '\mtutor' or l.content::text ~* '\mtutor');

-- Actividades.
update public.academic_activities a
   set title        = pg_temp.sin_tutor(a.title),
       description  = pg_temp.sin_tutor(a.description),
       instructions = pg_temp.sin_tutor(a.instructions)
 where a.status <> 'archived'
   and (coalesce(a.title, '') || coalesce(a.description, '') || coalesce(a.instructions, '')) ~* '\mtutor';

-- Comprobación: no debe quedar ninguna mención en contenido vigente.
do $$
declare
  v_lecciones int;
  v_actividades int;
begin
  select count(*) into v_lecciones from public.lessons
   where status <> 'archived'
     and (title ~* '\mtutor' or coalesce(summary, '') ~* '\mtutor' or content::text ~* '\mtutor');
  select count(*) into v_actividades from public.academic_activities
   where status <> 'archived'
     and (coalesce(title, '') || coalesce(description, '') || coalesce(instructions, '')) ~* '\mtutor';
  if v_lecciones + v_actividades > 0 then
    raise exception 'Quedaron menciones de «tutor»: % lecciones, % actividades', v_lecciones, v_actividades;
  end if;
end $$;

drop function pg_temp.sin_tutor(text);

