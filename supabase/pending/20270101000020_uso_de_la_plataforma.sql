-- Uso de la plataforma: cuántas personas entran, cuánto tiempo pasan en cada pantalla y qué hacen.
--
-- DISEÑO Y PRIVACIDAD
-- - Se guarda UNA fila por pantalla visitada: persona, sesión del navegador, ruta normalizada (sin identificadores
--   ni parámetros), segundos de tiempo ACTIVO (pantalla visible) y la hora. No se guarda IP, dispositivo, contenido
--   de lo escrito ni nada de lo que la persona responde.
-- - "Qué hace" no se registra aparte: se lee de lo que ya existe (lecciones completadas, actividades entregadas,
--   evaluaciones enviadas).
-- - La tabla no tiene permisos ni políticas: solo se toca desde las funciones de abajo.
-- - Lo ve únicamente quien gestiona el distrito (coordinación de distrito) o la administración nacional,
--   y solo de las personas de su alcance.
-- - INTERRUPTOR: el registro nace APAGADO (platform_settings.usage_tracking = false). Mientras esté apagado, nadie
--   registra nada. Solo la administración nacional lo enciende, cuando el aviso y el consentimiento (T35) estén listos.

create table if not exists public.platform_settings (
  key text primary key check (key ~ '^[a-z_]{3,60}$'),
  value_bool boolean not null default false,
  updated_by uuid references auth.users (id) on delete set null,
  updated_at timestamptz not null default now()
);

alter table public.platform_settings enable row level security;
revoke all on public.platform_settings from anon, authenticated;
create index if not exists platform_settings_updated_by_idx on public.platform_settings (updated_by);

insert into public.platform_settings (key, value_bool) values ('usage_tracking', false)
on conflict (key) do nothing;

create table if not exists public.usage_page_visits (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  session_id uuid not null,
  path text not null check (char_length(path) between 1 and 120),
  seconds integer not null check (seconds between 1 and 1800),
  visited_at timestamptz not null default now()
);

create index if not exists usage_page_visits_visited_idx on public.usage_page_visits (visited_at);
create index if not exists usage_page_visits_user_idx on public.usage_page_visits (user_id, visited_at);

alter table public.usage_page_visits enable row level security;
revoke all on public.usage_page_visits from anon, authenticated;

-- Normaliza la ruta: solo rutas del panel, sin parámetros ni #, y los identificadores (uuid o números largos) se vuelven ":id".
create or replace function private.usage_clean_path(p_path text)
returns text
language sql
immutable
set search_path = ''
as $function$
  select case
    when p_path is null then null
    when p_path !~ '^/dashboard(/|$)' then null
    else left(
      regexp_replace(
        regexp_replace(
          lower(split_part(split_part(p_path, '?', 1), '#', 1)),
          '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}', ':id', 'g'),
        '(?<=/)[0-9]{4,}(?=/|$)', ':id', 'g'),
      120)
  end;
$function$;

-- Personas dentro del alcance de quien consulta: administración nacional ve todas; coordinación de distrito, las de su distrito
-- (por rol asignado o por pertenecer a una congregación de ese distrito).
create or replace function private.usage_scope_users()
returns table (scope_user_id uuid)
language sql
stable
security definer
set search_path = ''
as $function$
  with managed as (
    select d.id
    from public.districts d
    where public.has_role('national_admin') or public.can_manage_district(d.id)
  )
  select ura.user_id from public.user_role_assignments ura
  where ura.district_id in (select id from managed)
  union
  select m.user_id from public.memberships m
  join public.congregations c on c.id = m.congregation_id
  where c.district_id in (select id from managed)
  union
  select u.id from auth.users u where public.has_role('national_admin');
$function$;

revoke all on function private.usage_clean_path(text) from public, anon, authenticated;
revoke all on function private.usage_scope_users() from public, anon, authenticated;

-- ¿Está encendido el registro? (la interfaz lo consulta una vez por sesión para no enviar nada si está apagado)
create or replace function public.usage_tracking_enabled()
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select coalesce((select value_bool from public.platform_settings where key = 'usage_tracking'), false);
$function$;

