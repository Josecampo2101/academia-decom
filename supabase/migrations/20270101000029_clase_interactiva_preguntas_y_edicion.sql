-- Migración 29: clase interactiva.
-- 1) Banco de preguntas de comprensión por clase, con sorteo interno de 3 y calificación en el servidor.
-- 2) Una clase solo se completa si se aprobó la comprobación (cuando la clase tiene banco de preguntas)
--    y si las clases anteriores del curso ya están completadas.
-- 3) Subir materiales y editar la clase directamente dentro de un curso ya publicado (administración nacional y
--    editor académico del distrito). El resto del catálogo publicado sigue inmutable.
-- Solo Staging hasta la orden "aplícalo en producción".

-- 1) Preguntas ------------------------------------------------------------------------------------
create table if not exists public.lesson_check_questions (
  id uuid primary key default gen_random_uuid(),
  district_id uuid not null references public.districts(id) on delete restrict,
  lesson_id uuid not null,
  prompt text not null check (char_length(btrim(prompt)) between 5 and 500),
  options jsonb not null check (
    jsonb_typeof(options) = 'array' and jsonb_array_length(options) between 2 and 6
  ),
  correct_index integer not null check (correct_index >= 0),
  explanation text check (explanation is null or char_length(explanation) <= 600),
  status text not null default 'active' check (status in ('active', 'archived')),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint lesson_check_questions_correct_in_range check (correct_index < jsonb_array_length(options)),
  constraint lesson_check_questions_lesson_fkey
    foreign key (lesson_id, district_id) references public.lessons(id, district_id) on delete restrict
);
create index if not exists lesson_check_questions_lesson_idx on public.lesson_check_questions(lesson_id, status);

create table if not exists public.lesson_check_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete restrict,
  question_ids uuid[] not null,
  answers jsonb,
  score integer,
  total integer not null,
  passed boolean not null default false,
  created_at timestamptz not null default now(),
  submitted_at timestamptz
);
create index if not exists lesson_check_attempts_user_lesson_idx on public.lesson_check_attempts(user_id, lesson_id);

drop trigger if exists lesson_check_questions_updated_at on public.lesson_check_questions;
create trigger lesson_check_questions_updated_at before update on public.lesson_check_questions
for each row execute function public.set_learning_updated_at();

alter table public.lesson_check_questions enable row level security;
alter table public.lesson_check_attempts enable row level security;

-- Las personas matriculadas NO leen la tabla de preguntas (traería la respuesta correcta): solo las funciones.
drop policy if exists lesson_check_questions_select on public.lesson_check_questions;
create policy lesson_check_questions_select on public.lesson_check_questions for select to authenticated
using (private.can_manage_lesson_resources(district_id));
drop policy if exists lesson_check_questions_insert on public.lesson_check_questions;
create policy lesson_check_questions_insert on public.lesson_check_questions for insert to authenticated
with check (private.can_manage_academic_catalog(district_id));
drop policy if exists lesson_check_questions_update on public.lesson_check_questions;
create policy lesson_check_questions_update on public.lesson_check_questions for update to authenticated
using (private.can_manage_academic_catalog(district_id))
with check (private.can_manage_academic_catalog(district_id));
drop policy if exists lesson_check_questions_delete on public.lesson_check_questions;
create policy lesson_check_questions_delete on public.lesson_check_questions for delete to authenticated
using (private.can_manage_academic_catalog(district_id));

drop policy if exists lesson_check_attempts_select_own on public.lesson_check_attempts;
create policy lesson_check_attempts_select_own on public.lesson_check_attempts for select to authenticated
using (user_id = (select auth.uid()));

grant select, insert, update, delete on public.lesson_check_questions to authenticated;
grant select on public.lesson_check_attempts to authenticated;
revoke all on public.lesson_check_questions, public.lesson_check_attempts from anon;

-- Matrícula activa de la persona en el curso de la clase.
create or replace function private.active_enrollment_for_lesson(p_user_id uuid, p_lesson_id uuid)
returns uuid
language sql stable security definer set search_path = ''
as $$
  select e.id
  from public.lessons l
  join public.course_modules cm on cm.id = l.module_id
  join public.course_enrollments e on e.course_id = cm.course_id and e.user_id = p_user_id and e.status = 'active'
  where l.id = p_lesson_id and l.status = 'published' and cm.status = 'published'
  limit 1;
$$;

-- Sortea 3 preguntas (o las que haya) y entrega solo texto y opciones. Reutiliza el intento abierto.
create or replace function public.start_lesson_check(p_lesson_id uuid)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_user uuid := (select auth.uid());
  v_attempt public.lesson_check_attempts%rowtype;
  v_ids uuid[];
  v_bank integer;
