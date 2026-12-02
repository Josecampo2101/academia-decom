-- T45: el responsable local (rol local_responsible) puede LEER membresías y matrículas
-- de su propia congregación (para Reportes). Solo lectura; no puede escribir.
-- SOLO STAGING hasta orden expresa de aplicarlo en producción.

create or replace function private.is_local_responsible(p_congregation_id uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
  select p_congregation_id is not null
    and exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.status = 'active')
    and exists (
      select 1
      from public.user_role_assignments ura
      join public.roles r on r.id = ura.role_id
      where ura.user_id = (select auth.uid())
        and r.role_key = 'local_responsible'
        and ura.congregation_id = p_congregation_id
    );
$function$;

revoke all on function private.is_local_responsible(uuid) from public, anon;
grant execute on function private.is_local_responsible(uuid) to authenticated, service_role;

drop policy if exists memberships_select_local_responsible on public.memberships;
create policy memberships_select_local_responsible on public.memberships
  for select to authenticated
  using (private.is_local_responsible(congregation_id));

drop policy if exists course_enrollments_select_local_responsible on public.course_enrollments;
create policy course_enrollments_select_local_responsible on public.course_enrollments
  for select to authenticated
  using (exists (
    select 1 from public.memberships m
    where m.user_id = course_enrollments.user_id
      and m.member_status = 'active'
      and private.is_local_responsible(m.congregation_id)
  ));
