-- T29: insignias guardadas con fecha de obtención.
-- Las reglas (umbrales y puntos) son PROVISIONALES hasta que la coordinación las valide (T28).
-- Una insignia ya obtenida no se quita ni se modifica aunque cambie el progreso o las reglas.

create table if not exists public.badge_definitions (
  badge_id text primary key,
  metric text not null check (
    metric in (
      'lessonsCompleted',
      'activitiesSubmitted',
      'activitiesGraded',
      'assessmentsPassed',
      'longestStreakDays',
      'coursesCompleted'
    )
  ),
  target integer not null check (target > 0),
  points integer not null check (points >= 0),
  active boolean not null default true
);

insert into public.badge_definitions (badge_id, metric, target, points) values
  ('first-lesson', 'lessonsCompleted', 1, 10),
  ('steady-learner', 'lessonsCompleted', 5, 25),
  ('learning-marathon', 'lessonsCompleted', 15, 60),
  ('first-delivery', 'activitiesSubmitted', 1, 15),
  ('recognized-practice', 'activitiesGraded', 3, 35),
  ('practice-master', 'activitiesGraded', 8, 80),
  ('first-assessment', 'assessmentsPassed', 1, 20),
  ('sharp-mind', 'assessmentsPassed', 3, 50),
  ('proven-mastery', 'assessmentsPassed', 6, 100),
  ('streak-3', 'longestStreakDays', 3, 15),
  ('streak-7', 'longestStreakDays', 7, 40),
  ('streak-21', 'longestStreakDays', 21, 120),
  ('course-complete', 'coursesCompleted', 1, 80),
  ('purposeful-communicator', 'coursesCompleted', 3, 200)
on conflict (badge_id) do nothing;

create table if not exists public.student_badges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  badge_id text not null references public.badge_definitions (badge_id),
  earned_at timestamptz not null default now(),
  metric_value integer not null,
  unique (user_id, badge_id)
);

create index if not exists student_badges_user_idx on public.student_badges (user_id, earned_at desc);

alter table public.badge_definitions enable row level security;
alter table public.student_badges enable row level security;

drop policy if exists badge_definitions_select_authenticated on public.badge_definitions;
create policy badge_definitions_select_authenticated
on public.badge_definitions for select to authenticated
using (true);

-- Cada estudiante lee solo sus insignias (el administrador nacional puede leer todas).
drop policy if exists student_badges_select_own on public.student_badges;
create policy student_badges_select_own
on public.student_badges for select to authenticated
using (user_id = (select auth.uid()) or has_role('national_admin'));

revoke all on public.badge_definitions from anon, authenticated;
revoke all on public.student_badges from anon, authenticated;
grant select on public.badge_definitions to authenticated;
grant select on public.student_badges to authenticated;

-- Una insignia obtenida no se modifica.
create or replace function private.student_badges_no_update()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  raise exception 'Una insignia obtenida no se puede modificar';
end;
$function$;

drop trigger if exists student_badges_no_update on public.student_badges;
create trigger student_badges_no_update
before update on public.student_badges
for each row execute function private.student_badges_no_update();

revoke all on function private.student_badges_no_update() from public, anon, authenticated;

-- Progreso real de una persona, calculado en la base (no se confía en el navegador).
create or replace function private.badge_metrics(p_user_id uuid)
returns table (metric text, value integer)
language sql
stable
security definer
set search_path = ''
as $function$
  with activity_days as (
    select (lp.completed_at at time zone 'America/Bogota')::date as d
    from public.lesson_progress lp
    join public.course_enrollments e on e.id = lp.enrollment_id
    where e.user_id = p_user_id and lp.status = 'completed' and lp.completed_at is not null
    union
    select (s.submitted_at at time zone 'America/Bogota')::date
    from public.academic_activity_submissions s
    where s.user_id = p_user_id and s.submitted_at is not null
    union
    select (t.submitted_at at time zone 'America/Bogota')::date
    from public.academic_assessment_attempts t
    where t.user_id = p_user_id and t.submitted_at is not null
  ),
  islands as (
    select d, d - (row_number() over (order by d))::integer as grp from activity_days
  )
  select 'lessonsCompleted', (
    select count(*)::integer
    from public.lesson_progress lp
    join public.course_enrollments e on e.id = lp.enrollment_id
    where e.user_id = p_user_id and lp.status = 'completed'
  )
  union all
  select 'activitiesSubmitted', (
    select count(distinct s.assignment_id)::integer
    from public.academic_activity_submissions s
    where s.user_id = p_user_id
      and (s.submitted_at is not null or s.status in ('submitted', 'graded', 'changes_requested'))
  )
  union all
  select 'activitiesGraded', (
    select count(distinct s.assignment_id)::integer
    from public.academic_activity_submissions s
    where s.user_id = p_user_id and s.status = 'graded'
  )
  union all
  select 'assessmentsPassed', (
    select count(distinct t.assessment_id)::integer
    from public.academic_assessment_attempts t
    where t.user_id = p_user_id and t.passed is true
  )
  union all
  select 'longestStreakDays', coalesce((select max(c)::integer from (select count(*) c from islands group by grp) x), 0)
  union all
  select 'coursesCompleted', (
    select count(distinct e.course_id)::integer
    from public.course_enrollments e
    where e.user_id = p_user_id and (e.status = 'completed' or e.completed_at is not null)
  );
$function$;

-- Guarda las insignias que la persona ya merece. Devuelve cuántas son nuevas. Es idempotente.
create or replace function public.sync_my_badges()
returns integer
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
  v_new integer;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;

  with metrics as (select * from private.badge_metrics(v_uid)),
  inserted as (
    insert into public.student_badges (user_id, badge_id, metric_value)
    select v_uid, d.badge_id, m.value
    from public.badge_definitions d
    join metrics m on m.metric = d.metric
    where d.active and m.value >= d.target
    on conflict (user_id, badge_id) do nothing
    returning 1
  )
  select count(*)::integer into v_new from inserted;

  return v_new;
end;
$function$;

revoke all on function private.badge_metrics(uuid) from public, anon, authenticated;
revoke all on function public.sync_my_badges() from public, anon;
grant execute on function public.sync_my_badges() to authenticated;
