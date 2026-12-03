-- Perfil de las consultas de un estudiante (EXPLAIN ANALYZE) para ver cuál es lenta. SOLO Staging, no cambia datos.
begin;
select id as uid from auth.users where email = 'carga7@carga.test' \gset
set local role authenticated;
select set_config('request.jwt.claims', json_build_object('sub', :'uid', 'role', 'authenticated')::text, true);
\echo '--- record_my_access'
explain (analyze, timing on, costs off) select public.record_my_access();
\echo '--- course_enrollments'
explain (analyze, timing on, costs off) select count(*) from public.course_enrollments where user_id = :'uid'::uuid;
\echo '--- actividades asignadas'
explain (analyze, timing on, costs off, buffers) select a.id, a.due_at, act.title, e.status
  from public.academic_activity_assignments a
  join public.course_enrollments e on e.id = a.enrollment_id
  join public.academic_activities act on act.id = a.activity_id
  where a.status = 'active' and e.user_id = :'uid'::uuid and e.status = 'active' and act.status = 'published'
  order by a.assigned_at desc;
\echo '--- progreso de lecciones'
explain (analyze, timing on, costs off, buffers) select completed_at from public.lesson_progress where enrollment_id in (select id from public.course_enrollments where user_id = :'uid'::uuid) and status = 'completed';
\echo '--- lecciones del curso'
explain (analyze, timing on, costs off, buffers) select l.id, l.title, l.sort_order from public.lessons l
  where l.module_id in (select m.id from public.course_modules m where m.status = 'published'
    and m.course_id in (select course_id from public.course_enrollments where user_id = :'uid'::uuid))
    and l.status = 'published' order by l.sort_order;
rollback;