begin
  if v_user is null then raise exception 'Authentication required'; end if;
  if private.active_enrollment_for_lesson(v_user, p_lesson_id) is null then
    raise exception 'No active enrollment for this lesson';
  end if;

  select count(*) into v_bank from public.lesson_check_questions where lesson_id = p_lesson_id and status = 'active';
  if v_bank = 0 then return jsonb_build_object('required', false, 'passed', true); end if;

  if exists (select 1 from public.lesson_check_attempts where user_id = v_user and lesson_id = p_lesson_id and passed) then
    return jsonb_build_object('required', true, 'passed', true);
  end if;

  select * into v_attempt from public.lesson_check_attempts
  where user_id = v_user and lesson_id = p_lesson_id and submitted_at is null
  order by created_at desc limit 1;

  if not found then
    select coalesce(array_agg(id), '{}') into v_ids from (
      select id from public.lesson_check_questions
      where lesson_id = p_lesson_id and status = 'active'
      order by random() limit 3
    ) s;
    insert into public.lesson_check_attempts (user_id, lesson_id, question_ids, total)
    values (v_user, p_lesson_id, v_ids, coalesce(array_length(v_ids, 1), 0))
    returning * into v_attempt;
  end if;

  return jsonb_build_object(
    'required', true,
    'passed', false,
    'attempt_id', v_attempt.id,
    'pass_score', least(2, v_attempt.total),
    'questions', (
      select coalesce(jsonb_agg(jsonb_build_object('id', q.id, 'prompt', q.prompt, 'options', q.options)
                                order by array_position(v_attempt.question_ids, q.id)), '[]'::jsonb)
      from public.lesson_check_questions q where q.id = any (v_attempt.question_ids)
    )
  );
end;
$$;

-- Califica en el servidor. Aprueba con 2 de 3 (o todas si el banco tiene menos). Al aprobar, completa la clase.
create or replace function public.submit_lesson_check(p_attempt_id uuid, p_answers jsonb)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_user uuid := (select auth.uid());
  v_attempt public.lesson_check_attempts%rowtype;
  v_score integer := 0;
  v_pass integer;
  v_passed boolean;
  v_feedback jsonb := '[]'::jsonb;
  v_enrollment uuid;
  q record;
  v_given integer;
begin
  if v_user is null then raise exception 'Authentication required'; end if;
  select * into v_attempt from public.lesson_check_attempts
  where id = p_attempt_id and user_id = v_user for update;
  if not found then raise exception 'Attempt not found'; end if;
  if v_attempt.submitted_at is not null then raise exception 'Attempt already submitted'; end if;
  if jsonb_typeof(coalesce(p_answers, '{}'::jsonb)) <> 'object' then raise exception 'Invalid answers'; end if;

  for q in
    select * from public.lesson_check_questions where id = any (v_attempt.question_ids)
  loop
    v_given := case when (p_answers ->> q.id::text) ~ '^[0-9]+$' then (p_answers ->> q.id::text)::integer else -1 end;
    if v_given = q.correct_index then v_score := v_score + 1; end if;
    v_feedback := v_feedback || jsonb_build_array(jsonb_build_object(
      'question_id', q.id, 'correct', v_given = q.correct_index,
      'explanation', case when v_given = q.correct_index then null else q.explanation end));
  end loop;

  v_pass := least(2, v_attempt.total);
  v_passed := v_score >= v_pass;

  update public.lesson_check_attempts
  set answers = p_answers, score = v_score, passed = v_passed, submitted_at = now()
  where id = v_attempt.id;

  if v_passed then
    v_enrollment := private.active_enrollment_for_lesson(v_user, v_attempt.lesson_id);
    if v_enrollment is null then raise exception 'No active enrollment for this lesson'; end if;
    insert into public.lesson_progress (enrollment_id, lesson_id, status, completed_at)
    values (v_enrollment, v_attempt.lesson_id, 'completed', now())
    on conflict (enrollment_id, lesson_id)
    do update set status = 'completed', completed_at = coalesce(public.lesson_progress.completed_at, now());
  end if;

  return jsonb_build_object('score', v_score, 'total', v_attempt.total, 'passed', v_passed,
                            'pass_score', v_pass, 'feedback', v_feedback);
end;
$$;

revoke all on function public.start_lesson_check(uuid), public.submit_lesson_check(uuid, jsonb) from public, anon;
grant execute on function public.start_lesson_check(uuid), public.submit_lesson_check(uuid, jsonb) to authenticated;
revoke all on function private.active_enrollment_for_lesson(uuid, uuid) from public, anon, authenticated;