-- Enciende o apaga el registro. Solo la administración nacional.
create or replace function public.set_usage_tracking(p_enabled boolean)
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null or not public.has_role('national_admin') then
    raise exception 'Solo la administración nacional puede cambiar este ajuste.' using errcode = '42501';
  end if;
  update public.platform_settings
     set value_bool = coalesce(p_enabled, false), updated_by = v_uid, updated_at = now()
   where key = 'usage_tracking';
  return coalesce(p_enabled, false);
end;
$function$;

-- La persona registra el tiempo que estuvo en una pantalla. Silencioso: si está apagado o algo no cuadra, no hace nada.
create or replace function public.record_page_visit(p_session uuid, p_path text, p_seconds integer)
returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
  v_path text;
  v_seconds integer;
begin
  if v_uid is null or p_session is null then return; end if;
  if not public.usage_tracking_enabled() then return; end if;
  v_path := private.usage_clean_path(p_path);
  if v_path is null then return; end if;
  v_seconds := least(greatest(coalesce(p_seconds, 0), 0), 1800);
  if v_seconds < 1 then return; end if;
  -- Tope por persona y hora: evita que un navegador defectuoso (o malintencionado) llene la tabla.
  if (select count(*) from public.usage_page_visits u
      where u.user_id = v_uid and u.visited_at > now() - interval '1 hour') >= 600 then
    return;
  end if;
  insert into public.usage_page_visits (user_id, session_id, path, seconds)
  values (v_uid, p_session, v_path, v_seconds);
end;
$function$;

-- Resumen para coordinación: personas activas, visitas, tiempo, por día, por hora (Colombia) y pantallas más vistas.
create or replace function public.get_usage_overview(p_days integer default 7)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $function$
declare
  v_days integer := least(greatest(coalesce(p_days, 7), 1), 90);
  v_from timestamptz;
  v_result jsonb;
begin
  v_from := (date_trunc('day', now() at time zone 'America/Bogota') - ((v_days - 1) * interval '1 day'))
            at time zone 'America/Bogota';
  with scope as (select scope_user_id as uid from private.usage_scope_users()),
  v as (
    select p.user_id, p.session_id, p.path, p.seconds, p.visited_at
    from public.usage_page_visits p
    join scope s on s.uid = p.user_id
    where p.visited_at >= v_from
  ),
  sess as (select session_id, user_id, sum(seconds) as secs from v group by session_id, user_id),
  dias as (
    select g::date as day
    from generate_series((v_from at time zone 'America/Bogota')::date, (now() at time zone 'America/Bogota')::date, interval '1 day') g
  ),
  por_dia as (
    select (visited_at at time zone 'America/Bogota')::date as day,
           count(distinct user_id) as people, count(*) as visits, round(sum(seconds) / 60.0, 1) as minutes
    from v group by 1
  ),
  por_hora as (
    select extract(hour from visited_at at time zone 'America/Bogota')::int as hr, count(*) as visits
    from v group by 1
  )
  select jsonb_build_object(
    'enabled', public.usage_tracking_enabled(),
    'days', v_days,
    'people_in_scope', (select count(*) from scope),
    'people_active', (select count(distinct user_id) from v),
    'visits', (select count(*) from v),
    'total_minutes', coalesce((select round(sum(seconds) / 60.0, 1) from v), 0),
    'sessions', (select count(*) from sess),
    'avg_session_minutes', coalesce((select round(avg(secs) / 60.0, 1) from sess), 0),
    'by_day', coalesce((
      select jsonb_agg(jsonb_build_object('day', d.day, 'people', coalesce(x.people, 0),
                                          'visits', coalesce(x.visits, 0), 'minutes', coalesce(x.minutes, 0)) order by d.day)
      from dias d left join por_dia x on x.day = d.day), '[]'::jsonb),
    'by_hour', coalesce((
      select jsonb_agg(jsonb_build_object('hour', h, 'visits', coalesce(x.visits, 0)) order by h)
      from generate_series(0, 23) h left join por_hora x on x.hr = h), '[]'::jsonb),
    'top_pages', coalesce((
      select jsonb_agg(t) from (
        select path, count(*) as visits, count(distinct user_id) as people, round(avg(seconds)) as avg_seconds
        from v group by path order by count(*) desc, path limit 15) t), '[]'::jsonb)
  ) into v_result;
  return v_result;
