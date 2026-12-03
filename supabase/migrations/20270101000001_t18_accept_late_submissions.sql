-- T18 (PRD): se aceptan entregas fuera de plazo; quedan marcadas como "tarde" porque
-- submitted_at > due_at (la pantalla ya calcula la marca con isLateSubmission).
-- Quita el bloqueo "Submission deadline has passed" de iniciar, entregar y reabrir.
-- SOLO STAGING hasta orden expresa de aplicarlo en producción.

create or replace function private.start_academic_activity_submission(p_assignment_id uuid)
 returns uuid
 language plpgsql
 security definer
 set search_path to ''
as $function$
declare
  v_assignment public.academic_activity_assignments%rowtype;
  v_activity public.academic_activities%rowtype;
  v_enrollment public.course_enrollments%rowtype;
  v_attempt integer;
  v_submission_id uuid;
begin
  if (select auth.uid()) is null then raise exception 'Authentication required'; end if;
  select * into v_assignment from public.academic_activity_assignments where id=p_assignment_id for update;
  if not found or v_assignment.status<>'active' then raise exception 'Assignment unavailable'; end if;
  select * into v_activity from public.academic_activities where id=v_assignment.activity_id;
  select * into v_enrollment from public.course_enrollments where id=v_assignment.enrollment_id;
  if v_enrollment.user_id<>(select auth.uid()) or v_enrollment.status<>'active'
    or v_activity.status<>'published'
    or not exists (
      select 1 from public.memberships m
      join public.congregations g on g.id=m.congregation_id
      where m.user_id=(select auth.uid()) and m.member_status='active'
        and g.district_id=v_enrollment.district_id and g.status='active'
    ) then raise exception 'Assignment unavailable'; end if;
  select id into v_submission_id from public.academic_activity_submissions
    where assignment_id=p_assignment_id and user_id=(select auth.uid()) and status='draft'
    order by attempt_number desc limit 1;
  if v_submission_id is not null then return v_submission_id; end if;
  select coalesce(max(attempt_number),0)+1 into v_attempt
    from public.academic_activity_submissions where assignment_id=p_assignment_id;
  if v_attempt>v_activity.max_attempts then raise exception 'Maximum attempts reached'; end if;
  insert into public.academic_activity_submissions(
    assignment_id,activity_id,enrollment_id,district_id,user_id,attempt_number,status
  ) values (
    v_assignment.id,v_assignment.activity_id,v_assignment.enrollment_id,v_assignment.district_id,
    (select auth.uid()),v_attempt,'draft'
  ) returning id into v_submission_id;
  return v_submission_id;
end;
$function$;

create or replace function private.submit_academic_activity_submission(p_submission_id uuid)
 returns void
 language plpgsql
 security definer
 set search_path to ''
as $function$
declare
  v_submission public.academic_activity_submissions%rowtype;
  v_activity public.academic_activities%rowtype;
  v_assignment public.academic_activity_assignments%rowtype;
  v_has_files boolean;
  v_has_text boolean;
  v_has_link boolean;
begin
  if (select auth.uid()) is null then raise exception 'Authentication required'; end if;
  select * into v_submission from public.academic_activity_submissions where id=p_submission_id for update;
  if not found or v_submission.user_id<>(select auth.uid()) or v_submission.status<>'draft'
    then raise exception 'Draft unavailable'; end if;
  select * into v_activity from public.academic_activities where id=v_submission.activity_id;
  select * into v_assignment from public.academic_activity_assignments where id=v_submission.assignment_id;
  if v_assignment.status<>'active' or v_activity.status<>'published'
    or not exists (
      select 1 from public.memberships m
      join public.congregations g on g.id=m.congregation_id
      where m.user_id=(select auth.uid()) and m.member_status='active'
        and g.district_id=v_submission.district_id and g.status='active'
    ) then raise exception 'Assignment unavailable'; end if;
  select exists(select 1 from public.academic_activity_submission_files f where f.submission_id=p_submission_id) into v_has_files;
  v_has_text:=nullif(btrim(v_submission.response_text),'') is not null;
  v_has_link:=v_submission.external_url ~* '^https?://[^[:space:]]+$';
  if v_submission.external_url is not null and not v_has_link then raise exception 'The submitted link must use http:// or https://'; end if;
  if v_activity.response_type='text' and not v_has_text then raise exception 'A written response is required'; end if;
  if v_activity.response_type='file' and not v_has_files then raise exception 'At least one file is required'; end if;
  if v_activity.response_type='link' and not v_has_link then raise exception 'A valid link is required'; end if;
  if v_activity.response_type='mixed' and not (v_has_text or v_has_files or v_has_link) then
    raise exception 'Add a written response, a link, or at least one attachment';
  end if;
  update public.academic_activity_submissions set status='submitted',submitted_at=now(),updated_at=now()
    where id=p_submission_id;
end;
$function$;

create or replace function private.reopen_academic_activity_submission(p_submission_id uuid)
 returns void
 language plpgsql
 security definer
 set search_path to ''
as $function$
declare
  v_submission public.academic_activity_submissions%rowtype;
  v_assignment public.academic_activity_assignments%rowtype;
  v_activity public.academic_activities%rowtype;
  v_enrollment public.course_enrollments%rowtype;
begin
  if (select auth.uid()) is null then
    raise exception 'Authentication required';
  end if;

  select * into v_submission
  from public.academic_activity_submissions
  where id = p_submission_id
  for update;

  if not found
    or v_submission.user_id <> (select auth.uid())
    or v_submission.status <> 'changes_requested' then
    raise exception 'Submission is not available for revision';
  end if;

  select * into v_assignment
  from public.academic_activity_assignments
  where id = v_submission.assignment_id;

  select * into v_activity
  from public.academic_activities
  where id = v_submission.activity_id;

  select * into v_enrollment
  from public.course_enrollments
  where id = v_submission.enrollment_id;

  if v_assignment.id is null
    or v_assignment.status <> 'active'
    or v_activity.id is null
    or v_activity.status <> 'published'
    or v_enrollment.id is null
    or v_enrollment.user_id <> (select auth.uid())
    or v_enrollment.status <> 'active'
    or not exists (
      select 1
      from public.memberships m
      join public.congregations g on g.id = m.congregation_id
      where m.user_id = (select auth.uid())
        and m.member_status = 'active'
        and g.district_id = v_submission.district_id
        and g.status = 'active'
    ) then
    raise exception 'Assignment is no longer available';
  end if;

  update public.academic_activity_submissions
  set status = 'draft',
      awarded_points = null,
      feedback = null,
      rubric_scores = '[]'::jsonb,
      reviewed_by = null,
      reviewed_at = null,
      submitted_at = null,
      updated_at = now()
  where id = p_submission_id;
end;
$function$;
