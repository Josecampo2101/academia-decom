-- Videos de las clases: quién empezó y quién terminó el video de cada clase.
--
-- DISEÑO Y PRIVACIDAD
-- - Una fila por persona y video: cuándo lo empezó y cuándo llegó al final. No se guarda cuántas veces lo vio,
--   en qué minuto se detuvo, la IP ni el dispositivo.
-- - Es solo informativo: no bloquea ni completa ninguna clase (las clases se completan con las preguntas).
-- - Respeta el interruptor general del registro de uso (platform_settings.usage_tracking): apagado, no se guarda nada.
-- - La tabla no tiene permisos ni políticas: solo se toca desde las funciones de abajo.
-- - Lo ven la coordinación del distrito y la administración nacional, y solo de las personas de su alcance.

create table if not exists public.lesson_video_views (
  user_id uuid not null references auth.users (id) on delete cascade,
  material_id uuid not null references public.lesson_materials (id) on delete cascade,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  primary key (user_id, material_id)
);

create index if not exists lesson_video_views_material_idx on public.lesson_video_views (material_id);

alter table public.lesson_video_views enable row level security;
revoke all on public.lesson_video_views from anon, authenticated;

-- La persona registra que empezó (p_finished = false) o terminó (true) el video de una clase de un curso en el que
-- está matriculada. Idempotente: conserva la primera fecha. Silenciosa: si algo no cuadra, no guarda nada.
create or replace function public.record_my_lesson_video(p_material_id uuid, p_finished boolean default false)
returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null or p_material_id is null then return; end if;
  if not public.usage_tracking_enabled() then return; end if;
  if not exists (
    select 1
    from public.lesson_materials lm
    join public.lessons l on l.id = lm.lesson_id
    join public.course_modules cm on cm.id = l.module_id
    join public.course_enrollments e on e.course_id = cm.course_id
    where lm.id = p_material_id
      and lm.material_type = 'video'
      and lm.status = 'published'
      and l.status = 'published'
      and e.user_id = v_uid
      and e.status in ('active', 'completed')
  ) then
    return;
  end if;
  insert into public.lesson_video_views as w (user_id, material_id, finished_at)
  values (v_uid, p_material_id, case when p_finished then now() end)
  on conflict (user_id, material_id) do update
    set finished_at = coalesce(w.finished_at, excluded.finished_at)
    where w.finished_at is null and excluded.finished_at is not null;
end;
$function$;

-- Por estudiante matriculado: cuántos videos tienen sus cursos, cuáles empezó y cuáles terminó (en orden del programa).
create or replace function public.get_lesson_video_people()
returns table (
  person_id uuid,
  full_name text,
  videos_available integer,
  videos_started integer,
  videos_finished integer,
  last_activity timestamptz,
  videos jsonb
)
language sql
stable
security definer
set search_path = ''
as $function$
  with scope as (select scope_user_id as uid from private.usage_scope_users()),
  disponibles as (
    select distinct e.user_id, lm.id as material_id
    from public.course_enrollments e
    join scope s on s.uid = e.user_id
    join public.course_modules cm on cm.course_id = e.course_id and cm.status = 'published'
    join public.lessons l on l.module_id = cm.id and l.status = 'published'
    join public.lesson_materials lm on lm.lesson_id = l.id and lm.status = 'published' and lm.material_type = 'video'
    where e.status in ('active', 'completed')
  ),
  totales as (select user_id, count(*)::integer as n from disponibles group by user_id),
  vistos as (
    select w.user_id,
           count(*)::integer as started,
           count(w.finished_at)::integer as finished,
           max(greatest(w.started_at, coalesce(w.finished_at, w.started_at))) as last_activity,
           jsonb_agg(jsonb_build_object(
             'id', w.material_id, 'course', c.title, 'lesson', l.title,
             'started_at', w.started_at, 'finished_at', w.finished_at
           ) order by c.sort_order, c.title, cm.sort_order, l.sort_order) as videos
    from public.lesson_video_views w
    join scope s on s.uid = w.user_id
    join public.lesson_materials lm on lm.id = w.material_id
    join public.lessons l on l.id = lm.lesson_id
    join public.course_modules cm on cm.id = l.module_id
    join public.courses c on c.id = cm.course_id
    group by w.user_id
  )
  select t.user_id,
         coalesce(nullif(btrim(pr.full_name), ''), '(sin nombre)'),
         t.n,
         coalesce(v.started, 0),
         coalesce(v.finished, 0),
         v.last_activity,
         coalesce(v.videos, '[]'::jsonb)
  from totales t
  left join vistos v on v.user_id = t.user_id
  left join public.profiles pr on pr.id = t.user_id
  order by v.last_activity desc nulls last, 2
  limit 500;
$function$;

revoke all on function public.record_my_lesson_video(uuid, boolean) from public, anon;
revoke all on function public.get_lesson_video_people() from public, anon;
grant execute on function public.record_my_lesson_video(uuid, boolean) to authenticated;
grant execute on function public.get_lesson_video_people() to authenticated;
