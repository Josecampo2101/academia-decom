-- Inducción en video: serie de videos de bienvenida que cada persona debe ver al entrar por primera vez.
-- - onboarding_videos: la serie (por distrito y por rol); la gestionan los coordinadores del distrito.
-- - onboarding_video_views: qué videos terminó cada persona (solo la fecha, sin datos sensibles).
-- - Mientras un distrito no tenga videos publicados para un rol, la inducción no bloquea a nadie.
-- Audiencias: 'student' (quien no es tutor ni coordinador), 'tutor' (tutor, editor académico) y
-- 'coordinator' (coordinador de distrito o de área, administrador nacional). Gana la más alta.

create table if not exists public.onboarding_videos (
  id uuid primary key default gen_random_uuid(),
  district_id uuid not null references public.districts (id),
  audience text not null check (audience in ('student', 'tutor', 'coordinator')),
  position integer not null default 1 check (position between 1 and 200),
  title text not null check (char_length(btrim(title)) between 3 and 180),
  description text check (description is null or char_length(description) <= 1000),
  youtube_url text not null check (
    youtube_url ~* '^https://(www\.|m\.)?(youtube\.com|youtu\.be|youtube-nocookie\.com)/[^[:space:]]+$'
  ),
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_by uuid not null references auth.users (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists onboarding_videos_district_audience_idx
  on public.onboarding_videos (district_id, audience, status, position);
create index if not exists onboarding_videos_created_by_idx on public.onboarding_videos (created_by);

create table if not exists public.onboarding_video_views (
  user_id uuid not null references auth.users (id) on delete cascade,
  video_id uuid not null references public.onboarding_videos (id) on delete cascade,
  completed_at timestamptz not null default now(),
  primary key (user_id, video_id)
);

create index if not exists onboarding_video_views_video_idx on public.onboarding_video_views (video_id);

alter table public.onboarding_videos enable row level security;
alter table public.onboarding_video_views enable row level security;

-- Los coordinadores del distrito gestionan los videos; el resto los lee solo con las funciones de abajo.
revoke all on public.onboarding_videos from anon, authenticated;
grant select, insert, update, delete on public.onboarding_videos to authenticated;

create policy onboarding_videos_manage_select on public.onboarding_videos
  for select to authenticated using ((select public.can_manage_district(district_id)));
create policy onboarding_videos_manage_insert on public.onboarding_videos
  for insert to authenticated with check (
    (select public.can_manage_district(district_id)) and created_by = (select auth.uid())
  );
create policy onboarding_videos_manage_update on public.onboarding_videos
  for update to authenticated
  using ((select public.can_manage_district(district_id)))
  with check ((select public.can_manage_district(district_id)));
create policy onboarding_videos_manage_delete on public.onboarding_videos
  for delete to authenticated using ((select public.can_manage_district(district_id)));

-- Sin permisos ni políticas: solo se toca desde las funciones de abajo (igual que user_access_days).
revoke all on public.onboarding_video_views from anon, authenticated;

create or replace function private.onboarding_touch()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  new.updated_at := now();
  return new;
end;
$function$;

drop trigger if exists onboarding_videos_touch on public.onboarding_videos;
create trigger onboarding_videos_touch before update on public.onboarding_videos
  for each row execute function private.onboarding_touch();

-- Audiencia de una persona según sus roles (gana la más alta).
create or replace function private.onboarding_audience(p_user uuid)
returns text
language sql
stable
security definer
set search_path = ''
as $function$
  select case
    when bool_or(r.role_key in ('national_admin', 'district_coordinator', 'area_coordinator')) then 'coordinator'
    when bool_or(r.role_key in ('tutor', 'academic_editor')) then 'tutor'
    else 'student'
  end
  from (select 1) base
  left join public.user_role_assignments ura on ura.user_id = p_user
  left join public.roles r on r.id = ura.role_id;
$function$;

-- Distritos de una persona: por sus roles y por la congregación a la que pertenece.
create or replace function private.onboarding_districts(p_user uuid)
returns table (district_id uuid)
language sql
stable
security definer
set search_path = ''
as $function$
  select ura.district_id from public.user_role_assignments ura
  where ura.user_id = p_user and ura.district_id is not null
  union
  select c.district_id from public.memberships m
  join public.congregations c on c.id = m.congregation_id
  where m.user_id = p_user;
$function$;

revoke all on function private.onboarding_audience(uuid) from public, anon, authenticated;
revoke all on function private.onboarding_districts(uuid) from public, anon, authenticated;
revoke all on function private.onboarding_touch() from public, anon, authenticated;

-- Mi serie de inducción: videos publicados de mi distrito y mi audiencia, en orden, con si ya los terminé.
create or replace function public.get_my_onboarding()
returns table (
  id uuid,
  title text,
  description text,
  youtube_url text,
  "position" integer,
  completed boolean
)
language plpgsql
stable
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
  v_audience text;
begin
  if v_uid is null then return; end if;
  v_audience := private.onboarding_audience(v_uid);
  return query
    select v.id, v.title, v.description, v.youtube_url, v."position",
           exists (select 1 from public.onboarding_video_views w where w.video_id = v.id and w.user_id = v_uid)
    from public.onboarding_videos v
    where v.status = 'published'
      and v.audience = v_audience
      and v.district_id in (select d.district_id from private.onboarding_districts(v_uid) d)
    order by v."position", v.created_at;
end;
$function$;

-- Marco como visto uno de mis videos (idempotente). Solo si me corresponde: publicado, mi distrito y mi audiencia.
create or replace function public.complete_my_onboarding_video(p_video_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null then
    raise exception 'Debes iniciar sesión.' using errcode = '28000';
  end if;
  if not exists (
    select 1 from public.onboarding_videos v
    where v.id = p_video_id
      and v.status = 'published'
      and v.audience = private.onboarding_audience(v_uid)
      and v.district_id in (select d.district_id from private.onboarding_districts(v_uid) d)
  ) then
    raise exception 'Este video no forma parte de tu inducción.' using errcode = '42501';
  end if;
  insert into public.onboarding_video_views (user_id, video_id)
  values (v_uid, p_video_id)
  on conflict do nothing;
end;
$function$;

revoke all on function public.get_my_onboarding() from public, anon;
revoke all on function public.complete_my_onboarding_video(uuid) from public, anon;
grant execute on function public.get_my_onboarding() to authenticated;
grant execute on function public.complete_my_onboarding_video(uuid) to authenticated;
