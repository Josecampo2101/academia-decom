-- Endurecimiento de permisos (recupera lo útil de los PR #46, #48 y #50 de noviembre, adaptado al estado actual).
--
-- 1. Las funciones de la API (anon y authenticated) no necesitan TRUNCATE, TRIGGER ni REFERENCES: TRUNCATE no pasa por RLS.
-- 2. invitation_requests guarda datos personales y la aplicación solo la lee con funciones y con la llave de servicio: se quita
--    el SELECT directo de authenticated para que un cambio futuro de políticas no la exponga por accidente.
-- 3. accept_invitation (flujo antiguo de invitaciones) ya no la llama la aplicación y no exige correo confirmado ni perfil activo.
-- 4. Los materiales de lecciones (tabla y archivos) los ve el equipo que gestiona la lección o quien está matriculado en el curso.
--
-- No se toca lesson_progress: sus políticas ya limitan cada escritura a la propia matrícula y a lecciones publicadas del curso.

-- 1 ------------------------------------------------------------------
do $migration$
declare
  item record;
begin
  for item in
    select c.oid::regclass as table_name
    from pg_catalog.pg_class c
    join pg_catalog.pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public' and c.relkind in ('r', 'p')
  loop
    execute format('revoke truncate, trigger, references on table %s from anon, authenticated', item.table_name);
  end loop;
end;
$migration$;

alter default privileges for role postgres in schema public
  revoke truncate, trigger, references on tables from anon, authenticated;

-- 2 ------------------------------------------------------------------
revoke select on table public.invitation_requests from authenticated;

-- 3 ------------------------------------------------------------------
revoke all on function public.accept_invitation(text) from public, anon, authenticated;

-- 4 ------------------------------------------------------------------
drop policy if exists lesson_materials_select on public.lesson_materials;
create policy lesson_materials_select
on public.lesson_materials
for select
to authenticated
using (
  private.can_manage_lesson_resources_for_lesson(lesson_id)
  or (
    status = 'published'
    and private.can_view_academic_catalog(district_id, 'published')
    and exists (
      select 1
      from public.lessons l
      join public.course_modules cm on cm.id = l.module_id
      join public.courses c on c.id = cm.course_id
      join public.academic_programs p on p.id = c.program_id
      join public.course_enrollments e on e.course_id = c.id and e.district_id = c.district_id
      where l.id = lesson_materials.lesson_id
        and l.district_id = lesson_materials.district_id
        and l.status = 'published'
        and cm.status = 'published'
        and c.status = 'published'
        and p.status = 'published'
        and e.user_id = (select auth.uid())
        and e.status in ('active', 'completed')
    )
  )
);

drop policy if exists academic_materials_storage_select on storage.objects;
create policy academic_materials_storage_select
on storage.objects
for select
to authenticated
using (
  bucket_id = 'academic-lesson-materials'
  and exists (
    select 1
    from public.lesson_materials m
    where m.storage_path = objects.name
      and (
        private.can_manage_lesson_resources_for_lesson(m.lesson_id)
        or (
          m.status = 'published'
          and private.can_view_academic_catalog(m.district_id, 'published')
          and exists (
            select 1
            from public.lessons l
            join public.course_modules cm on cm.id = l.module_id
            join public.courses c on c.id = cm.course_id
            join public.course_enrollments e on e.course_id = c.id and e.district_id = c.district_id
            where l.id = m.lesson_id
              and e.user_id = (select auth.uid())
              and e.status in ('active', 'completed')
          )
        )
      )
  )
);
