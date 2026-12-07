-- Migración 30 (T64): notificaciones de logros con campana e historial.
--
-- Qué hace:
--   1. Crea public.student_notifications: un aviso por logro (lección terminada, entrega, calificación,
--      evaluación aprobada, curso, nivel, Escuela completa e insignia nueva).
--   2. Los avisos los crea SOLO la base, con disparadores (triggers). El navegador no puede crear,
--      editar ni borrar avisos; solo leer los suyos y marcarlos como vistos o leídos con dos funciones.
--   3. Las insignias se otorgan solas después de cada logro (antes solo al abrir Reconocimientos).
--      Cada insignia nueva genera su aviso ("¡Ganaste tu primera insignia!").
--   4. Antes de encender los avisos de insignias, guarda en silencio las insignias que cada estudiante
--      ya merecía, para que nadie reciba de golpe avisos de logros viejos.
--
-- Seguridad: ningún aviso puede impedir que el estudiante guarde su avance (cada disparador atrapa
-- sus propios errores y solo deja una advertencia en el registro).
-- Solo Staging hasta la orden "aplícalo en producción".

-- 0) Nombre visible de cada insignia (para el texto del aviso). Provisional hasta T28. ---------------
alter table public.badge_definitions add column if not exists title text;

update public.badge_definitions d
set title = v.title
from (values
  ('first-lesson', 'Primera lección'),
  ('steady-learner', 'Aprendiz constante'),
  ('learning-marathon', 'Maratón formativo'),
  ('first-delivery', 'Primera entrega'),
  ('recognized-practice', 'Práctica reconocida'),
  ('practice-master', 'Maestría en la práctica'),
  ('first-assessment', 'Evaluación superada'),
  ('sharp-mind', 'Mente afinada'),
  ('proven-mastery', 'Dominio comprobado'),
  ('streak-3', 'Tres días seguidos'),
  ('streak-7', 'Semana de constancia'),
  ('streak-21', 'Hábito de comunicador'),
  ('course-complete', 'Curso completado'),
  ('purposeful-communicator', 'Comunicador con propósito')
) as v(badge_id, title)
where d.badge_id = v.badge_id and d.title is null;

-- 1) Tabla de avisos ----------------------------------------------------------------------------------
create table if not exists public.student_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in (
    'lesson_completed',      -- terminó una lección
    'course_lessons_done',   -- leyó todas las lecciones de un curso
    'activity_submitted',    -- entregó una actividad
    'activity_graded',       -- la coordinación calificó una actividad
    'activity_changes',      -- la coordinación pidió ajustes en una actividad
    'assessment_passed',     -- aprobó una evaluación
    'course_completed',      -- completó un curso
    'level_completed',       -- completó todos los cursos de un nivel
    'program_completed',     -- completó todos los cursos de la Escuela
    'badge_earned'           -- ganó una insignia
  )),
  title text not null check (char_length(title) between 1 and 160),
  body text check (body is null or char_length(body) <= 500),
  link text check (link is null or link like '/dashboard/%'),
  payload jsonb not null default '{}'::jsonb,
  -- Evita avisos repetidos del mismo logro (por ejemplo, si una lección se marca dos veces).
  dedupe_key text not null,
  created_at timestamptz not null default now(),
  shown_at timestamptz,  -- ya salió en pantalla (aviso pequeño o ventana)
  read_at timestamptz,   -- ya se leyó en la campana
  unique (user_id, dedupe_key)
);

create index if not exists student_notifications_user_created_idx
  on public.student_notifications (user_id, created_at desc);
create index if not exists student_notifications_user_unread_idx
  on public.student_notifications (user_id) where read_at is null;

alter table public.student_notifications enable row level security;

-- Cada persona lee solo sus avisos.
drop policy if exists student_notifications_select_own on public.student_notifications;
create policy student_notifications_select_own
on public.student_notifications for select to authenticated
using (user_id = (select auth.uid()));

revoke all on public.student_notifications from anon, authenticated;
grant select on public.student_notifications to authenticated;

-- 2) Funciones para marcar avisos (únicas escrituras permitidas desde el navegador) --------------------
-- p_ids nulo = todos los avisos pendientes de la persona.
create or replace function public.mark_my_notifications_shown(p_ids uuid[] default null)
returns integer
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
  v_count integer;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;
  update public.student_notifications
  set shown_at = now()
  where user_id = v_uid and shown_at is null and (p_ids is null or id = any (p_ids));
  get diagnostics v_count = row_count;
  return v_count;
end;
$function$;

create or replace function public.mark_my_notifications_read(p_ids uuid[] default null)
returns integer
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
  v_count integer;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;
  update public.student_notifications
  set read_at = now(), shown_at = coalesce(shown_at, now())
  where user_id = v_uid and read_at is null and (p_ids is null or id = any (p_ids));
  get diagnostics v_count = row_count;
  return v_count;
