-- Auditoría de permisos (SOLO LECTURA). Se puede ejecutar tal cual en el editor SQL de Supabase
-- (Staging o producción). No modifica nada. Cada fila devuelta es un HALLAZGO; si no devuelve filas
-- (salvo las ya justificadas en la lista de excepciones de abajo), las reglas básicas siguen intactas.
--
-- Qué revisa:
--   1) Tablas públicas sin RLS (cualquiera con la llave publicable podría leerlas).
--   2) Tablas con RLS pero sin ninguna política (nadie las lee desde la web; solo funciones internas).
--   3) Políticas abiertas a visitantes sin sesión (anon/public).
--   4) Funciones SECURITY DEFINER sin search_path fijo (riesgo de suplantación de objetos).
--   5) Funciones públicas que un visitante sin sesión puede ejecutar.
--   6) Permisos de tabla concedidos a visitantes sin sesión (aunque RLS los frene, es mala higiene).
--
-- Excepciones ya revisadas y justificadas (2026-12-02):
--   rls_no_policy: academic_tutor_student_notes, invitation_notifications, invitation_requests,
--     membership_transfer_area_reviews, membership_transfers  → solo se usan desde funciones internas.
--   policy_for_anon_or_public: roles (catálogo de roles, no contiene datos personales).
--   anon_can_execute_public_fn: set_academic_planner_updated_at, set_learning_updated_at (funciones de trigger).
--   anon_table_grant: academic_course_tutor_assignments, roles (RLS las protege; conviene revocar).

select 'rls_off' as chequeo, c.relname::text as objeto, '' as detalle
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r' and not c.relrowsecurity
union all
select 'rls_no_policy', c.relname::text, ''
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r' and c.relrowsecurity
  and not exists (select 1 from pg_policies p where p.schemaname = 'public' and p.tablename = c.relname)
union all
select 'policy_for_anon_or_public', tablename::text, policyname || ' ' || cmd
from pg_policies
where schemaname = 'public' and (roles && array['anon', 'public']::name[])
union all
select 'definer_without_search_path', p.proname::text, n.nspname::text
from pg_proc p join pg_namespace n on n.oid = p.pronamespace
where n.nspname in ('public', 'private') and p.prosecdef and p.prokind = 'f'
  and not exists (select 1 from unnest(coalesce(p.proconfig, '{}')) x where x like 'search_path=%')
union all
select 'anon_can_execute_public_fn', p.proname::text, ''
from pg_proc p join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public' and p.prokind = 'f' and has_function_privilege('anon', p.oid, 'EXECUTE')
union all
select 'anon_table_grant', table_name::text, string_agg(privilege_type, ',')
from information_schema.role_table_grants
where table_schema = 'public' and grantee = 'anon'
group by table_name
order by 1, 2;
