-- T34: ¿quién entró a la plataforma? Se guarda UN registro por persona y día (hora de Colombia),
-- sin guardar horas exactas, dirección IP ni dispositivo. Solo se pueden leer conteos, no personas.

create table if not exists public.user_access_days (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null,
  primary key (user_id, day)
);

alter table public.user_access_days enable row level security;
revoke all on public.user_access_days from anon, authenticated;
-- Sin políticas ni permisos de lectura: la tabla solo se toca desde las funciones de abajo.

-- La persona registra su propia entrada del día (idempotente).
create or replace function public.record_my_access()
returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null then return; end if;
  insert into public.user_access_days(user_id, day)
  values (v_uid, (now() at time zone 'America/Bogota')::date)
  on conflict do nothing;
end;
$function$;

-- Personas distintas que entraron por semana (lunes a domingo), solo de los distritos que quien consulta gestiona.
create or replace function public.weekly_access_counts(p_weeks integer default 8)
returns table (week_start date, people integer)
language sql
stable
security definer
set search_path = ''
as $function$
  with params as (
    select least(greatest(coalesce(p_weeks, 8), 1), 26) as n,
           date_trunc('week', (now() at time zone 'America/Bogota'))::date as this_week
  ),
  weeks as (
    select (this_week - (g * 7))::date as week_start
    from params, generate_series(0, (select n from params) - 1) as g
  ),
  scoped as (
    select a.user_id, date_trunc('week', a.day)::date as week_start
    from public.user_access_days a
    where exists (
      select 1 from public.user_role_assignments ura
      where ura.user_id = a.user_id
        and ura.district_id is not null
        and (public.has_role('national_admin') or public.can_manage_district(ura.district_id))
    ) or exists (
      select 1 from public.memberships m
      join public.congregations c on c.id = m.congregation_id
      where m.user_id = a.user_id
        and (public.has_role('national_admin') or public.can_manage_district(c.district_id))
    )
  )
  select w.week_start, count(distinct s.user_id)::integer
  from weeks w
  left join scoped s on s.week_start = w.week_start
  group by w.week_start
  order by w.week_start desc;
$function$;

revoke all on function public.record_my_access() from public, anon;
revoke all on function public.weekly_access_counts(integer) from public, anon;
grant execute on function public.record_my_access() to authenticated;
grant execute on function public.weekly_access_counts(integer) to authenticated;