-- 2) Candado de avance --------------------------------------------------------------------------
create or replace function private.guard_lesson_completion()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_user uuid;
  v_course uuid;
  v_module_order integer;
  v_lesson_order integer;
begin
  if new.status <> 'completed' then return new; end if;
  if tg_op = 'UPDATE' and old.status = 'completed' then return new; end if;

  select e.user_id, e.course_id into v_user, v_course
  from public.course_enrollments e where e.id = new.enrollment_id;

  if exists (select 1 from public.lesson_check_questions where lesson_id = new.lesson_id and status = 'active')
     and not exists (select 1 from public.lesson_check_attempts
                     where user_id = v_user and lesson_id = new.lesson_id and passed) then
    raise exception 'Aprueba las preguntas de la clase para completarla';
  end if;

  select cm.sort_order, l.sort_order into v_module_order, v_lesson_order
  from public.lessons l join public.course_modules cm on cm.id = l.module_id where l.id = new.lesson_id;

  if exists (
    select 1
    from public.lessons l2
    join public.course_modules cm2 on cm2.id = l2.module_id and cm2.course_id = v_course
    where l2.status = 'published' and cm2.status = 'published'
      and (cm2.sort_order, l2.sort_order) < (v_module_order, v_lesson_order)
      and not exists (
        select 1 from public.lesson_progress lp
        where lp.enrollment_id = new.enrollment_id and lp.lesson_id = l2.id and lp.status = 'completed')
  ) then
    raise exception 'Completa primero las clases anteriores';
  end if;
  return new;
end;
$$;

drop trigger if exists lesson_progress_guard_completion on public.lesson_progress;
create trigger lesson_progress_guard_completion
before insert or update on public.lesson_progress
for each row execute function private.guard_lesson_completion();

-- 3) Edición dentro del curso publicado -----------------------------------------------------------
-- Materiales nuevos en clases publicadas (quien gestiona el catálogo del distrito).
drop policy if exists lesson_materials_insert on public.lesson_materials;
create policy lesson_materials_insert on public.lesson_materials for insert to authenticated
with check (
  private.can_manage_lesson_resources(lesson_materials.district_id)
  and (
    (lesson_materials.status = 'draft'
      and exists (select 1 from public.lessons l where l.id = lesson_materials.lesson_id
        and l.district_id = lesson_materials.district_id and l.status = 'draft'))
    or
    (lesson_materials.status in ('draft', 'published')
      and private.can_manage_academic_catalog(lesson_materials.district_id)
      and exists (select 1 from public.lessons l where l.id = lesson_materials.lesson_id
        and l.district_id = lesson_materials.district_id and l.status = 'published'))
  )
);

drop policy if exists academic_materials_storage_insert on storage.objects;
create policy academic_materials_storage_insert on storage.objects for insert to authenticated
with check (
  bucket_id = 'academic-lesson-materials'
  and private.can_manage_lesson_resources(split_part(storage.objects.name, '/', 1)::uuid)
  and exists (
    select 1 from public.lessons l
    where l.id = split_part(storage.objects.name, '/', 2)::uuid
      and l.district_id = split_part(storage.objects.name, '/', 1)::uuid
      and (l.status = 'draft'
           or (l.status = 'published' and private.can_manage_academic_catalog(l.district_id)))
  )
);

-- Corrección del texto de una clase publicada: solo título, resumen, objetivos, contenido y minutos.
create or replace function private.prevent_published_catalog_mutation()
returns trigger
language plpgsql security definer set search_path = ''
as $function$
begin
  if tg_op = 'DELETE' then
    raise exception 'Academic catalog records are archived; physical deletion is disabled';
  end if;

  if old.status = 'archived' then
    raise exception 'Archived academic catalog records are immutable';
  end if;

  if old.status = 'published' then
    if tg_table_name = 'lessons'
       and new.status = 'published'
       and private.can_manage_academic_catalog(old.district_id)
       and (
         to_jsonb(new) - array['title','summary','objectives','content','estimated_minutes','updated_at','updated_by']
       ) = (
         to_jsonb(old) - array['title','summary','objectives','content','estimated_minutes','updated_at','updated_by']
       )
    then
      return new;
    end if;

    if new.status <> 'archived'
      or not private.is_national_admin()
      or (
        to_jsonb(new) - array['status', 'archived_at', 'updated_at', 'updated_by']
      ) <> (
        to_jsonb(old) - array['status', 'archived_at', 'updated_at', 'updated_by']
      )
    then
      raise exception 'Published academic content is immutable; create a new version instead';
    end if;
    new.archived_at := coalesce(new.archived_at, now());
  end if;

  return new;
end;
$function$;