end;
$function$;

revoke all on function public.mark_my_notifications_shown(uuid[]) from public, anon;
revoke all on function public.mark_my_notifications_read(uuid[]) from public, anon;
grant execute on function public.mark_my_notifications_shown(uuid[]) to authenticated;
grant execute on function public.mark_my_notifications_read(uuid[]) to authenticated;

-- 3) Ayudantes internos -------------------------------------------------------------------------------
-- Crea un aviso; si ya existe el mismo logro, no hace nada.
create or replace function private.notify_student(
  p_user_id uuid, p_kind text, p_title text, p_body text, p_link text, p_payload jsonb, p_dedupe_key text
)
returns void
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if p_user_id is null then
    return;
  end if;
  insert into public.student_notifications (user_id, kind, title, body, link, payload, dedupe_key)
  values (p_user_id, p_kind, left(p_title, 160), left(p_body, 500), p_link, coalesce(p_payload, '{}'::jsonb), p_dedupe_key)
  on conflict (user_id, dedupe_key) do nothing;
end;
$function$;

-- Nota sobre 5.0 con un decimal y coma decimal (4,5).
create or replace function private.grade_text(p_value numeric)
returns text
language sql
immutable
set search_path = ''
as $function$
  select replace(to_char(round(greatest(least(p_value, 5), 0), 1), 'FM0.0'), '.', ',');
$function$;

-- Otorga las insignias que la persona ya merece (misma regla que sync_my_badges, para cualquier persona).
create or replace function private.sync_badges_for(p_user_id uuid)
returns integer
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_new integer;
begin
  if p_user_id is null then
    return 0;
  end if;
  with metrics as (select * from private.badge_metrics(p_user_id)),
  inserted as (
    insert into public.student_badges (user_id, badge_id, metric_value)
    select p_user_id, d.badge_id, m.value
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

-- sync_my_badges sigue existiendo (la usa Reconocimientos) y ahora reutiliza la misma regla.
create or replace function public.sync_my_badges()
returns integer
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;
  return private.sync_badges_for(v_uid);
end;
$function$;

revoke all on function private.notify_student(uuid, text, text, text, text, jsonb, text) from public, anon, authenticated;
revoke all on function private.grade_text(numeric) from public, anon, authenticated;
revoke all on function private.sync_badges_for(uuid) from public, anon, authenticated;
revoke all on function public.sync_my_badges() from public, anon;
grant execute on function public.sync_my_badges() to authenticated;

-- 4) Disparador: lección terminada --------------------------------------------------------------------
create or replace function private.notify_on_lesson_completed()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user uuid;
  v_course_id uuid;
  v_course_code text;
  v_course_title text;
  v_lesson_title text;
  v_pending integer;
  v_has_exam boolean;
begin
  if new.status <> 'completed' or (tg_op = 'UPDATE' and old.status = 'completed') then
    return new;
  end if;

  select e.user_id, c.id, c.code, c.title, l.title
  into v_user, v_course_id, v_course_code, v_course_title, v_lesson_title
  from public.course_enrollments e
  join public.courses c on c.id = e.course_id
  join public.lessons l on l.id = new.lesson_id
  where e.id = new.enrollment_id;

  perform private.notify_student(
    v_user, 'lesson_completed',
    '¡Bien hecho! Terminaste una lección',
    format('Completaste «%s» de %s.', v_lesson_title, v_course_code),
    '/dashboard/estudiante/formacion',
    jsonb_build_object('lesson_id', new.lesson_id, 'course_id', v_course_id),
    'lesson:' || new.lesson_id
  );

  -- ¿Ya leyó todas las lecciones publicadas del curso?
  select count(*)::integer into v_pending
  from public.course_modules m
  join public.lessons l on l.module_id = m.id
  left join public.lesson_progress lp
    on lp.lesson_id = l.id and lp.enrollment_id = new.enrollment_id and lp.status = 'completed'
  where m.course_id = v_course_id and m.status = 'published' and l.status = 'published' and lp.id is null;

  if v_pending = 0 then
    select exists (
      select 1 from public.academic_assessments a where a.course_id = v_course_id and a.status = 'published'
    ) into v_has_exam;
    perform private.notify_student(
      v_user, 'course_lessons_done',
      format('Leíste todo %s', v_course_code),
      case when v_has_exam
        then format('Terminaste todas las lecciones de «%s». Ya puedes presentar la evaluación.', v_course_title)
        else format('Terminaste todas las lecciones de «%s».', v_course_title)
      end,
      case when v_has_exam then '/dashboard/estudiante/evaluaciones' else '/dashboard/estudiante/formacion' end,
      jsonb_build_object('course_id', v_course_id),
      'lessons_done:' || v_course_id
    );
  end if;

  perform private.sync_badges_for(v_user);
  return new;
