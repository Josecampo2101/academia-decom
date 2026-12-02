-- BASELINE (parte 5): alinea con producción 11 funciones cuyo texto en las migraciones del repo
-- se había desviado de lo que realmente corre en producción (extraído en solo lectura).
-- Solo se aplica al construir Staging; NO se aplica a producción (ya está así).

create or replace function private.can_manage_assessment(p_district_id uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
  select private.can_manage_academic_catalog(p_district_id);
$function$;

create or replace function private.can_manage_assessment_course(p_course_id uuid, p_district_id uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
  select exists (
    select 1
    from public.courses c
    where c.id = p_course_id
      and c.district_id = p_district_id
      and (
        private.can_manage_academic_catalog(p_district_id)
        or private.can_manage_course_resources(c.id)
      )
  );
$function$;

create or replace function private.can_manage_course_tutor_assignments(p_district_id uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
  select p_district_id is not null
    and exists(select 1 from public.profiles p where p.id=(select auth.uid()) and p.status='active')
    and (
      private.is_national_admin()
      or exists (
        select 1
        from public.user_role_assignments ura
        join public.roles r on r.id=ura.role_id
        where ura.user_id=(select auth.uid())
          and ura.district_id=p_district_id
          and ura.congregation_id is null
          and r.role_key in ('academic_editor','district_coordinator','area_coordinator')
      )
    );
$function$;

create or replace function private.enforce_course_tutor_review_scope()
 returns trigger
 language plpgsql
 security definer
 set search_path to ''
as $function$
declare v_course_id uuid;
begin
 select a.course_id into v_course_id
 from public.academic_activities a where a.id=new.activity_id and a.district_id=new.district_id;
 if v_course_id is null or not private.can_manage_course_resources(v_course_id) then
  raise exception 'Not authorized to review submissions for this course';
 end if;
 return new;
end;
$function$;

create or replace function public.get_course_tutor_candidates(p_district_id uuid)
 returns table(user_id uuid, full_name text, phone text)
 language sql
 stable security definer
 set search_path to ''
as $function$
  select distinct p.id,p.full_name,p.phone
  from public.profiles p
  join public.user_role_assignments ura on ura.user_id=p.id
  join public.roles r on r.id=ura.role_id
  where p.status='active'
    and ura.district_id=p_district_id
    and ura.congregation_id is null
    and r.role_key='tutor'
    and private.can_manage_course_tutor_assignments(p_district_id)
  order by p.full_name;
$function$;

create or replace function private.protect_course_tutor_assignment_history()
 returns trigger
 language plpgsql
 security definer
 set search_path to ''
as $function$
begin
 if old.status <> 'active' then
  raise exception 'Revoked tutor assignments are immutable';
 end if;
 if new.id is distinct from old.id
  or new.district_id is distinct from old.district_id
  or new.course_id is distinct from old.course_id
  or new.tutor_user_id is distinct from old.tutor_user_id
  or new.assigned_by is distinct from old.assigned_by
  or new.assigned_at is distinct from old.assigned_at
  or new.notes is distinct from old.notes then
  raise exception 'Tutor assignment identity and history fields are immutable';
 end if;
 if new.status <> 'revoked' or new.revoked_at is null or new.revoked_by is distinct from (select auth.uid()) then
  raise exception 'An active tutor assignment can only be revoked by an authorized district manager';
 end if;
 return new;
end;
$function$;

create or replace function private.publish_academic_activity(p_activity_id uuid)
 returns integer
 language plpgsql
 security definer
 set search_path to ''
as $function$
declare
  v_activity public.academic_activities%rowtype;
  v_criteria_count integer;
  v_criteria_total numeric;
  v_assigned_count integer := 0;
begin
  if (select auth.uid()) is null then
    raise exception 'Authentication required';
  end if;

  select *
  into v_activity
  from public.academic_activities
  where id = p_activity_id
  for update;

  if not found or v_activity.status <> 'draft' then
    raise exception 'Only draft activities can be published';
  end if;

  if not private.can_manage_lesson_resources(v_activity.district_id)
     or not private.can_manage_academic_catalog(v_activity.district_id) then
    raise exception 'Only an authorized academic editor or national administrator can publish activities in this district';
  end if;

  select count(*), coalesce(sum(max_points), 0)
  into v_criteria_count, v_criteria_total
  from public.academic_activity_rubric_criteria
  where activity_id = v_activity.id
    and district_id = v_activity.district_id;

  if v_criteria_count = 0 or v_criteria_total <> v_activity.total_points then
    raise exception 'The activity rubric must contain criteria whose points equal the activity total';
  end if;

  -- The existing publication trigger independently validates the full
  -- published program > course > module > lesson hierarchy.
  update public.academic_activities
  set status = 'published',
      published_at = now(),
      updated_at = now()
  where id = v_activity.id
    and status = 'draft';

  if not found then
    raise exception 'Activity could not be published';
  end if;

  -- Create all eligible assignments in the same transaction as publication.
  -- Ineligible enrollments (inactive membership/congregation) are excluded.
  insert into public.academic_activity_assignments (
    activity_id,
    enrollment_id,
    district_id,
    assigned_by,
    due_at,
    status
  )
  select
    v_activity.id,
    eligible.id,
    v_activity.district_id,
    (select auth.uid()),
    v_activity.due_at,
    'active'
  from (
    select distinct e.id
    from public.course_enrollments e
    where e.course_id = v_activity.course_id
      and e.district_id = v_activity.district_id
      and e.status = 'active'
      and exists (
        select 1
        from public.memberships m
        join public.congregations g on g.id = m.congregation_id
        where m.user_id = e.user_id
          and m.member_status = 'active'
          and g.district_id = e.district_id
          and g.status = 'active'
      )
  ) eligible
  on conflict (activity_id, enrollment_id) do nothing;

  get diagnostics v_assigned_count = row_count;
  return v_assigned_count;
end;
$function$;

create or replace function private.review_academic_activity_submission(p_submission_id uuid, p_awarded_points numeric, p_feedback text, p_status text default 'graded'::text, p_rubric_scores jsonb default '[]'::jsonb)
 returns void
 language plpgsql
 security definer
 set search_path to ''
as $function$
declare
  v_submission public.academic_activity_submissions%rowtype;
  v_activity public.academic_activities%rowtype;
  v_score jsonb;
  v_sum numeric := 0;
  v_expected integer := 0;
  v_received integer := 0;
  v_points numeric;
  v_final_rubric_scores jsonb;
  v_final_awarded_points numeric;
begin
  if (select auth.uid()) is null then raise exception 'Authentication required'; end if;
  if p_status not in ('graded','changes_requested') then raise exception 'Invalid review status'; end if;
  if p_feedback is not null and char_length(p_feedback)>4000 then raise exception 'Feedback is too long'; end if;
  if p_status='changes_requested' and nullif(btrim(p_feedback),'') is null then
    raise exception 'Feedback is required when changes are requested';
  end if;

  select * into v_submission
  from public.academic_activity_submissions
  where id=p_submission_id
  for update;

  if not found then raise exception 'Submission not found'; end if;

  select * into v_activity
  from public.academic_activities
  where id=v_submission.activity_id
    and district_id=v_submission.district_id;

  if not found or not private.can_manage_course_resources(v_activity.course_id) then
    raise exception 'Not authorized to review this submission';
  end if;
  if v_submission.user_id=(select auth.uid()) then
    raise exception 'A tutor cannot review their own submission';
  end if;
  if v_submission.status not in ('submitted','changes_requested') then
    raise exception 'Submission is not awaiting review';
  end if;

  if p_status='graded' then
    select count(*) into v_expected
    from public.academic_activity_rubric_criteria
    where activity_id=v_submission.activity_id;

    if v_expected>0 then
      if jsonb_typeof(p_rubric_scores)<>'array' then raise exception 'Invalid rubric scores'; end if;

      for v_score in select value from jsonb_array_elements(p_rubric_scores)
      loop
        select c.max_points into v_points
        from public.academic_activity_rubric_criteria c
        where c.id=(v_score->>'criterion_id')::uuid
          and c.activity_id=v_submission.activity_id;

        if not found then raise exception 'Rubric criterion not found'; end if;
        if (v_score->>'awarded_points') is null then raise exception 'Missing awarded points'; end if;
        if (v_score->>'awarded_points')::numeric<0
          or (v_score->>'awarded_points')::numeric>v_points then
          raise exception 'Rubric score exceeds criterion limit';
        end if;

        v_sum:=v_sum+(v_score->>'awarded_points')::numeric;
        v_received:=v_received+1;
      end loop;

      if v_received<>v_expected then raise exception 'Score every rubric criterion exactly once'; end if;

      if exists (
        select 1
        from (
          select (value->>'criterion_id')::uuid criterion_id,count(*) amount
          from jsonb_array_elements(p_rubric_scores)
          group by 1 having count(*)>1
        ) duplicate_scores
      ) then
        raise exception 'Duplicate rubric criterion score';
      end if;

      if p_awarded_points is distinct from v_sum then
        raise exception 'Total score must equal the rubric sum';
      end if;
    elsif coalesce(jsonb_array_length(p_rubric_scores),0)>0 then
      raise exception 'This activity has no rubric criteria';
    end if;

    if p_awarded_points is null
      or p_awarded_points<0
      or p_awarded_points>v_activity.total_points then
      raise exception 'Score outside activity range';
    end if;

    v_final_awarded_points:=p_awarded_points;
    v_final_rubric_scores:=coalesce(p_rubric_scores,'[]'::jsonb);
  else
    v_final_awarded_points:=null;
    v_final_rubric_scores:='[]'::jsonb;
  end if;

  insert into public.academic_activity_submission_reviews (
    submission_id,activity_id,district_id,user_id,attempt_number,
    status,awarded_points,feedback,rubric_scores,reviewed_by,reviewed_at
  ) values (
    v_submission.id,v_submission.activity_id,v_submission.district_id,
    v_submission.user_id,v_submission.attempt_number,p_status,
    v_final_awarded_points,nullif(btrim(p_feedback),''),
    v_final_rubric_scores,(select auth.uid()),now()
  );

  update public.academic_activity_submissions
  set status=p_status,
      awarded_points=v_final_awarded_points,
      feedback=nullif(btrim(p_feedback),''),
      rubric_scores=v_final_rubric_scores,
      reviewed_by=(select auth.uid()),
      reviewed_at=now(),
      updated_at=now()
  where id=p_submission_id;
end;
$function$;

create or replace function public.review_academic_assessment_response(p_response_id uuid, p_awarded_points numeric, p_feedback text)
 returns jsonb
 language plpgsql
 security definer
 set search_path to ''
as $function$
declare
  uid uuid := (select auth.uid());
  r public.academic_assessment_responses%rowtype;
  a public.academic_assessment_attempts%rowtype;
  exam public.academic_assessments%rowtype;
  q public.academic_assessment_questions%rowtype;
begin
  if uid is null then
    raise exception 'Authentication required';
  end if;

  select * into r
  from public.academic_assessment_responses x
  where x.id = p_response_id
  for update;
  if not found then
    raise exception 'Response not found';
  end if;

  select * into a
  from public.academic_assessment_attempts
  where id = r.attempt_id
  for update;

  select * into exam
  from public.academic_assessments
  where id = a.assessment_id and district_id = a.district_id;

  select * into q
  from public.academic_assessment_questions
  where id = r.question_id and assessment_id = a.assessment_id;

  if not found or not private.can_manage_assessment_course(exam.course_id, exam.district_id) then
    raise exception 'You cannot review this assessment';
  end if;
  if a.status <> 'review_pending' or r.awarded_points is not null then
    raise exception 'Response is not pending review';
  end if;
  if p_awarded_points is null or p_awarded_points < 0 or p_awarded_points > q.points
    or p_feedback is null or length(trim(p_feedback)) = 0 or length(p_feedback) > 2000 then
    raise exception 'Invalid score or feedback';
  end if;

  update public.academic_assessment_responses
  set awarded_points = p_awarded_points,
      is_correct = (p_awarded_points = q.points),
      feedback = trim(p_feedback),
      reviewed_by = uid,
      reviewed_at = now()
  where id = p_response_id;

  perform private.finalize_academic_assessment_attempt(a.id);

  select * into a
  from public.academic_assessment_attempts
  where id = a.id;

  return jsonb_build_object(
    'attempt_id', a.id, 'status', a.status, 'score_percent', a.score_percent,
    'passed', a.passed, 'manual_pending', a.manual_pending
  );
end;
$function$;

create or replace function public.save_academic_assessment_question(p_assessment_id uuid, p_question_id uuid, p_question_type text, p_prompt text, p_options jsonb, p_answer_key jsonb, p_points integer, p_sort_order integer)
 returns uuid
 language plpgsql
 security definer
 set search_path to ''
as $function$
declare
  a public.academic_assessments%rowtype;
  qid uuid;
begin
  if (select auth.uid()) is null then
    raise exception 'Authentication required';
  end if;

  select * into a
  from public.academic_assessments
  where id = p_assessment_id
  for update;

  if not found or not private.can_manage_assessment_course(a.course_id, a.district_id) then
    raise exception 'You cannot manage this assessment';
  end if;
  if a.status <> 'draft' then
    raise exception 'Only draft assessments can be edited';
  end if;
  if p_question_type not in ('single_choice', 'multiple_choice', 'true_false', 'short_answer')
    or p_points not between 1 and 100
    or length(trim(coalesce(p_prompt, ''))) not between 2 and 4000
    or jsonb_typeof(coalesce(p_options, '[]'::jsonb)) <> 'array'
    or p_answer_key is null then
    raise exception 'Invalid assessment question';
  end if;

  if p_question_id is null then
    insert into public.academic_assessment_questions(
      assessment_id, district_id, question_type, prompt, options, points, sort_order
    )
    values (
      p_assessment_id, a.district_id, p_question_type, trim(p_prompt),
      coalesce(p_options, '[]'::jsonb), p_points, p_sort_order
    )
    returning id into qid;
  else
    update public.academic_assessment_questions
    set question_type = p_question_type, prompt = trim(p_prompt),
        options = coalesce(p_options, '[]'::jsonb), points = p_points,
        sort_order = p_sort_order
    where id = p_question_id and assessment_id = p_assessment_id
    returning id into qid;

    if qid is null then
      raise exception 'Question not found';
    end if;
  end if;

  insert into private.academic_assessment_answer_keys(
    question_id, assessment_id, district_id, answer_key, updated_at
  )
  values (qid, p_assessment_id, a.district_id, p_answer_key, now())
  on conflict (question_id) do update
  set answer_key = excluded.answer_key, updated_at = now();

  return qid;
end;
$function$;

create or replace function public.submit_invitation_request(p_token_hash text, p_full_name text, p_email text, p_phone text default null::text)
 returns jsonb
 language plpgsql
 security definer
 set search_path to ''
as $function$
DECLARE
    invitation_record public.invitations%ROWTYPE;
    request_id uuid;
    normalized_email text;
BEGIN
    -- Validar datos básicos.
    IF p_token_hash IS NULL OR length(p_token_hash) < 32 THEN
        RAISE EXCEPTION 'Enlace de invitación inválido.';
    END IF;

    IF p_full_name IS NULL OR length(trim(p_full_name)) < 2 THEN
        RAISE EXCEPTION 'Ingresa tu nombre completo.';
    END IF;

    normalized_email := lower(trim(p_email));

    IF normalized_email IS NULL
       OR normalized_email !~ '^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$' THEN
        RAISE EXCEPTION 'Ingresa un correo electrónico válido.';
    END IF;

    -- Buscar y bloquear la invitación.
    SELECT *
    INTO invitation_record
    FROM public.invitations
    WHERE token_hash = p_token_hash
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'El enlace de invitación no existe.';
    END IF;

    IF invitation_record.revoked_at IS NOT NULL THEN
        RAISE EXCEPTION 'Esta invitación fue revocada.';
    END IF;

    IF invitation_record.accepted_at IS NOT NULL THEN
        RAISE EXCEPTION 'Esta invitación ya fue utilizada.';
    END IF;

    IF invitation_record.expires_at <= now() THEN
        RAISE EXCEPTION 'Esta invitación ha vencido.';
    END IF;

    -- Comprobar que no exista una solicitud previa.
    IF EXISTS (
        SELECT 1
        FROM public.invitation_requests ir
        WHERE ir.invitation_id = invitation_record.id
          AND lower(trim(ir.email)) = normalized_email
    ) THEN
        RAISE EXCEPTION
            'Ya existe una solicitud con este correo para esta invitación.';
    END IF;

    -- Registrar la solicitud.
    INSERT INTO public.invitation_requests (
        invitation_id,
        full_name,
        email,
        phone,
        status
    )
    VALUES (
        invitation_record.id,
        trim(p_full_name),
        normalized_email,
        nullif(trim(p_phone), ''),
        'pending'
    )
    RETURNING id INTO request_id;

    RETURN jsonb_build_object(
        'success', true,
        'request_id', request_id,
        'status', 'pending',
        'message', 'Tu solicitud fue registrada y está pendiente de revisión.'
    );
END;
$function$;

-- Permisos de ejecución de funciones auxiliares (igual que producción: sin acceso para anon/public)
revoke all on function public.can_manage_area(uuid, uuid) from public, anon;
revoke all on function public.can_manage_congregation(uuid) from public, anon;
revoke all on function public.can_manage_district(uuid) from public, anon;
revoke all on function public.can_view_district(uuid) from public, anon;
revoke all on function public.has_role(text, uuid) from public, anon;
revoke all on function public.is_area_coordinator(uuid) from public, anon;
revoke all on function public.is_congregation_coordinator(uuid) from public, anon;
revoke all on function public.is_district_committee_member(uuid) from public, anon;
revoke all on function public.is_district_coordinator(uuid) from public, anon;
revoke all on function public.set_updated_at() from public, anon, authenticated;
revoke all on function public.validate_invitation_scope() from public, anon, authenticated;
revoke all on function public.validate_user_role_assignment_scope() from public, anon, authenticated;
