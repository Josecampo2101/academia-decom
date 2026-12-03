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
  alter table public.academic_assessments disable trigger user;
  alter table public.academic_assessment_questions disable trigger user;
  alter table public.academic_assessment_attempts disable trigger user;
  alter table public.academic_assessment_responses disable trigger user;
  alter table public.academic_activity_submission_files disable trigger user;
  alter table public.academic_activity_submissions disable trigger user;
  alter table public.course_enrollments disable trigger user;
  alter table public.academic_library_resources disable trigger user;

  if d is not null then
    -- Storage no deja borrar objetos por SQL salvo con este permiso explícito de la sesión (solo Staging).
    perform set_config('storage.allow_delete_query', 'true', true);
    delete from storage.objects where bucket_id = 'academic-activity-submissions' and name in (
      select f.storage_path from public.academic_activity_submission_files f where f.district_id = d);
    delete from public.academic_activity_submission_files where district_id = d;
    delete from public.academic_assessment_responses where attempt_id in (select id from public.academic_assessment_attempts where district_id = d);
    delete from public.academic_assessment_attempts where district_id = d;
    delete from private.academic_assessment_answer_keys where district_id = d;
    delete from public.academic_assessment_questions where district_id = d;
    delete from public.academic_assessments where district_id = d;
    delete from public.academic_activity_submission_reviews where submission_id in (
      select s.id from public.academic_activity_submissions s join public.course_enrollments e on e.id = s.enrollment_id where e.district_id = d);
    delete from public.academic_activity_submissions where enrollment_id in (select id from public.course_enrollments where district_id = d);
    delete from public.lesson_progress where enrollment_id in (select id from public.course_enrollments where district_id = d);
    delete from public.academic_activity_assignments where enrollment_id in (select id from public.course_enrollments where district_id = d);
    -- Los certificados no se borran por la vía normal (guardia): solo aquí, en Staging, sin disparadores.
    set local session_replication_role = replica;
    delete from public.certificates where district_id = d;
    -- Traslados de congregación (T57): historial y revisiones de responsabilidades, también sin disparadores.
    delete from public.membership_transfer_area_reviews where transfer_id in (select id from public.membership_transfers where from_congregation_id in (select id from public.congregations where district_id = d) or to_congregation_id in (select id from public.congregations where district_id = d));
    delete from public.membership_transfers where from_congregation_id in (select id from public.congregations where district_id = d) or to_congregation_id in (select id from public.congregations where district_id = d);
    set local session_replication_role = origin;
    delete from public.academic_library_resources where district_id = d;
    delete from public.academic_library_categories where district_id = d;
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
  delete from public.invitation_notifications where invitation_request_id in (select id from public.invitation_requests where email like '%@pantallas.test');
  delete from public.invitation_requests where email like '%@pantallas.test';
  delete from public.invitations where district_id = d;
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
alter table public.academic_assessments enable trigger user;
alter table public.academic_assessment_questions enable trigger user;
alter table public.academic_assessment_attempts enable trigger user;
alter table public.academic_assessment_responses enable trigger user;
alter table public.academic_activity_submission_files enable trigger user;
alter table public.academic_activity_submissions enable trigger user;
alter table public.academic_library_resources enable trigger user;
