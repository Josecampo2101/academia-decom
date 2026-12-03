-- Claves de respuesta de los exámenes, solo para tutores asignados y gestores académicos.
-- Las claves siguen en `private.academic_assessment_answer_keys` (sin columna nueva ni cambio de RLS):
-- esta función es la única vía de lectura y nunca responde a estudiantes.
-- Solo Staging hasta la orden "aplícalo en producción".

create or replace function private.get_course_assessment_answer_keys(p_course_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_district uuid;
  v_privileged boolean;
  v_result jsonb;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;

  select c.district_id into v_district from public.courses c where c.id = p_course_id;
  if v_district is null then
    raise exception 'Course not found';
  end if;

  v_privileged := private.is_national_admin()
    or private.can_manage_course_tutor_assignments(v_district);

  if not v_privileged and not exists (
    select 1 from public.academic_course_tutor_assignments a
    where a.course_id = p_course_id and a.district_id = v_district
      and a.tutor_user_id = v_uid and a.status = 'active'
      and private.is_active_district_tutor(v_uid, v_district)
  ) then
    raise exception 'Tutor or academic manager access required';
  end if;

  -- Quien cursa este curso como estudiante nunca ve las claves, aunque también sea tutor.
  if not v_privileged and exists (
    select 1 from public.course_enrollments e
    where e.course_id = p_course_id and e.user_id = v_uid
  ) then
    raise exception 'Tutor or academic manager access required';
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'assessment_id', s.id,
    'assessment_title', s.title,
    'status', s.status,
    'passing_score', s.passing_score,
    'questions', (
      select coalesce(jsonb_agg(jsonb_build_object(
        'question_id', q.id,
        'sort_order', q.sort_order,
        'question_type', q.question_type,
        'prompt', q.prompt,
        'options', q.options,
        'points', q.points,
        'answer_key', k.answer_key
      ) order by q.sort_order), '[]'::jsonb)
      from public.academic_assessment_questions q
      left join private.academic_assessment_answer_keys k
        on k.question_id = q.id and k.district_id = v_district
      where q.assessment_id = s.id
    )
  ) order by s.created_at), '[]'::jsonb)
  into v_result
  from public.academic_assessments s
  where s.course_id = p_course_id and s.district_id = v_district;

  return v_result;
end;
$$;

-- Envoltorio público (mismo patrón que get_tutor_student_notes).
create or replace function public.get_course_assessment_answer_keys(p_course_id uuid)
returns jsonb
language sql
stable
set search_path = ''
as $$
  select private.get_course_assessment_answer_keys(p_course_id);
$$;

revoke all on function private.get_course_assessment_answer_keys(uuid) from public, anon;
revoke all on function public.get_course_assessment_answer_keys(uuid) from public, anon;
grant execute on function private.get_course_assessment_answer_keys(uuid) to authenticated;
grant execute on function public.get_course_assessment_answer_keys(uuid) to authenticated;
