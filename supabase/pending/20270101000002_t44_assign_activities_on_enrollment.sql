-- T44: un estudiante que se matricula (o se reactiva) después de publicada una actividad
-- recibe automáticamente las actividades ya publicadas de su curso.
-- No rellena matrículas antiguas (eso sería un cambio de datos aparte, con tu autorización).
-- SOLO STAGING hasta orden expresa de aplicarlo en producción.

create or replace function private.assign_published_activities_to_enrollment()
 returns trigger
 language plpgsql
 security definer
 set search_path to ''
as $function$
begin
  if new.status <> 'active' then
    return new;
  end if;

  -- Misma regla de elegibilidad que al publicar: membresía y congregación activas en el distrito.
  if not exists (
    select 1
    from public.memberships m
    join public.congregations g on g.id = m.congregation_id
    where m.user_id = new.user_id
      and m.member_status = 'active'
      and g.district_id = new.district_id
      and g.status = 'active'
  ) then
    return new;
  end if;

  insert into public.academic_activity_assignments (
    activity_id, enrollment_id, district_id, assigned_by, due_at, status
  )
  select a.id, new.id, a.district_id, coalesce((select auth.uid()), a.created_by), a.due_at, 'active'
  from public.academic_activities a
  where a.course_id = new.course_id
    and a.district_id = new.district_id
    and a.status = 'published'
  on conflict (activity_id, enrollment_id) do nothing;

  return new;
end;
$function$;

revoke all on function private.assign_published_activities_to_enrollment() from public, anon, authenticated;

drop trigger if exists course_enrollments_assign_published_activities on public.course_enrollments;
create trigger course_enrollments_assign_published_activities
  after insert or update of status on public.course_enrollments
  for each row execute function private.assign_published_activities_to_enrollment();
