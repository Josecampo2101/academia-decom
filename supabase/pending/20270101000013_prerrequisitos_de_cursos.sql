-- Prerrequisitos de cursos (Fase 2 · contenido académico).
-- Agrega `courses.prerequisite_codes` y bloquea la matrícula si el estudiante
-- no tiene completados los cursos requeridos del mismo programa y distrito.
-- No contiene contenido académico: la lista de cada curso se carga por datos, no por esta migración.
-- Solo Staging hasta la orden "aplícalo en producción".

-- 1) Columna: códigos de los cursos que deben estar completados (vacío = sin prerrequisitos).
alter table public.courses
  add column if not exists prerequisite_codes text[] not null default '{}'::text[];

alter table public.courses
  drop constraint if exists courses_prerequisite_codes_valid;
alter table public.courses
  add constraint courses_prerequisite_codes_valid
  check (not (code = any (prerequisite_codes)));

comment on column public.courses.prerequisite_codes is
  'Códigos de curso (mismo programa y distrito) que el estudiante debe haber completado antes de matricularse.';

-- 2) ¿El usuario cumple los prerrequisitos del curso? Verdadero si no tiene ninguno.
create or replace function private.course_prerequisites_met(p_user_id uuid, p_course_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select not exists (
    select 1
    from public.courses c
    cross join lateral unnest(c.prerequisite_codes) as req(code)
    where c.id = p_course_id
      and not exists (
        select 1
        from public.courses pc
        join public.course_enrollments e
          on e.course_id = pc.id and e.district_id = pc.district_id
        where pc.district_id = c.district_id
          and pc.program_id = c.program_id
          and pc.code = req.code
          and e.user_id = p_user_id
          and e.status = 'completed'
      )
  );
$$;

-- 3) Disparador: impide crear una matrícula si faltan prerrequisitos.
create or replace function private.enforce_course_prerequisites()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not private.course_prerequisites_met(new.user_id, new.course_id) then
    raise exception 'Prerequisites not met for this course'
      using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

drop trigger if exists course_enrollments_enforce_prerequisites on public.course_enrollments;
create trigger course_enrollments_enforce_prerequisites
  before insert on public.course_enrollments
  for each row execute function private.enforce_course_prerequisites();

-- 4) El desbloqueo automático del siguiente curso no debe fallar si faltan prerrequisitos:
--    simplemente no matricula al estudiante en ese curso. (Copia de la función vigente
--    con un único bloque nuevo, marcado abajo.)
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

  -- NUEVO: sin prerrequisitos cumplidos no se desbloquea el siguiente curso.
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

-- Las funciones nuevas son internas: nadie las llama por la API.
revoke all on function private.course_prerequisites_met(uuid, uuid) from public, anon, authenticated;
revoke all on function private.enforce_course_prerequisites() from public, anon, authenticated;
