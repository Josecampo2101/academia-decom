-- Nota final ponderada del curso (Fase 2 · contenido académico).
-- Hoy el curso se completa al aprobar el examen final (>= passing_score), sin mirar actividades,
-- proyecto ni responsabilidad. Esta migración agrega pesos y exige la nota final mínima 3.0 sobre 5.0.
-- Compatibilidad: un curso sin pesos cargados (todos en 0) conserva el comportamiento actual.
-- No contiene contenido académico: los pesos de cada curso se cargan por datos, no por esta migración.
-- Solo Staging hasta la orden "aplícalo en producción".

-- 1) Peso de cada componente, en puntos porcentuales de la nota del curso (0 = no cuenta).
alter table public.academic_activities
  add column if not exists grade_weight numeric(5,2) not null default 0
  check (grade_weight >= 0 and grade_weight <= 100);
alter table public.academic_assessments
  add column if not exists grade_weight numeric(5,2) not null default 0
  check (grade_weight >= 0 and grade_weight <= 100);

comment on column public.academic_activities.grade_weight is
  'Peso de la actividad en la nota final del curso, en puntos porcentuales. 0 = no cuenta.';
comment on column public.academic_assessments.grade_weight is
  'Peso del examen final en la nota final del curso, en puntos porcentuales. 0 = no cuenta.';

-- 2) Componentes que cuentan para una matrícula. fraction = proporción obtenida (0-1), nula si falta calificar.
create or replace function private.course_grade_items(p_enrollment_id uuid)
returns table (kind text, item_id uuid, title text, weight numeric, fraction numeric)
language sql
stable
security definer
set search_path = ''
as $$
  select 'activity'::text, a.id, a.title, a.grade_weight,
    (select s.awarded_points / nullif(a.total_points, 0)
       from public.academic_activity_submissions s
      where s.enrollment_id = e.id and s.activity_id = a.id and s.status = 'graded'
      order by s.attempt_number desc limit 1)
  from public.course_enrollments e
  join public.academic_activities a
    on a.course_id = e.course_id and a.district_id = e.district_id
  where e.id = p_enrollment_id and a.grade_weight > 0 and a.status <> 'archived'
  union all
  select 'exam'::text, x.id, x.title, x.grade_weight,
    (select max(t.score_percent) / 100
       from public.academic_assessment_attempts t
      where t.enrollment_id = e.id and t.assessment_id = x.id and t.status = 'graded')
  from public.course_enrollments e
  join public.academic_assessments x
    on x.course_id = e.course_id and x.district_id = e.district_id
  where e.id = p_enrollment_id and x.assessment_type = 'final'
    and x.grade_weight > 0 and x.status <> 'archived';
$$;

-- 3) Nota final sobre 5.0. Nula mientras falte calificar algún componente.
create or replace function private.course_final_grade(p_enrollment_id uuid)
returns numeric
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when count(*) = 0 or sum(weight) = 0 or bool_or(fraction is null) then null
    else round(sum(weight * fraction) / sum(weight) * 5, 2)
  end
  from private.course_grade_items(p_enrollment_id);
$$;

create or replace function private.course_has_weights(p_course_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.academic_activities a
                  where a.course_id = p_course_id and a.grade_weight > 0 and a.status <> 'archived')
      or exists (select 1 from public.academic_assessments x
                  where x.course_id = p_course_id and x.grade_weight > 0 and x.status <> 'archived');
$$;

-- 4) ¿Puede completarse el curso? Sin pesos: sí (comportamiento anterior).
--    Con pesos: examen final aprobado, todo calificado y nota final >= 3.0.
create or replace function private.course_completion_ready(p_enrollment_id uuid)
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_course uuid;
  v_grade numeric;
begin
  select e.course_id into v_course from public.course_enrollments e where e.id = p_enrollment_id;
  if v_course is null then return false; end if;
  if not private.course_has_weights(v_course) then return true; end if;

  if not exists (
    select 1
    from public.academic_assessment_attempts t
    join public.academic_assessments x on x.id = t.assessment_id
    where t.enrollment_id = p_enrollment_id and x.assessment_type = 'final'
      and t.status = 'graded' and t.passed is true
  ) then
    return false;
  end if;

  v_grade := private.course_final_grade(p_enrollment_id);
  return v_grade is not null and v_grade >= 3.0;
end;
$$;

