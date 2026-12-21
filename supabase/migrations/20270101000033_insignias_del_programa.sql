-- 20270101000033 · T28: insignias a lo largo de todo el programa
--
-- Aprobado por José el 20 dic 2026 (valida en nombre de la coordinación).
-- Se mantienen las 14 insignias de T29 y se agregan 13:
--   · por nivel terminado (4): Fundamentos completos, Técnico en producción, Especialista en medios,
--     Líder en comunicaciones;
--   · graduación (1): Comunicador de la Escuela D34 (23 cursos);
--   · más clases (2): Medio camino (60) y Todas las clases (119);
--   · más evaluaciones (2): Evaluador experto (12) y Todas las evaluaciones (23);
--   · rachas semanales (4): Un mes constante (4), Dos meses constante (8), Fiel en lo poco (16),
--     Medio año constante (26). Una semana (lunes a domingo, hora de Colombia) cuenta si hubo al menos
--     una clase terminada, una entrega o una evaluación.
-- Los niveles por puntos viven en el código (lib/recognitions/engine.mjs), no en la base.
--
-- Solo agrega: no cambia ni borra insignias ya obtenidas.

-- 1) Nuevas métricas permitidas.
alter table public.badge_definitions drop constraint if exists badge_definitions_metric_check;
alter table public.badge_definitions add constraint badge_definitions_metric_check check (
  metric in (
    'lessonsCompleted',
    'activitiesSubmitted',
    'activitiesGraded',
    'assessmentsPassed',
    'longestStreakDays',
    'longestWeekStreak',
    'coursesCompleted',
    'levelOneCourses',
    'levelTwoCourses',
    'levelThreeCourses',
    'levelFourCourses'
  )
);

-- 2) Reglas de las nuevas insignias (deben coincidir con BADGE_CATALOG; lo vigila una prueba).
insert into public.badge_definitions (badge_id, metric, target, points) values
  ('halfway-lessons', 'lessonsCompleted', 60, 120),
  ('all-lessons', 'lessonsCompleted', 119, 250),
  ('expert-evaluator', 'assessmentsPassed', 12, 150),
  ('all-assessments', 'assessmentsPassed', 23, 250),
  ('level-1-complete', 'levelOneCourses', 6, 150),
  ('level-2-complete', 'levelTwoCourses', 6, 150),
  ('level-3-complete', 'levelThreeCourses', 6, 150),
  ('level-4-complete', 'levelFourCourses', 5, 150),
  ('school-graduate', 'coursesCompleted', 23, 500),
  ('week-streak-4', 'longestWeekStreak', 4, 30),
  ('week-streak-8', 'longestWeekStreak', 8, 60),
  ('week-streak-16', 'longestWeekStreak', 16, 120),
  ('week-streak-26', 'longestWeekStreak', 26, 200)
on conflict (badge_id) do nothing;

-- 3) Nombres (se usan en los avisos de logros).
update public.badge_definitions d
set title = v.title
from (values
  ('halfway-lessons', 'Medio camino'),
  ('all-lessons', 'Todas las clases'),
  ('expert-evaluator', 'Evaluador experto'),
  ('all-assessments', 'Todas las evaluaciones'),
  ('level-1-complete', 'Fundamentos completos'),
  ('level-2-complete', 'Técnico en producción'),
  ('level-3-complete', 'Especialista en medios'),
  ('level-4-complete', 'Líder en comunicaciones'),
  ('school-graduate', 'Comunicador de la Escuela D34'),
  ('week-streak-4', 'Un mes constante'),
  ('week-streak-8', 'Dos meses constante'),
  ('week-streak-16', 'Fiel en lo poco'),
  ('week-streak-26', 'Medio año constante')
) as v(badge_id, title)
where d.badge_id = v.badge_id;

-- 4) La base calcula también los cursos aprobados por nivel y la racha de semanas (función de T29 + 5 métricas).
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
  ),
  -- T28: semanas (lunes a domingo) con actividad y sus rachas.
  weeks as (
    select distinct date_trunc('week', d::timestamp)::date as w from activity_days
  ),
  week_islands as (
    select w, w - (7 * row_number() over (order by w))::integer as grp from weeks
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
  select 'longestWeekStreak', coalesce((select max(c)::integer from (select count(*) c from week_islands group by grp) x), 0)
  union all
  select 'coursesCompleted', (
    select count(distinct e.course_id)::integer
    from public.course_enrollments e
    where e.user_id = p_user_id and (e.status = 'completed' or e.completed_at is not null)
  )
  -- T28: cursos aprobados por nivel, según la familia del código (FDC = I, FTP = II, POI = III, GLP = IV).
  union all
  select 'level' || lv.name || 'Courses', (
    select count(distinct e.course_id)::integer
    from public.course_enrollments e
    join public.courses c on c.id = e.course_id
    where e.user_id = p_user_id
      and (e.status = 'completed' or e.completed_at is not null)
      and upper(left(c.code, 3)) = lv.family
  )
  from (values ('One', 'FDC'), ('Two', 'FTP'), ('Three', 'POI'), ('Four', 'GLP')) as lv(name, family);
$function$;

revoke all on function private.badge_metrics(uuid) from public, anon, authenticated;
