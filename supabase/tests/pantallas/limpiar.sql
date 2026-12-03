-- Borra TODOS los datos de la prueba de pantallas (distrito PANT y cuentas @pantallas.test). SOLO Staging.
begin;
do $$
declare d uuid;
begin
  select id into d from public.districts where code = 'PANT';
  alter table public.academic_programs disable trigger user;
  alter table public.courses disable trigger user;
  alter table public.course_modules disable trigger user;
  alter table public.lessons disable trigger user;
  alter table public.academic_activities disable trigger user;
  alter table public.course_enrollments disable trigger user;

  if d is not null then
    delete from public.academic_activity_submission_reviews where submission_id in (
      select s.id from public.academic_activity_submissions s join public.course_enrollments e on e.id = s.enrollment_id where e.district_id = d);
    delete from public.academic_activity_submissions where enrollment_id in (select id from public.course_enrollments where district_id = d);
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

  set local session_replication_role = replica;
  delete from public.critical_action_log where district_id = d or target_user_id in (select id from auth.users where email like '%@pantallas.test');
  set local session_replication_role = origin;

  delete from public.student_badges where user_id in (select id from auth.users where email like '%@pantallas.test');
  delete from public.user_access_days where user_id in (select id from auth.users where email like '%@pantallas.test');
  delete from auth.identities where user_id in (select id from auth.users where email like '%@pantallas.test');
  delete from auth.users where email like '%@pantallas.test';
  if d is not null then
    delete from public.congregations where district_id = d;
    delete from public.districts where id = d;
  end if;
end $$;
commit;
alter table public.academic_programs enable trigger user;
alter table public.courses enable trigger user;
alter table public.course_modules enable trigger user;
alter table public.lessons enable trigger user;
alter table public.academic_activities enable trigger user;
alter table public.course_enrollments enable trigger user;