-- 5) El cierre del curso pasa por la verificación. Copia de la función vigente (migración 13)
--    con un único bloque nuevo, marcado abajo.
create or replace function private.complete_course_and_unlock_next(p_enrollment_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_enrollment public.course_enrollments%rowtype;
  v_next_course_id uuid;
  v_next_enrollment_id uuid;
begin
  select *
  into v_enrollment
  from public.course_enrollments
  where id = p_enrollment_id
  for update;

  if not found then
    raise exception 'Enrollment not found';
  end if;

  -- A pending manual review may finish after an administrator withdraws the student.
  -- Never complete or unlock another course for a withdrawn enrollment.
  if v_enrollment.status = 'withdrawn' then
    return null;
  end if;

  -- NUEVO: con pesos cargados, solo se completa si la nota final es >= 3.0 y todo está calificado.
  if not private.course_completion_ready(p_enrollment_id) then
    return null;
  end if;

  update public.course_enrollments
  set status = 'completed',
      completed_at = coalesce(completed_at, now()),
      updated_at = now()
  where id = v_enrollment.id
    and status = 'active';

  select next_course.id
  into v_next_course_id
  from public.courses current_course
  join public.courses next_course
    on next_course.program_id = current_course.program_id
   and next_course.district_id = current_course.district_id
   and next_course.sort_order > current_course.sort_order
   and next_course.status = 'published'
  join public.academic_programs program
    on program.id = next_course.program_id
   and program.district_id = next_course.district_id
   and program.status = 'published'
  where current_course.id = v_enrollment.course_id
    and current_course.district_id = v_enrollment.district_id
  order by next_course.sort_order, next_course.created_at, next_course.id
  limit 1;

  if v_next_course_id is not null
     and not private.course_prerequisites_met(v_enrollment.user_id, v_next_course_id) then
    v_next_course_id := null;
  end if;

  if v_next_course_id is not null then
    insert into public.course_enrollments(district_id, course_id, user_id, status)
    values (v_enrollment.district_id, v_next_course_id, v_enrollment.user_id, 'active')
    on conflict (course_id, user_id) do update
      set status = case
            when public.course_enrollments.status = 'withdrawn' then 'active'
            else public.course_enrollments.status
          end,
          completed_at = case
            when public.course_enrollments.status = 'withdrawn' then null
            else public.course_enrollments.completed_at
          end,
          updated_at = now()
    returning id into v_next_enrollment_id;
  end if;

  return v_next_enrollment_id;
end;
$$;

-- 6) Si la última entrega se califica después del examen, el curso se cierra en ese momento.
--    Solo aplica a cursos con pesos; los demás siguen cerrándose únicamente con el examen.
create or replace function private.complete_course_after_review()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_course uuid;
begin
  if new.status = 'graded' and old.status is distinct from 'graded' then
    select e.course_id into v_course
    from public.course_enrollments e
    where e.id = new.enrollment_id and e.status = 'active';
    if v_course is not null
       and private.course_has_weights(v_course)
       and private.course_completion_ready(new.enrollment_id) then
      perform private.complete_course_and_unlock_next(new.enrollment_id);
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists academic_activity_submissions_complete_course on public.academic_activity_submissions;
create trigger academic_activity_submissions_complete_course
  after update of status on public.academic_activity_submissions
  for each row execute function private.complete_course_after_review();

-- 7) Consulta de la nota para el estudiante dueño de la matrícula y para tutores y gestores.
create or replace function private.get_course_grade(p_enrollment_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_enrollment public.course_enrollments%rowtype;
  v_grade numeric;
begin
  if v_uid is null then raise exception 'Authentication required'; end if;
  select * into v_enrollment from public.course_enrollments where id = p_enrollment_id;
  if not found then raise exception 'Enrollment not found'; end if;
  if v_enrollment.user_id <> v_uid
     and not private.is_national_admin()
     and not private.can_manage_course_resources(v_enrollment.course_id) then
    raise exception 'Not authorized to view this grade';
  end if;

  v_grade := private.course_final_grade(p_enrollment_id);
  return jsonb_build_object(
    'enrollment_id', p_enrollment_id,
    'min_grade', 3.0,
    'final_grade', v_grade,
    'passing', case when v_grade is null then null else v_grade >= 3.0 end,
    'items', coalesce((
      select jsonb_agg(jsonb_build_object(
        'kind', i.kind, 'title', i.title, 'weight', i.weight,
        'grade', case when i.fraction is null then null else round(i.fraction * 5, 2) end
      ) order by i.kind desc, i.title)
      from private.course_grade_items(p_enrollment_id) i
    ), '[]'::jsonb)
  );
end;
$$;

create or replace function public.get_course_grade(p_enrollment_id uuid)
returns jsonb
language sql
stable
set search_path = ''
as $$
  select private.get_course_grade(p_enrollment_id);
$$;

-- Funciones internas: nadie las llama por la API. Solo la consulta de nota queda para usuarios con sesión.
revoke all on function private.course_grade_items(uuid) from public, anon, authenticated;
revoke all on function private.course_final_grade(uuid) from public, anon, authenticated;
revoke all on function private.course_has_weights(uuid) from public, anon, authenticated;
revoke all on function private.course_completion_ready(uuid) from public, anon, authenticated;
revoke all on function private.complete_course_after_review() from public, anon, authenticated;
revoke all on function private.get_course_grade(uuid) from public, anon;
revoke all on function public.get_course_grade(uuid) from public, anon;
grant execute on function private.get_course_grade(uuid) to authenticated;
grant execute on function public.get_course_grade(uuid) to authenticated;