exception when others then
  raise warning 'Aviso de lección omitido (%): %', new.id, sqlerrm;
  return new;
end;
$function$;

drop trigger if exists lesson_progress_notify on public.lesson_progress;
create trigger lesson_progress_notify
  after insert or update of status on public.lesson_progress
  for each row execute function private.notify_on_lesson_completed();

-- 5) Disparador: entregas y calificaciones de actividades ---------------------------------------------
create or replace function private.notify_on_activity_submission()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_title text;
  v_total numeric;
  v_activity_id uuid := coalesce(new.activity_id, new.assignment_id);
  v_link text;
begin
  if tg_op = 'UPDATE' and old.status is not distinct from new.status then
    return new;
  end if;

  select a.title, a.total_points into v_title, v_total
  from public.academic_activities a
  where a.id = new.activity_id;
  v_title := coalesce(v_title, 'tu actividad');
  v_link := case when new.activity_id is not null
    then '/dashboard/estudiante/actividades/' || new.activity_id
    else '/dashboard/estudiante/actividades' end;

  if new.status = 'submitted' then
    perform private.notify_student(
      new.user_id, 'activity_submitted',
      'Actividad entregada',
      format('Tu entrega de «%s» quedó guardada. La coordinación la revisará.', v_title),
      v_link,
      jsonb_build_object('activity_id', v_activity_id, 'submission_id', new.id),
      'submitted:' || new.id || ':' || new.attempt_number
    );
  elsif new.status = 'graded' then
    perform private.notify_student(
      new.user_id, 'activity_graded',
      'Tu actividad fue calificada',
      case when coalesce(v_total, 0) > 0 and new.awarded_points is not null
        then format('«%s» recibió %s sobre 5,0.', v_title, private.grade_text(new.awarded_points / v_total * 5))
        else format('La coordinación calificó «%s».', v_title)
      end,
      v_link,
      jsonb_build_object('activity_id', v_activity_id, 'submission_id', new.id),
      'graded:' || new.id
    );
  elsif new.status = 'changes_requested' then
    perform private.notify_student(
      new.user_id, 'activity_changes',
      'Te pidieron ajustes en una actividad',
      format('La coordinación dejó comentarios en «%s». Revísalos y vuelve a enviarla.', v_title),
      v_link,
      jsonb_build_object('activity_id', v_activity_id, 'submission_id', new.id),
      'changes:' || new.id || ':' || new.attempt_number
    );
  else
    return new;
  end if;

  perform private.sync_badges_for(new.user_id);
  return new;
exception when others then
  raise warning 'Aviso de actividad omitido (%): %', new.id, sqlerrm;
  return new;
end;
$function$;

drop trigger if exists academic_activity_submissions_notify on public.academic_activity_submissions;
create trigger academic_activity_submissions_notify
  after insert or update of status on public.academic_activity_submissions
  for each row execute function private.notify_on_activity_submission();

-- 6) Disparador: evaluación aprobada ------------------------------------------------------------------
create or replace function private.notify_on_assessment_graded()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_course_code text;
begin
  if new.status <> 'graded' or new.passed is not true then
    return new;
  end if;
  if tg_op = 'UPDATE' and old.status = 'graded' and old.passed is true then
    return new;
  end if;

  select c.code into v_course_code
  from public.academic_assessments a
  join public.courses c on c.id = a.course_id
  where a.id = new.assessment_id;

  perform private.notify_student(
    new.user_id, 'assessment_passed',
    '¡Aprobaste la evaluación!',
    case when new.score_percent is not null
      then format('Obtuviste %s sobre 5,0 en la evaluación de %s.',
        private.grade_text(new.score_percent / 20), coalesce(v_course_code, 'tu curso'))
      else format('Aprobaste la evaluación de %s.', coalesce(v_course_code, 'tu curso'))
    end,
    '/dashboard/estudiante/evaluaciones',
    jsonb_build_object('assessment_id', new.assessment_id, 'attempt_id', new.id),
    'assessment:' || new.assessment_id
  );

  perform private.sync_badges_for(new.user_id);
  return new;
exception when others then
  raise warning 'Aviso de evaluación omitido (%): %', new.id, sqlerrm;
  return new;
end;
$function$;

drop trigger if exists academic_assessment_attempts_notify on public.academic_assessment_attempts;
create trigger academic_assessment_attempts_notify
  after insert or update of status, passed on public.academic_assessment_attempts
  for each row execute function private.notify_on_assessment_graded();

