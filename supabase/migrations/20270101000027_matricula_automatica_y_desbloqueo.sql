-- Migración 27: matrícula automática al primer curso y desbloqueo por prerrequisitos.
-- 1) Quien queda como integrante activo de una congregación se matricula solo en el primer curso
--    publicado que pueda tomar (hoy FDC-101). Solo si aún no tiene ninguna matrícula en el distrito.
-- 2) Al completar un curso se abren TODOS los cursos publicados del programa cuyos prerrequisitos
--    (courses.prerequisite_codes) ya cumple, en lugar de solo el siguiente por número de orden.
--    Un curso retirado por un administrador (withdrawn) no se reactiva solo.
-- 3) Relleno único: integrantes activos que hoy no tienen ninguna matrícula reciben el primer curso.
-- Solo Staging hasta la orden "aplícalo en producción".

-- 1) Primer curso disponible y matrícula inicial -------------------------------------------------
create or replace function private.enroll_in_first_course(p_user_id uuid, p_district_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_course_id uuid;
  v_enrollment_id uuid;
begin
  -- Quien ya tiene alguna matrícula en el distrito (activa, completada o retirada) no se toca.
  if exists (
    select 1 from public.course_enrollments e
    where e.user_id = p_user_id and e.district_id = p_district_id
  ) then
    return null;
  end if;

  select c.id
  into v_course_id
  from public.courses c
  join public.academic_programs p
    on p.id = c.program_id and p.district_id = c.district_id and p.status = 'published'
  where c.district_id = p_district_id
    and c.status = 'published'
    and private.course_prerequisites_met(p_user_id, c.id)
  order by p.sort_order, c.sort_order, c.created_at, c.id
  limit 1;

  if v_course_id is null then
    return null;
  end if;

  insert into public.course_enrollments (district_id, course_id, user_id, status)
  values (p_district_id, v_course_id, p_user_id, 'active')
  on conflict (course_id, user_id) do nothing
  returning id into v_enrollment_id;

  return v_enrollment_id;
end;
$$;

revoke all on function private.enroll_in_first_course(uuid, uuid) from public, anon, authenticated;

create or replace function private.enroll_first_course_on_membership()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_district uuid;
begin
  if new.member_status = 'active'
     and (tg_op = 'INSERT' or old.member_status is distinct from new.member_status) then
    select g.district_id into v_district
    from public.congregations g
    where g.id = new.congregation_id and g.status = 'active';

    if v_district is not null then
      perform private.enroll_in_first_course(new.user_id, v_district);
    end if;
  end if;
  return new;
exception when others then
  -- La matrícula automática nunca debe impedir la activación de la cuenta.
  raise warning 'Matrícula automática omitida para %: %', new.user_id, sqlerrm;
  return new;
end;
$$;

revoke all on function private.enroll_first_course_on_membership() from public, anon, authenticated;

drop trigger if exists memberships_enroll_first_course on public.memberships;
create trigger memberships_enroll_first_course
  after insert or update of member_status on public.memberships
  for each row execute function private.enroll_first_course_on_membership();

-- 2) Desbloqueo por prerrequisitos ---------------------------------------------------------------
-- Copia de la función vigente (migración 15) con un único bloque nuevo, marcado abajo.
create or replace function private.complete_course_and_unlock_next(p_enrollment_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_enrollment public.course_enrollments%rowtype;
  v_candidate uuid;
  v_new_id uuid;
  v_first_new_id uuid;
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
  if v_enrollment.status = 'withdrawn' then
    return null;
  end if;

  -- Con pesos cargados, solo se completa si la nota final es >= 3.0 y todo está calificado.
  if not private.course_completion_ready(p_enrollment_id) then
    return null;
  end if;

  update public.course_enrollments
  set status = 'completed',
      completed_at = coalesce(completed_at, now()),
      updated_at = now()
  where id = v_enrollment.id
    and status = 'active';

  -- NUEVO: se abren todos los cursos publicados del programa cuyos prerrequisitos ya se cumplen.
  for v_candidate in
    select c.id
    from public.courses done
    join public.courses c
      on c.program_id = done.program_id
     and c.district_id = done.district_id
     and c.id <> done.id
     and c.status = 'published'
    join public.academic_programs p
      on p.id = c.program_id and p.district_id = c.district_id and p.status = 'published'
    where done.id = v_enrollment.course_id
      and done.district_id = v_enrollment.district_id
    order by c.sort_order, c.created_at, c.id
  loop
    if private.course_prerequisites_met(v_enrollment.user_id, v_candidate) then
      v_new_id := null;
      insert into public.course_enrollments (district_id, course_id, user_id, status)
      values (v_enrollment.district_id, v_candidate, v_enrollment.user_id, 'active')
      on conflict (course_id, user_id) do nothing
      returning id into v_new_id;
      if v_first_new_id is null then
        v_first_new_id := v_new_id;
      end if;
    end if;
  end loop;

  return v_first_new_id;
end;
$$;

revoke all on function private.complete_course_and_unlock_next(uuid) from public, anon, authenticated;

-- 3) Relleno único: integrantes activos sin ninguna matrícula ------------------------------------
do $$
declare
  r record;
begin
  for r in
    select distinct m.user_id, g.district_id
    from public.memberships m
    join public.congregations g on g.id = m.congregation_id and g.status = 'active'
    where m.member_status = 'active'
  loop
    perform private.enroll_in_first_course(r.user_id, r.district_id);
  end loop;
end;
$$;
