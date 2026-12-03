-- Borra TODOS los datos de la prueba de carga (distrito de código CARGA y sus cuentas @carga.test). SOLO Staging.
begin;
drop function if exists public.carga_visita(int);
do $$
declare d uuid;
begin
  select id into d from public.districts where code = 'CARGA';
  alter table public.academic_programs disable trigger user;
  alter table public.courses disable trigger user;
  alter table public.course_modules disable trigger user;
  alter table public.lessons disable trigger user;
  alter table public.academic_activities disable trigger user;
  alter table public.course_enrollments disable trigger user;

  if d is not null then
    delete from public.lesson_progress where enrollment_id in (select id from public.course_enrollments where district_id = d);
    delete from public.academic_activity_assignments where enrollment_id in (select id from public.course_enrollments where district_id = d);
    delete from public.academic_course_tutor_assignments where district_id = d;
    delete from public.course_enrollments where district_id = d;
    delete from public.academic_activities where district_id = d;
    delete from public.lessons where district_id = d;
    delete from public.course_modules where district_id = d;
    delete from public.courses where district_id = d;
    delete from public.academic_programs where district_id = d;
    delete from public.memberships where congregation_id in (select id from public.congregations where district_id = d);
    delete from public.user_role_assignments where district_id = d;
  end if;

  -- El registro de acciones críticas no se puede borrar con los disparadores activos: solo aquí, y solo estas filas.
  set local session_replication_role = replica;
  delete from public.critical_action_log where district_id = d or target_user_id in (select id from auth.users where email like '%@carga.test');
  set local session_replication_role = origin;

  delete from public.user_access_days where user_id in (select id from auth.users where email like '%@carga.test');
  delete from auth.users where email like '%@carga.test';
  if d is not null then
    delete from public.congregations where district_id = d;
    delete from public.districts where id = d;
  end if;

end $$;
commit;
-- Los disparadores se reactivan fuera de la transacción (hay eventos diferidos pendientes hasta el commit).
alter table public.academic_programs enable trigger user;
alter table public.courses enable trigger user;
alter table public.course_modules enable trigger user;
alter table public.lessons enable trigger user;
alter table public.academic_activities enable trigger user;
alter table public.course_enrollments enable trigger user;