-- 7) Disparador: curso, nivel y Escuela completos -----------------------------------------------------
create or replace function private.notify_on_course_completed()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_course public.courses%rowtype;
  v_level_missing integer;
  v_program_missing integer;
begin
  if new.status <> 'completed' or old.status = 'completed' then
    return new;
  end if;

  select * into v_course from public.courses where id = new.course_id;

  perform private.notify_student(
    new.user_id, 'course_completed',
    format('¡Completaste %s!', v_course.code),
    format('Terminaste «%s». Revisa tu siguiente curso en Mi formación.', v_course.title),
    '/dashboard/estudiante/formacion',
    jsonb_build_object('course_id', v_course.id),
    'course:' || v_course.id
  );

  -- Nivel completo: todos los cursos publicados del mismo nivel y programa.
  if v_course.level is not null then
    select count(*)::integer into v_level_missing
    from public.courses c
    left join public.course_enrollments e
      on e.course_id = c.id and e.user_id = new.user_id and e.status = 'completed'
    where c.program_id = v_course.program_id and c.district_id = v_course.district_id
      and c.level = v_course.level and c.status = 'published' and e.id is null;

    if v_level_missing = 0 then
      perform private.notify_student(
        new.user_id, 'level_completed',
        format('¡Completaste el %s!', split_part(v_course.level, ' · ', 1)),
        format('Terminaste todos los cursos de «%s». ¡Sigue así!', v_course.level),
        '/dashboard/estudiante/reconocimientos',
        jsonb_build_object('level', v_course.level, 'program_id', v_course.program_id),
        'level:' || v_course.program_id || ':' || v_course.level
      );
    end if;
  end if;

  -- Escuela completa: todos los cursos publicados del programa.
  select count(*)::integer into v_program_missing
  from public.courses c
  left join public.course_enrollments e
    on e.course_id = c.id and e.user_id = new.user_id and e.status = 'completed'
  where c.program_id = v_course.program_id and c.district_id = v_course.district_id
    and c.status = 'published' and e.id is null;

  if v_program_missing = 0 then
    perform private.notify_student(
      new.user_id, 'program_completed',
      '¡Terminaste la Escuela de Comunicadores!',
      'Completaste todos los cursos. Gracias por formarte para comunicar con propósito.',
      '/dashboard/estudiante/reconocimientos',
      jsonb_build_object('program_id', v_course.program_id),
      'program:' || v_course.program_id
    );
  end if;

  perform private.sync_badges_for(new.user_id);
  return new;
exception when others then
  raise warning 'Aviso de curso omitido (%): %', new.id, sqlerrm;
  return new;
end;
$function$;

drop trigger if exists course_enrollments_notify on public.course_enrollments;
create trigger course_enrollments_notify
  after update of status on public.course_enrollments
  for each row execute function private.notify_on_course_completed();

-- 8) Relleno silencioso: insignias ya merecidas, ANTES de encender los avisos de insignias -------------
do $$
declare
  v_user uuid;
begin
  for v_user in select distinct user_id from public.course_enrollments loop
    perform private.sync_badges_for(v_user);
  end loop;
end;
$$;

-- 9) Disparador: insignia nueva -----------------------------------------------------------------------
create or replace function private.notify_on_badge_earned()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_title text;
  v_count integer;
begin
  select coalesce(d.title, d.badge_id) into v_title
  from public.badge_definitions d where d.badge_id = new.badge_id;

  select count(*)::integer into v_count from public.student_badges where user_id = new.user_id;

  perform private.notify_student(
    new.user_id, 'badge_earned',
    case when v_count = 1 then '¡Ganaste tu primera insignia!' else '¡Ganaste una nueva insignia!' end,
    format('Obtuviste la insignia «%s».', v_title),
    '/dashboard/estudiante/reconocimientos',
    jsonb_build_object('badge_id', new.badge_id, 'first', v_count = 1),
    'badge:' || new.badge_id
  );
  return new;
exception when others then
  raise warning 'Aviso de insignia omitido (%): %', new.id, sqlerrm;
  return new;
end;
$function$;

drop trigger if exists student_badges_notify on public.student_badges;
create trigger student_badges_notify
  after insert on public.student_badges
  for each row execute function private.notify_on_badge_earned();

revoke all on function private.notify_on_lesson_completed() from public, anon, authenticated;
revoke all on function private.notify_on_activity_submission() from public, anon, authenticated;
revoke all on function private.notify_on_assessment_graded() from public, anon, authenticated;
revoke all on function private.notify_on_course_completed() from public, anon, authenticated;
revoke all on function private.notify_on_badge_earned() from public, anon, authenticated;

comment on table public.student_notifications is
  'T64: avisos de logros del estudiante. Solo los crea la base; el navegador lee los suyos y los marca con mark_my_notifications_shown/read.';