end;
$function$;

-- Por persona: cuánto entró, cuánto tiempo, su pantalla más usada y lo que hizo (lecciones, entregas, evaluaciones).
create or replace function public.get_usage_people(p_days integer default 7)
returns table (
  person_id uuid,
  full_name text,
  role_names text,
  last_seen timestamptz,
  days_active integer,
  visits integer,
  minutes numeric,
  top_page text,
  lessons_completed integer,
  activities_sent integer,
  assessments_sent integer
)
language sql
stable
security definer
set search_path = ''
as $function$
  with params as (
    select (date_trunc('day', now() at time zone 'America/Bogota')
            - ((least(greatest(coalesce(p_days, 7), 1), 90) - 1) * interval '1 day')) at time zone 'America/Bogota' as v_from
  ),
  scope as (select scope_user_id as uid from private.usage_scope_users()),
  v as (
    select p.user_id, p.path, p.seconds, p.visited_at
    from public.usage_page_visits p
    join scope s on s.uid = p.user_id
    where p.visited_at >= (select v_from from params)
  ),
  agg as (
    select user_id, count(*) as visits,
           count(distinct (visited_at at time zone 'America/Bogota')::date) as days_active,
           round(sum(seconds) / 60.0, 1) as minutes, max(visited_at) as last_seen
    from v group by user_id
  ),
  por_pagina as (select user_id, path, sum(seconds) as secs from v group by user_id, path),
  principal as (select distinct on (user_id) user_id, path from por_pagina order by user_id, secs desc, path)
  select s.uid,
         coalesce(nullif(btrim(pr.full_name), ''), '(sin nombre)'),
         coalesce((select string_agg(distinct r.name, ', ' order by r.name)
                   from public.user_role_assignments ura join public.roles r on r.id = ura.role_id
                   where ura.user_id = s.uid), 'Sin rol'),
         a.last_seen,
         coalesce(a.days_active, 0)::integer,
         coalesce(a.visits, 0)::integer,
         coalesce(a.minutes, 0),
         pg.path,
         (select count(*)::integer from public.lesson_progress lp
            join public.course_enrollments e on e.id = lp.enrollment_id
          where e.user_id = s.uid and lp.status = 'completed'
            and lp.completed_at >= (select v_from from params)),
         (select count(*)::integer from public.academic_activity_submissions su
          where su.user_id = s.uid and su.submitted_at >= (select v_from from params)),
         (select count(*)::integer from public.academic_assessment_attempts at2
          where at2.user_id = s.uid and at2.submitted_at >= (select v_from from params))
  from scope s
  left join public.profiles pr on pr.id = s.uid
  left join agg a on a.user_id = s.uid
  left join principal pg on pg.user_id = s.uid
  order by coalesce(a.minutes, 0) desc, 2
  limit 500;
$function$;

revoke all on function public.usage_tracking_enabled() from public, anon;
revoke all on function public.set_usage_tracking(boolean) from public, anon;
revoke all on function public.record_page_visit(uuid, text, integer) from public, anon;
revoke all on function public.get_usage_overview(integer) from public, anon;
revoke all on function public.get_usage_people(integer) from public, anon;
grant execute on function public.usage_tracking_enabled() to authenticated;
grant execute on function public.set_usage_tracking(boolean) to authenticated;
grant execute on function public.record_page_visit(uuid, text, integer) to authenticated;
grant execute on function public.get_usage_overview(integer) to authenticated;
grant execute on function public.get_usage_people(integer) to authenticated;
